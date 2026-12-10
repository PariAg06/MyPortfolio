
import React, { useEffect, useRef } from "react";
import pdf from "../pdf/resume.pdf";
import hero from "./data/hero.json";
import Typed from "typed.js";

const Home = () => {
  const typedRef = useRef(null);

  useEffect(() => {
    const typed = new Typed(typedRef.current, {
      strings: [
        "Backend Sytems",
        "Java & Spring Boot APIs",
        "Fintech Backend Systems",
        "REST API Integration",
        "Database Management",
      ],
      typeSpeed: 55,
      backSpeed: 40,
      backDelay: 1400,
      loop: true,
    });

    return () => typed.destroy();
  }, []);

  return (
    <section className="home" id="home">
      <div className="left" data-aos="fade-up" data-aos-duration="900">
        <div className="eyebrow">
          <span className="dot"></span>
          Backend Developer · Java · Fintech
        </div>

        <span className="hero-name">Pari Agarwal</span>

        <h1 className="hero-title">
          I build <span ref={typedRef}></span>
        </h1>

        <p className="hero-bio">
Hi, I'm Pari Agarwal, a B.Tech graduate in Computer Science (AI), class of '26, with an 8.6 CGPA. Over the past 1.4 years at Rapipay Fintech, from intern to full-time developer, I've built production backend services with Java, Spring Boot, JWT, PostgreSQL, MongoDB and Redis. I'm most interested in secure, fast APIs and in bringing AI into backend products, like the document assistant I built on the Gemini API. I've already shipped code in a live fintech environment, so I can start contributing from day one, and I'm available to join immediately.        </p>

        <div className="hero-cta">
          <a
            href={pdf}
            download="Pari_Agarwal_Resume.pdf"
            className="btn-console primary"
          >
            Download Resume <span>↓</span>
          </a>

          <a href="#projects" className="btn-console ghost">
            View My Work <span>↗</span>
          </a>
        </div>

        <div className="status-line">
          <span className="pulse"></span>
          Open to Backend / Java Developer Opportunities
        </div>
      </div>

      <div
        className="right"
        data-aos="fade-up"
        data-aos-duration="900"
        data-aos-delay="150"
      >
        <div className="hero-profile">
          <div className="profile-image-wrap">
          <img
  className="profile-photo"
  src={`/assets/${hero.imgSrc}`}
  alt="Pari Agarwal"
/>
            <span className="profile-status">
              <span className="pulse"></span>
              Immediate Joiner
            </span>
          </div>

          <div className="profile-caption">
            <span className="caption-label">JAVA BACKEND DEVELOPER </span>
            <h2>Pari Agarwal</h2>
            <p>1.4 Years Experience · Java · Spring Boot · REST APIs </p>
          </div>

          <div className="console-card">
            <div className="console-bar">
              <span className="traffic"></span>
              <span className="traffic"></span>
              <span className="traffic"></span>
              <span className="file">GET /profile.json</span>
            </div>

            <div className="console-body">
              <span className="p">{"{"}</span>
              <br />

              &nbsp;&nbsp;<span className="k">"role"</span>
              <span className="p">:</span>{" "}
              <span className="s">"Backend Developer"</span>
              <span className="p">,</span>
              <br />

              &nbsp;&nbsp;<span className="k">"company"</span>
              <span className="p">:</span>{" "}
              <span className="s">"Rapipay Fintech"</span>
              <span className="p">,</span>
              <br />

              &nbsp;&nbsp;<span className="k">"stack"</span>
              <span className="p">:</span>{" "}
              <span className="p">[</span>
              <span className="s">"Java"</span>
              <span className="p">,</span>{" "}
              <span className="s">"Spring Boot"</span>
              <span className="p">,</span>{" "}
              <span className="s">"REST APIs"</span>
               <span className="p">,</span>{" "}
              <span className="s">"PostgreSQL"</span>
               <span className="p">,</span>{" "}
              <span className="s">"MongoDB"</span>
               <span className="p">,</span>{" "}
              <span className="s">"Redis"</span>
               <span className="p">,</span>{" "}
              <span className="s">"MicroServices"</span>
              <span className="p">]</span>
              <span className="p">,</span>
              <br />

              &nbsp;&nbsp;<span className="k">"experience"</span>
              <span className="p">:</span>{" "}
              <span className="s">"Internship + Full-Time"</span>
              <span className="p">,</span>
              <br />

              &nbsp;&nbsp;<span className="k">"apis"</span>
              <span className="p">:</span>{" "}
              <span className="s">"REST APIs"</span>
              <span className="p">,</span>
              <br />

              &nbsp;&nbsp;<span className="k">"status"</span>
              <span className="p">:</span>{" "}
              <span className="badge-online">
                <span className="pulse"></span>
                "online"
              </span>
              <br />

              <span className="p">{"}"}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Home;
