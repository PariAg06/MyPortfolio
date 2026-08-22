import React from "react";
import experience from "./data/experience.json";

const TECH_TAGS = [
  "Java",
  "Kotlin",
  "Spring Boot",
  "Kafka",
  "Redis",
  "AWS S3",
  "MongoDB",
  "PostgreSQL",
];

const Experience = () => {
  return (
    <>
      <div className="ex" id="experience">
        <div className="section-head">
          <span className="path">GET /experience</span>
          <h2>Experience</h2>
          <span className="rule"></span>
        </div>

        {experience.map((data) => {
          return (
            <div
              key={data.id}
              className="ex-items"
              data-aos="fade-up"
              data-aos-duration="800"
            >
              <div className="rail">
                <span className="dot"></span>
                <div className="dates">
                  {data.startDate}
                  <br />
                  &darr;
                  <br />
                  {data.endDate}
                </div>
              </div>
              <div className="right">
                <h2>{data.role}</h2>
                {data.phase && <div className="phase-tag">{data.phase}</div>}
                <div className="org-row">
                  <span className="logo-chip">
                    <img src={`/assets/${data.imageSrc}`} alt={data.organisation} />
                  </span>
                  <span className="org-name">{data.organisation}</span>
                  <span className="loc">· {data.location}</span>
                </div>
                <ul>
                  {data.experiences.map((point, idx) => (
                    <li key={idx}>{point}</li>
                  ))}
                </ul>
                <div className="tech-chips">
                  {TECH_TAGS.map((tag) => (
                    <span className="tech-chip" key={tag}>
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </>
  );
};

export default Experience;
