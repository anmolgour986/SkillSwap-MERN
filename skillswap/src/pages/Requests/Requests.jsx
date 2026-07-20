import "./Requests.css";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../../services/api";

function Requests() {
  const [requests, setRequests] = useState([]);

  const navigate = useNavigate();

  useEffect(() => {
    getMyRequests();
  }, []);

  // ==========================
  // Get My Requests
  // ==========================
  const getMyRequests = async () => {
    try {
      const token = localStorage.getItem("token");

      const response = await API.get("/requests/my", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setRequests(response.data.requests);
    } catch (error) {
      console.log(error);
    }
  };

  // ==========================
  // Accept Request
  // ==========================
  const handleAccept = async (id) => {
    try {
      const token = localStorage.getItem("token");

      const response = await API.put(
        `/requests/accept/${id}`,
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert(response.data.message);

      getMyRequests();
    } catch (error) {
      alert(error.response?.data?.message || "Something went wrong");
    }
  };

  // ==========================
  // Reject Request
  // ==========================
  const handleReject = async (id) => {
    try {
      const token = localStorage.getItem("token");

      const response = await API.put(
        `/requests/reject/${id}`,
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert(response.data.message);

      getMyRequests();
    } catch (error) {
      alert(error.response?.data?.message || "Something went wrong");
    }
  };

  return (
    <div className="requests-page">
      <h1>My Requests</h1>

      <div className="requests-container">

        {requests.length === 0 ? (
          <h2>No Requests Yet</h2>
        ) : (
          requests.map((request) => (
            <div
              className="request-card"
              key={request._id}
            >
              <h2>{request.sender.name}</h2>

              <p>
                <strong>Email:</strong> {request.sender.email}
              </p>

              <p>
                <strong>College:</strong> {request.sender.college}
              </p>

              <p>
                <strong>Course:</strong> {request.sender.course}
              </p>

              <p>
                <strong>Year:</strong> {request.sender.year}
              </p>

              <p>
                <strong>Status:</strong>{" "}
                <span className={request.status.toLowerCase()}>
                  {request.status}
                </span>
              </p>

              <div className="request-buttons">

                <button
                  className="view-profile-btn"
                  onClick={() =>
                    navigate(`/student/${request.sender._id}`)
                  }
                >
                  View Profile
                </button>

                {request.status === "Pending" && (
                  <>
                    <button
                      className="accept-btn"
                      onClick={() => handleAccept(request._id)}
                    >
                      Accept
                    </button>

                    <button
                      className="reject-btn"
                      onClick={() => handleReject(request._id)}
                    >
                      Reject
                    </button>
                  </>
                )}

                {request.status === "Accepted" && (
                  <button
                    className="chat-btn"
                    onClick={() =>
                      navigate(`/chat/${request.sender._id}`)
                    }
                  >
                    💬 Chat
                  </button>
                )}

              </div>

            </div>
          ))
        )}

      </div>
    </div>
  );
}

export default Requests;