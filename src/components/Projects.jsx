import React from "react";
import project from "./data/projects.json";

const Projects = () => {
  return (
    <>
      <div className="projects" id="projects">
        <div className="section-head">
          <span className="path">GET /projects</span>
          <h2>Projects</h2>
          <span className="rule"></span>
        </div>

        <div className="row g-4">
          {project.map((data) => (
            <div key={data.key} className="col-sm-6 col-lg-4">
              <div
                className="card h-100"
                data-aos="fade-up"
                data-aos-duration="800"
              >
                <div className="img">
                  <img src={data.imageSrc} className="card-img-top" alt={data.title} />
                </div>
                <div className="card-body">
                  {data.organisation && (
                    <div className="card-org">
                      <span>{data.organisation}</span>
                      <span
                        className={`status-pill ${data.confidential ? "confidential" : "public"}`}
                      >
                        {data.confidential ? "CONFIDENTIAL" : "PUBLIC"}
                      </span>
                    </div>
                  )}
                  <h5 className="card-title">{data.title}</h5>
                  <p className="card-text">{data.description}</p>
                  {data.confidential ? (
                    <span className="btn disabled">Details on request</span>
                  ) : (
                    <>
                      <a href={data.demo} className="btn">
                        Demo
                      </a>
                      <a href={data.source} className="btn">
                        Code
                      </a>
                    </>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default Projects;
