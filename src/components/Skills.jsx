
import React from "react";
import skillGroups from "./data/skills.json";

const Skills = () => {
  return (
    <div className="skills" id="skills">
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
            {group.items.map((data) => (
              <div className="item" key={data.title}>
                {data.imageSrc && (
                  <img
                    src={`/assets/${data.imageSrc}`}
                    alt={data.title}
                  />
                )}
                <h3>{data.title}</h3>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};

export default Skills;
