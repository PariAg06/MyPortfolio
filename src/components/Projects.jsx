
import React from "react";

/* Technology name -> logo file in /public/assets */
const TECH_ICONS = {
  Java: "java",
  "Spring Boot": "spring",
  "Spring Security": "spring-security",
  JWT: "jwt",
  PostgreSQL: "postgresql",
  Hibernate: "hibernate",
};

/* Dark logos that need inversion */
const INVERT = new Set(["jwt"]);

/* Projects extracted from Pari's resume */
const projects = [
  {
    key: "lifeos-ai",
    name: "LifeOS AI",
    tagline: "AI-Powered Document Assistant",
    date: "March 2026 – June 2026",
    imageSrc: "/assets/lifeos.png",
    description:
      "Developed a secure AI-powered document assistant using Java 21, Spring Boot, and Spring Security. Implemented JWT authentication, BCrypt password hashing, and role-based access control. Built document management REST APIs with PDF validation, file storage, metadata persistence, and user-specific ownership using PostgreSQL and Spring Data JPA. Integrated an end-to-end RAG pipeline using Python, LangChain, Hugging Face embeddings, and ChromaDB, with Groq-hosted LLMs for context-aware question answering and map-reduce summarization.",
    technologies: [
      "Java",
      "Spring Boot",
      "Spring Security",
      "JWT",
      "PostgreSQL",
      "Spring Data JPA",
      "Python",
      "LangChain",
      "Hugging Face",
      "ChromaDB",
      "Groq LLM",
    ],
    demo: "https://lifeos-ai-edyx.onrender.com/", // Add your live demo URL
    source: "https://github.com/PariAg06/lifeos-ai/tree/feature/chroma-rag", // Add your GitHub repository URL
  },
  {
    key: "atelier",
    name: "Atelier",
    tagline: "Full-Stack E-commerce Platform",
    date: "October 2025 – December 2025",
    imageSrc: "/assets/atelier.png",
    description:
      "Developed a full-stack e-commerce application using Java 21, Spring Boot, and MySQL, following a layered Controller-Service-Repository architecture. Designed REST APIs for product and category management, customer operations, persistent shopping carts, and order processing using Spring Data JPA and Hibernate. Implemented DTO-based API design, Jakarta Validation, and centralized exception handling using @RestControllerAdvice. Built a responsive storefront with customer registration, authentication, cart management, checkout, and order history. Deployed using Docker and Render.",
    technologies: [
      "Java",
      "Spring Boot",
      "MySQL",
      "Spring Data JPA",
      "Hibernate",
      "Docker",
      "HTML",
      "CSS",
      "JavaScript",
    ],
    demo: "https://atelier-ecommerce-2v5m.onrender.com/", // Add your live demo URL
    source: "https://github.com/PariAg06/ecommerce-site/tree/master", // Add your GitHub repository URL
  },
];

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

const Projects = () => {
  return (
    <section className="projects" id="projects">
      <div className="section-head">
        <span className="path">GET /projects</span>
        <h2>Projects</h2>
        <span className="rule"></span>
      </div>

      <div className="proj-grid">
        {projects.map((data) => (
          <article
            key={data.key}
            className="proj-card"
            data-aos="fade-up"
            data-aos-duration="800"
          >
            {/* Project image */}
            <div className="proj-media">
              {data.imageSrc ? (
                <img
                  src={data.imageSrc}
                  alt={`${data.name} project`}
                  loading="lazy"
                  onError={(e) => {
                    e.currentTarget.style.display = "none";
                  }}
                />
              ) : (
                <span className="project-mark">
                  {data.name.slice(0, 2).toUpperCase()}
                </span>
              )}
            </div>

            <div className="proj-body">
              <div className="proj-meta">
                <span className="proj-org">{data.date}</span>
                <span className="status-pill public">
                  PERSONAL PROJECT
                </span>
              </div>

              <h3 className="proj-title">{data.name}</h3>

              <p className="proj-tagline">{data.tagline}</p>

              <p className="proj-desc">{data.description}</p>

              <ul
                className="proj-tech"
                aria-label="Technologies used"
              >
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

              {/* Project links */}
              {(data.demo || data.source) && (
                <div className="proj-actions">
                  {data.demo && (
                    <a
                      href={data.demo}
                      className="proj-btn primary"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Live Demo
                    </a>
                  )}

                  {data.source && (
                    <a
                      href={data.source}
                      className="proj-btn"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      View Source
                    </a>
                  )}
                </div>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};

export default Projects;
