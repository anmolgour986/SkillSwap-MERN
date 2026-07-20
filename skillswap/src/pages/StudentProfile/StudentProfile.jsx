import "./StudentProfile.css";
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import API from "../../services/api";

function StudentProfile() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [student, setStudent] = useState(null);
  const [requestStatus, setRequestStatus] = useState("none");

  useEffect(() => {
    getStudent();
    getRequestStatus();
  }, [id]);

  // ==========================
  // Get Student Details
  // ==========================
  const getStudent = async () => {
    try {
      const response = await API.get(`/users/${id}`);
      setStudent(response.data.user);
    } catch (error) {
      console.log(error);
    }
  };

  // ==========================
  // Get Request Status
  // ==========================
  const getRequestStatus = async () => {
    try {
      const token = localStorage.getItem("token");

      const response = await API.get(
        `/requests/status/${id}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setRequestStatus(response.data.status);

    } catch (error) {
      console.log(error);
    }
  };

  // ==========================
  // Send Skill Request
  // ==========================
  const handleSendRequest = async () => {
    try {
      const token = localStorage.getItem("token");

      const response = await API.post(
        "/requests/send",
        {
          receiverId: student._id,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert(response.data.message);

      setRequestStatus("Pending");

    } catch (error) {

      alert(
        error.response?.data?.message ||
        "Something went wrong"
      );

    }
  };

  // ==========================
  // Start Chat
  // ==========================
  const handleStartChat = () => {
    navigate(`/chat/${student._id}`);
  };

  if (!student) {
    return (
      <h2 style={{ textAlign: "center", marginTop: "40px" }}>
        Loading...
      </h2>
    );
  }

  return (
    <div className="student-profile-page">

      <div className="student-profile-card">

        {/* Header */}

        <div className="student-header">

          <div className="student-avatar">
            {student.name.charAt(0).toUpperCase()}
          </div>

          <div className="student-info">

            <h1>{student.name}</h1>

            <p>{student.course}</p>

            <p>{student.college}</p>

            <p>{student.year}</p>

          </div>

        </div>

        {/* About */}

        <div className="profile-section">

          <h2>About</h2>

          <p>
            {student.bio || "No bio added yet."}
          </p>

        </div>

        {/* Skills Offered */}

        <div className="profile-section">

          <h2>Skills I Can Teach</h2>

          <div className="skills-list">

            {student.skillOffered.length > 0 ? (
              student.skillOffered.map((skill, index) => (
                <span key={index}>{skill}</span>
              ))
            ) : (
              <p>No skills added.</p>
            )}

          </div>

        </div>

        {/* Skills Wanted */}

        <div className="profile-section">

          <h2>Skills I Want To Learn</h2>

          <div className="skills-list">

            {student.skillWanted.length > 0 ? (
              student.skillWanted.map((skill, index) => (
                <span key={index}>{skill}</span>
              ))
            ) : (
              <p>No skills added.</p>
            )}

          </div>

        </div>

        {/* Rating */}

        <div className="profile-section">

          <h2>Rating</h2>

          <h3>⭐ 5.0 / 5</h3>

        </div>

        {/* Dynamic Button */}

        {requestStatus === "none" && (
          <button
            className="request-btn"
            onClick={handleSendRequest}
          >
            Send Skill Exchange Request
          </button>
        )}

        {requestStatus === "Pending" && (
          <button
            className="request-btn"
            disabled
          >
            ⏳ Request Pending
          </button>
        )}

        {requestStatus === "Accepted" && (
          <button
            className="chat-btn"
            onClick={handleStartChat}
          >
            💬 Start Chat
          </button>
        )}

        {requestStatus === "Rejected" && (
          <button
            className="rejected-btn"
            disabled
          >
            ❌ Request Rejected
          </button>
        )}

      </div>

    </div>
  );
}

export default StudentProfile;