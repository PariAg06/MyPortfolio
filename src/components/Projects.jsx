import React from "react";
import project from "./data/projects.json";

/* Tech name -> logo file in /public/assets (only real logos; others stay text-only) */
const TECH_ICONS = {
  Java: "java",
  "Spring Boot": "spring",
  "Spring Security": "spring-security",
  JWT: "jwt",
  PostgreSQL: "postgresql",
  Hibernate: "hibernate",
  MongoDB: "mongodb",
};

/* Logos that are black and would vanish on the dark chips */
const INVERT = new Set(["jwt"]);

const LockIcon = () => (
  <svg
    viewBox="0 0 24 24"
    width="14"
    height="14"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <rect x="5" y="11" width="14" height="10" rx="2" />
    <path d="M8 11V8a4 4 0 0 1 8 0v3" />
  </svg>
);

/* "LifeOS AI – AI-Powered Document Assistant" -> name + tagline */
const splitTitle = (title) => {
  const parts = title.split(/\s[-–—]\s/);
  return { name: parts[0], tagline: parts.slice(1).join(" – ") };
};

const Projects = () => {
  return (
    <section className="projects" id="projects">
      <div className="section-head">
        <span className="path">GET /projects</span>
        <h2>Projects</h2>
        <span className="rule"></span>
      </div>

      <div className="proj-grid">
        {project.map((data) => {
          const { name, tagline } = splitTitle(data.title);
          const hasLinks = data.demo || data.source;

          return (
            <article
              key={data.key}
              className="proj-card"
              data-aos="fade-up"
              data-aos-duration="800"
            >
              {/* Logo is contained, never cropped. Optional "imageBg" in the JSON sets the backdrop. */}
              <div
                className="proj-media"
                style={data.imageBg ? { background: data.imageBg } : undefined}
              >
                <img src={data.imageSrc} alt={`${name} logo`} loading="lazy" />
              </div>

              <div className="proj-body">
                {data.organisation && (
                  <div className="proj-meta">
                    <span className="proj-org">{data.organisation}</span>
                    <span
                      className={`status-pill ${
                        data.confidential ? "confidential" : "public"
                      }`}
                    >
                      {data.confidential ? "CONFIDENTIAL" : "PUBLIC"}
                    </span>
                  </div>
                )}

                <h3 className="proj-title">{name}</h3>
                {tagline && <p className="proj-tagline">{tagline}</p>}

                <p className="proj-desc">{data.description}</p>

                <ul className="proj-tech" aria-label="Technologies used">
                  {data.technologies.map((tech) => {
                    const icon = TECH_ICONS[tech];
                    return (
                      <li className="tech-chip" key={tech}>
                        {icon && (
                          <img
                            src={`/assets/${icon}.png`}
                            alt=""
                            className={INVERT.has(icon) ? "invert" : ""}
                            loading="lazy"
                          />
                        )}
                        {tech}
                      </li>
                    );
                  })}
                </ul>

                {/* Actions are pinned to the bottom so both cards line up */}
                {data.confidential ? (
                  <p className="proj-note">
                    <LockIcon />
                    Client project. Details available on request.
                  </p>
                ) : (
                  hasLinks && (
                    <div className="proj-actions">
                      {data.demo && (
                        <a
                          href={data.demo}
                          className="proj-btn primary"
                          target="_blank"
                          rel="noreferrer"
                        >
                          Live demo
                        </a>
                      )}
                      {data.source && (
                        <a
                          href={data.source}
                          className="proj-btn"
                          target="_blank"
                          rel="noreferrer"
                        >
                          View source
                        </a>
                      )}
                    </div>
                  )
                )}
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
};

export default Projects;
