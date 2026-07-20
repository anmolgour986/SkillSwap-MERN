import "./Hero.css";
import { Link } from "react-router-dom";

function Hero() {
  const token = localStorage.getItem("token");

  return (
    <section className="hero">
      <div className="hero-left">
        <h1>
          Learn.
          <span> Teach.</span>
          <br />
          Grow Together.
        </h1>

        <p>
          Connect with students who want to exchange skills,
          learn together, and build meaningful connections.
        </p>

        <div className="hero-buttons">
          <Link to={token ? "/dashboard" : "/register"}>
            <button className="primary-btn">
              Get Started
            </button>
          </Link>

          <Link to="/search">
            <button className="secondary-btn">
              Explore Skills
            </button>
          </Link>
        </div>
      </div>

      <div className="hero-right">
        <div className="hero-image">
          👨‍💻
        </div>
      </div>
    </section>
  );
}

export default Hero;