import "./Footer.css";
import { Link } from "react-router-dom";
import {
  FaGithub,
  FaLinkedin,
  FaEnvelope,
} from "react-icons/fa";

function Footer() {
  return (
    <footer className="footer">

      <div className="footer-container">

        <div className="footer-section">
          <h2>SkillSwap</h2>

          <p>
            Learn. Teach. Grow Together.
          </p>
        </div>

        <div className="footer-section">

          <h3>Quick Links</h3>

          <Link to="/">Home</Link>
          <Link to="/search">Search</Link>
          <Link to="/dashboard">Dashboard</Link>
          <Link to="/profile">Profile</Link>

        </div>

        <div className="footer-section">

          <h3>Contact</h3>

          <p>
            <FaEnvelope /> 
            gourprohit5611@gmail.com
          </p>

        </div>

        <div className="footer-section">

          <h3>Follow Us</h3>

          <div className="social-icons">

            <a href="#">
              <FaGithub />
            </a>

            <a href="#">
              <FaLinkedin />
            </a>

          </div>

        </div>

      </div>

      <hr />

      <p className="copyright">
        © 2026 SkillSwap. All Rights Reserved.
      </p>

    </footer>
  );
}

export default Footer;