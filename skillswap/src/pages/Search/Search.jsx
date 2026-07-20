import "./Search.css";
import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import API from "../../services/api";

function Search() {
  const [students, setStudents] = useState([]);
  const [filteredStudents, setFilteredStudents] = useState([]);
  const [search, setSearch] = useState("");
  const [course, setCourse] = useState("All Courses");

  useEffect(() => {
    fetchStudents();
  }, []);

  const fetchStudents = async () => {
    try {
      const response = await API.get("/users");

      setStudents(response.data.users);
      setFilteredStudents(response.data.users);

    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {

    let data = [...students];

    // Search by name or skill
    if (search !== "") {
      data = data.filter((student) =>
        student.name.toLowerCase().includes(search.toLowerCase()) ||

        student.skillOffered.some((skill) =>
          skill.toLowerCase().includes(search.toLowerCase())
        ) ||

        student.skillWanted.some((skill) =>
          skill.toLowerCase().includes(search.toLowerCase())
        )
      );
    }

    // Filter by course
    if (course !== "All Courses") {
      data = data.filter(
        (student) => student.course === course
      );
    }

    setFilteredStudents(data);

  }, [search, course, students]);

  return (
    <div className="search-page">

      <h1>Search Students</h1>

      <div className="search-top">

        <input
          type="text"
          placeholder="Search by name or skill..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          value={course}
          onChange={(e) => setCourse(e.target.value)}
        >
          <option>All Courses</option>
          <option>B.Tech CSE</option>
          <option>B.Tech IT</option>
          <option>BCA</option>
          <option>MLS</option>
        </select>

      </div>

      <div className="students-grid">

        {filteredStudents.length === 0 ? (
          <h2>No Students Found</h2>
        ) : (
          filteredStudents.map((student) => (
            <div
              className="student-card"
              key={student._id}
            >

              <div className="avatar">
                {student.name.charAt(0).toUpperCase()}
              </div>

              <h2>{student.name}</h2>

              <p>
                <strong>College:</strong>{" "}
                {student.college}
              </p>

              <p>
                <strong>Course:</strong>{" "}
                {student.course}
              </p>

              <p>
                <strong>Year:</strong>{" "}
                {student.year}
              </p>

              <h4>Skills I Can Teach</h4>

              <div className="skills">
                {student.skillOffered.length === 0 ? (
                  <span>No Skills</span>
                ) : (
                  student.skillOffered.map((skill) => (
                    <span key={skill}>
                      {skill}
                    </span>
                  ))
                )}
              </div>

              <h4>Skills I Want To Learn</h4>

              <div className="skills">
                {student.skillWanted.length === 0 ? (
                  <span>No Skills</span>
                ) : (
                  student.skillWanted.map((skill) => (
                    <span key={skill}>
                      {skill}
                    </span>
                  ))
                )}
              </div>

              <Link to={`/student/${student._id}`}>
                <button className="view-profile-btn">
                  View Profile
                </button>
              </Link>

            </div>
          ))
        )}

      </div>

    </div>
  );
}

export default Search;