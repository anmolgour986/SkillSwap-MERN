import "./Chat.css";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../../services/api";

function Chats() {
  const navigate = useNavigate();

  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    getChatUsers();
  }, []);

  // ==========================
  // Get Chat Users
  // ==========================
  const getChatUsers = async () => {
    try {
      const token = localStorage.getItem("token");

      const response = await API.get("/chat/users", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setUsers(response.data.users);

    } catch (error) {
      console.log(error);
    }
  };

  // ==========================
  // Search Users
  // ==========================
  const filteredUsers = users.filter((user) =>
    user.name.toLowerCase().includes(search.toLowerCase())
  );

  // ==========================
  // Format Time
  // ==========================
  const formatTime = (time) => {
    if (!time) return "";

    const date = new Date(time);

    return date.toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  return (
    <div className="chats-page">

      <div className="chats-container">

        <div className="chats-top">

          <h1>💬 Chats</h1>

          <input
            type="text"
            placeholder="Search chats..."
            className="chat-search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

        </div>

        {filteredUsers.length === 0 ? (

          <div className="no-chat">
            <h2>No Conversations</h2>
            <p>
              Accept a request and start chatting.
            </p>
          </div>

        ) : (

          filteredUsers.map((user) => (

            <div
              key={user._id}
              className="chat-user-card"
              onClick={() => navigate(`/chat/${user._id}`)}
            >

              <div className="chat-avatar">
                {user.name.charAt(0).toUpperCase()}
              </div>

              <div className="chat-user-info">

                <div className="chat-user-top">

                  <h3>{user.name}</h3>

                  <span>
                    {formatTime(user.lastMessageTime)}
                  </span>

                </div>

                <p>
                  {user.lastMessage}
                </p>

              </div>

            </div>

          ))

        )}

      </div>

    </div>
  );
}

export default Chats;