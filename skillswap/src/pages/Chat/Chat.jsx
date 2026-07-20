import "./Chat.css";
import { useEffect, useRef, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import API from "../../services/api";
import socket from "../../services/socket";

function Chat() {
  const { userId } = useParams();
  const navigate = useNavigate();

  const currentUser = JSON.parse(localStorage.getItem("user"));

  const [receiver, setReceiver] = useState(null);
  const [messages, setMessages] = useState([]);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(true);

  const chatEndRef = useRef(null);

  // ==========================
  // Load Receiver Details
  // ==========================
  useEffect(() => {
    const getReceiver = async () => {
      try {
        const response = await API.get(`/users/${userId}`);
        setReceiver(response.data.user);
      } catch (error) {
        console.log(error);
      }
    };

    getReceiver();
  }, [userId]);

  // ==========================
  // Load Messages
  // ==========================
  useEffect(() => {
    const loadMessages = async () => {
      try {
        setLoading(true);

        const token = localStorage.getItem("token");

        const response = await API.get(`/chat/${userId}`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        setMessages(response.data.messages);
      } catch (error) {
        console.log(error);
      } finally {
        setLoading(false);
      }
    };

    loadMessages();
  }, [userId]);
    // ==========================
  // Receive Real-Time Messages
  // ==========================
  useEffect(() => {
    socket.off("receiveMessage");

    socket.on("receiveMessage", (data) => {
      // Ignore messages from other conversations
      const senderId =
        typeof data.sender === "object"
          ? data.sender._id
          : data.sender;

      if (senderId !== userId) return;

      setMessages((prev) => [...prev, data]);
    });

    return () => {
      socket.off("receiveMessage");
    };
  }, [userId]);

  // ==========================
  // Auto Scroll
  // ==========================
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [messages]);

  // ==========================
  // Send Message
  // ==========================
  const handleSend = async () => {
    if (!message.trim()) return;

    try {
      const token = localStorage.getItem("token");

      const response = await API.post(
        "/chat/send",
        {
          receiver: userId,
          message,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const newMessage = response.data.data;

      // Add locally
      setMessages((prev) => [...prev, newMessage]);

      // Emit socket event
      socket.emit("sendMessage", newMessage);

      setMessage("");

    } catch (error) {
      console.log(error);
      alert(
        error.response?.data?.message ||
          "Unable to send message"
      );
    }
  };

  // ==========================
  // Loading
  // ==========================
  if (loading) {
    return (
      <div className="chat-loading">
        <h2>Loading Chat...</h2>
      </div>
    );
  }
    return (
    <div className="chat-page">
      <div className="chat-container">

        {/* Header */}

        <div className="chat-header">

          <button
            className="back-btn"
            onClick={() => navigate("/chats")}
          >
            ←
          </button>

          <div className="chat-user">

            <div className="chat-avatar">
              {receiver?.name?.charAt(0).toUpperCase()}
            </div>

            <div>
              <h2>{receiver?.name}</h2>
              <p>{receiver?.college}</p>
            </div>

          </div>

        </div>

        {/* Messages */}

        <div className="chat-body">

          {messages.length === 0 ? (
            <div className="no-messages">
              Start your conversation 👋
            </div>
          ) : (
            messages.map((msg) => {

              const senderId =
                typeof msg.sender === "object"
                  ? msg.sender._id
                  : msg.sender;

              const isMe =
                senderId === currentUser._id;

              return (
                <div
                  key={msg._id || Math.random()}
                  className={
                    isMe
                      ? "message my-message"
                      : "message other-message"
                  }
                >

                  <p>{msg.message}</p>

                  <span>
                    {msg.createdAt
                      ? new Date(
                          msg.createdAt
                        ).toLocaleTimeString([], {
                          hour: "2-digit",
                          minute: "2-digit",
                        })
                      : ""}
                  </span>

                </div>
              );

            })
          )}

          <div ref={chatEndRef}></div>

        </div>

        {/* Footer */}

        <div className="chat-footer">

          <input
            type="text"
            placeholder="Type a message..."
            value={message}
            onChange={(e) =>
              setMessage(e.target.value)
            }
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                handleSend();
              }
            }}
          />

          <button onClick={handleSend}>
            Send
          </button>

        </div>

      </div>
    </div>
  );
}

export default Chat;