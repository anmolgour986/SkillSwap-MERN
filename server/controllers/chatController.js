import Message from "../models/Message.js";
import User from "../models/User.js";
import Request from "../models/Request.js";

// ======================================
// Send Message
// ======================================
export const sendMessage = async (req, res) => {
  try {
    const { receiver, message } = req.body;

    if (!receiver || !message) {
      return res.status(400).json({
        success: false,
        message: "Receiver and message are required",
      });
    }

    // Allow chat only if request is accepted
    const request = await Request.findOne({
      $or: [
        {
          sender: req.user._id,
          receiver,
          status: "Accepted",
        },
        {
          sender: receiver,
          receiver: req.user._id,
          status: "Accepted",
        },
      ],
    });

    if (!request) {
      return res.status(403).json({
        success: false,
        message: "Skill request is not accepted yet.",
      });
    }

    const newMessage = await Message.create({
      sender: req.user._id,
      receiver,
      message,
    });

    res.status(201).json({
      success: true,
      message: "Message Sent",
      data: newMessage,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ======================================
// Get Conversation
// ======================================
export const getMessages = async (req, res) => {
  try {
    const otherUserId = req.params.userId;

    const messages = await Message.find({
      $or: [
        {
          sender: req.user._id,
          receiver: otherUserId,
        },
        {
          sender: otherUserId,
          receiver: req.user._id,
        },
      ],
    })
      .sort({ createdAt: 1 })
      .populate("sender", "name")
      .populate("receiver", "name");

    res.status(200).json({
      success: true,
      messages,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ======================================
// Get All Chat Users
// ======================================
export const getChatUsers = async (req, res) => {
  try {
    const currentUserId = req.user._id.toString();

    // Find accepted requests involving current user
    const acceptedRequests = await Request.find({
      status: "Accepted",
      $or: [
        { sender: currentUserId },
        { receiver: currentUserId },
      ],
    });

    const userIds = [];

    acceptedRequests.forEach((reqItem) => {
      if (reqItem.sender.toString() === currentUserId) {
        userIds.push(reqItem.receiver.toString());
      } else {
        userIds.push(reqItem.sender.toString());
      }
    });

    const uniqueIds = [...new Set(userIds)];

    const users = [];

    for (const id of uniqueIds) {
      const user = await User.findById(id).select(
        "name course college"
      );

      const lastMessage = await Message.findOne({
        $or: [
          {
            sender: currentUserId,
            receiver: id,
          },
          {
            sender: id,
            receiver: currentUserId,
          },
        ],
      }).sort({ createdAt: -1 });

      users.push({
        _id: user._id,
        name: user.name,
        course: user.course,
        college: user.college,
        lastMessage: lastMessage
          ? lastMessage.message
          : "Start Conversation",
        lastMessageTime: lastMessage
          ? lastMessage.createdAt
          : null,
      });
    }

    // Latest chat first
    users.sort((a, b) => {
      if (!a.lastMessageTime) return 1;
      if (!b.lastMessageTime) return -1;
      return (
        new Date(b.lastMessageTime) -
        new Date(a.lastMessageTime)
      );
    });

    res.status(200).json({
      success: true,
      users,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};