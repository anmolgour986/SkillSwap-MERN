import "./Dashboard.css";
import {
  FaBook,
  FaUserFriends,
  FaClock,
  FaCheckCircle,
} from "react-icons/fa";

import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import API from "../../services/api";

function Dashboard() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const getProfile = async () => {
      try {
        const token = localStorage.getItem("token");

        const response = await API.get("/users/profile", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        setUser(response.data.user);
      } catch (error) {
        console.log(error);
      }
    };

    getProfile();
  }, []);

  return (
    <div className="dashboard">

      <div className="dashboard-header">
        <h1>Hello, {user?.name} 👋</h1>
        <p>Welcome back to SkillSwap</p>

        <h3>{user?.email}</h3>

        <h4>🏫 College: {user?.college}</h4>
        <h4>📚 Course: {user?.course}</h4>
        <h4>🎓 Year: {user?.year}</h4>
        <h4>📝 Bio: {user?.bio}</h4>

        <h4>
          💡 Skills Offered:{" "}
          {user?.skillOffered?.join(", ")}
        </h4>

        <h4>
          🔍 Skills Wanted:{" "}
          {user?.skillWanted?.join(", ")}
        </h4>
      </div>

      <div className="stats-grid">

        <div className="stat-card">
          <FaBook className="icon" />
          <h2>{user?.skillOffered?.length || 0}</h2>
          <p>Skills I Teach</p>
        </div>

        <div className="stat-card">
          <FaUserFriends className="icon" />
          <h2>{user?.skillWanted?.length || 0}</h2>
          <p>Skills To Learn</p>
        </div>

        <div className="stat-card">
          <FaClock className="icon" />
          <h2>0</h2>
          <p>Pending Requests</p>
        </div>

        <div className="stat-card">
          <FaCheckCircle className="icon" />
          <h2>0</h2>
          <p>Accepted Requests</p>
        </div>

      </div>

      <div className="dashboard-content">

        <div className="quick-actions">

          <h2>Quick Actions</h2>

          <Link to="/profile">
            <button>Edit Profile</button>
          </Link>

          <Link to="/search">
            <button>Find Students</button>
          </Link>

          <Link to="/requests">
            <button>My Requests</button>
          </Link>

        </div>

      </div>

    </div>
  );
}

export default Dashboard;