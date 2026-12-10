
import React from "react";
import education from "./data/education.json";

const Education = () => {
  return (
    <div className="ex" id="education">
      <div className="section-head">
        <span className="path">GET /education</span>
        <h2>Education</h2>
        <span className="rule"></span>
      </div>

      {education.map((data) => (
        <div className="ex-items" key={data.id} data-aos="fade-up">
          <div className="rail">
            <span className="dot"></span>
            <div className="dates">{data.year}</div>
          </div>

          <div className="right">
            <h2>{data.degree}</h2>
            <div className="org-row">
              <span className="org-name">{data.institution}</span>
              <span className="loc">· {data.location}</span>
            </div>
            <p>{data.score}</p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Education;
