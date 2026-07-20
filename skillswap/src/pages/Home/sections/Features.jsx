import "./Features.css";
import { featuresData } from "../../../data/featuresData";

function Features() {
  return (
    <section className="features">

      <h2>Why Choose SkillSwap?</h2>

      <div className="feature-container">

        {featuresData.map((feature) => (
          <div className="feature-card" key={feature.id}>

            <div className="icon">
              {feature.icon}
            </div>

            <h3>{feature.title}</h3>

            <p>{feature.description}</p>

          </div>
        ))}

      </div>

    </section>
  );
}

export default Features;