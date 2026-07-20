import Request from "../models/Request.js";

// ==========================
// Send Skill Request
// ==========================
export const sendRequest = async (req, res) => {
  try {

    const { receiverId } = req.body;

    // User khud ko request nahi bhej sakta
    if (req.user._id.toString() === receiverId) {
      return res.status(400).json({
        success: false,
        message: "You cannot send request to yourself",
      });
    }

    // Duplicate request check
    const existingRequest = await Request.findOne({
      sender: req.user._id,
      receiver: receiverId,
    });

    if (existingRequest) {
      return res.status(400).json({
        success: false,
        message: "Request already sent",
      });
    }

    const request = await Request.create({
      sender: req.user._id,
      receiver: receiverId,
    });

    res.status(201).json({
      success: true,
      message: "Request Sent Successfully",
      request,
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};
// ==========================
// Get My Requests
// ==========================
export const getMyRequests = async (req, res) => {
  try {

    const requests = await Request.find({
      receiver: req.user._id,
    })
      .populate("sender", "name email college course year")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      requests,
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};
// ==========================
// Accept Request
// ==========================
export const acceptRequest = async (req, res) => {
  try {
    const request = await Request.findById(req.params.id);

    if (!request) {
      return res.status(404).json({
        success: false,
        message: "Request not found",
      });
    }

    request.status = "Accepted";

    await request.save();

    res.status(200).json({
      success: true,
      message: "Request Accepted Successfully",
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};

// ==========================
// Reject Request
// ==========================
export const rejectRequest = async (req, res) => {
  try {
    const request = await Request.findById(req.params.id);

    if (!request) {
      return res.status(404).json({
        success: false,
        message: "Request not found",
      });
    }

    request.status = "Rejected";

    await request.save();

    res.status(200).json({
      success: true,
      message: "Request Rejected Successfully",
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};
// ==========================
// Get Request Status
// ==========================
export const getRequestStatus = async (req, res) => {
  try {

    const otherUserId = req.params.receiverId;

    const request = await Request.findOne({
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
    });

    if (!request) {
      return res.status(200).json({
        success: true,
        status: "none",
        isSender: false,
      });
    }

    res.status(200).json({
      success: true,
      status: request.status,
      isSender:
        request.sender.toString() === req.user._id.toString(),
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};