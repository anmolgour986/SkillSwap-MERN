import "./CTA.css";
import { Link } from "react-router-dom";

function CTA() {
  return (
    <section className="cta">

      <h2>Ready to Share Your Skills?</h2>

      <p>
        Join SkillSwap today and connect with students who
        want to learn what you know.
      </p>

      <Link to="/register">
        <button className="cta-btn">
          Get Started
        </button>
      </Link>

    </section>
  );
}

export default CTA;