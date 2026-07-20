import "./HowItWorks.css";
import { stepsData } from "../../../data/stepsData";

function HowItWorks() {
  return (
    <section className="how-it-works">

      <h2>How SkillSwap Works</h2>

      <div className="steps-container">

        {stepsData.map((step) => (

          <div className="step-card" key={step.id}>

            <div className="step-icon">
              {step.icon}
            </div>

            <h3>{step.title}</h3>

            <p>{step.description}</p>

          </div>

        ))}

      </div>

    </section>
  );
}

export default HowItWorks;