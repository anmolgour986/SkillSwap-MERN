import "./PopularSkills.css";
import { skillsData } from "../../../data/skillsData";

function PopularSkills() {
  return (
    <section className="popular-skills">
      <h2>Popular Skills</h2>

      <div className="skills-container">
        {skillsData.map((skill, index) => (
          <div className="skill-card" key={index}>
            {skill}
          </div>
        ))}
      </div>
    </section>
  );
}

export default PopularSkills;