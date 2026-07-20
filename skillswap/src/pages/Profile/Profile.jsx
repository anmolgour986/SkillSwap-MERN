import "./Profile.css";
import { useEffect, useState } from "react";
import API from "../../services/api";

function Profile() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    college: "",
    course: "",
    year: "",
    bio: "",
    skillOffered: "",
    skillWanted: "",
  });

  // ==========================
  // Get Profile
  // ==========================
  useEffect(() => {
    const getProfile = async () => {
      try {
        const token = localStorage.getItem("token");

        const response = await API.get("/users/profile", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        const user = response.data.user;
        console.log(response.data);

        setFormData({
          name: user.name || "",
          email: user.email || "",
          college: user.college || "",
          course: user.course || "",
          year: user.year || "",
          bio: user.bio || "",
          skillOffered: (user.skillOffered || []).join(", "),
          skillWanted: (user.skillWanted || []).join(", "),
        });

      } catch (error) {
        console.log(error);
      }
    };

    getProfile();
  }, []);

  // ==========================
  // Handle Change
  // ==========================
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // ==========================
  // Update Profile
  // ==========================
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const token = localStorage.getItem("token");

      const response = await API.put(
        "/users/profile",
        {
          name: formData.name,
          college: formData.college,
          course: formData.course,
          year: formData.year,
          bio: formData.bio,
          skillOffered: formData.skillOffered
            .split(",")
            .map((skill) => skill.trim())
            .filter((skill) => skill !== ""),

          skillWanted: formData.skillWanted
            .split(",")
            .map((skill) => skill.trim())
            .filter((skill) => skill !== ""),
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert(response.data.message);

    } catch (error) {
      alert(error.response?.data?.message || "Update Failed");
    }
  };
    return (
    <div className="profile-page">
      <div className="profile-card">
        <h2>My Profile</h2>

        <div className="profile-image">
          <div className="avatar">👤</div>
        </div>

        <form onSubmit={handleSubmit}>

          <div className="input-group">
            <label>Full Name</label>

            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
            />
          </div>

          <div className="input-group">
            <label>Email</label>

            <input
              type="email"
              name="email"
              value={formData.email}
              readOnly
            />
          </div>

          <div className="input-group">
            <label>College</label>

            <input
              type="text"
              name="college"
              value={formData.college}
              onChange={handleChange}
            />
          </div>

          <div className="two-column">

            <div className="input-group">
              <label>Course</label>

              <input
                type="text"
                name="course"
                value={formData.course}
                onChange={handleChange}
              />
            </div>

            <div className="input-group">
              <label>Year</label>

              <select
                name="year"
                value={formData.year}
                onChange={handleChange}
              >
                <option value="">Select Year</option>
                <option>1st Year</option>
                <option>2nd Year</option>
                <option>3rd Year</option>
                <option>4th Year</option>
              </select>
            </div>

          </div>

          <div className="input-group">
            <label>Bio</label>

            <textarea
              rows="4"
              name="bio"
              value={formData.bio}
              onChange={handleChange}
            />
          </div>

          <div className="input-group">
            <label>Skills I Can Teach</label>

            <input
              type="text"
              name="skillOffered"
              value={formData.skillOffered}
              onChange={handleChange}
              placeholder="React, Java, Node.js"
            />
          </div>

          <div className="input-group">
            <label>Skills I Want To Learn</label>

            <input
              type="text"
              name="skillWanted"
              value={formData.skillWanted}
              onChange={handleChange}
              placeholder="Python, AI, Flutter"
            />
          </div>

          <button
            type="submit"
            className="save-btn"
          >
            Save Profile
          </button>

        </form>
      </div>
    </div>
  );
}

export default Profile;