import React from "react";
import skillGroups from "./data/skills.json";

const Skills = () => {
  return (
    <section className="skills" id="skills">
      <div className="section-head">
        <span className="path">GET /skills</span>
        <h2>Technical Skills</h2>
        <span className="rule"></span>
      </div>

      {skillGroups.map((group) => (
        <div
          className="skills-group"
          key={group.category}
          data-aos="fade-up"
          data-aos-duration="800"
        >
          <div className="group-label">{group.category}</div>

          <div className="items">
            {group.items.map((skill) => (
              <div className="item" key={skill.title}>
                {skill.imageSrc && (
                  <img
                    src={`/assets/${skill.imageSrc}`}
                    alt={`${skill.title} logo`}
                    loading="lazy"
                  />
                )}
                <h3>{skill.title}</h3>
              </div>
            ))}
          </div>
        </div>
      ))}
    </section>
  );
};

export default Skills;
