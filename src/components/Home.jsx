import React, { useEffect, useRef } from "react";
import pdf from "../pdf/resume.pdf";
import hero from "./data/hero.json";
import Typed from "typed.js";

const Home = () => {
  const typedRef = useRef(null);
  useEffect(() => {
    const options = {
      strings: [
        "Backend Engineer",
        "Fintech Systems",
        "Spring Boot &amp; Kotlin",
        "APIs at Scale",
      ],
      typeSpeed: 55,
      backSpeed: 40,
      backDelay: 1400,
      loop: true,
    };

    const typed = new Typed(typedRef.current, options);

    return () => {
      typed.destroy();
    };
  }, []);

  return (
    <>
      <div className="home" id="home">
        <div className="left" data-aos="fade-up" data-aos-duration="900">
          <div className="eyebrow">
            <span className="dot"></span>
            Backend Engineer Intern · Fintech
          </div>

          <span className="hero-name">Pari Agarwal</span>
          <h1>
            <span ref={typedRef}></span>
          </h1>

          <p className="hero-bio">
            I build reliable backend systems for fintech products &mdash;
            Java &amp; Kotlin microservices, REST APIs, and streaming
            pipelines that hold up under real production load.
          </p>

          <div className="hero-cta">
            <a href={pdf} download="Pari_Agarwal_Resume.pdf" className="btn-console primary">
              Download Resume
            </a>
            <a href="#projects" className="btn-console ghost">
              View Work
            </a>
          </div>

          <div className="status-line">
            <span className="pulse"></span>
            Open to backend / fintech engineering opportunities
          </div>
        </div>

        <div className="right" data-aos="fade-up" data-aos-duration="900" data-aos-delay="150">
          <div className="console-card">
            <div className="console-bar">
              <span className="traffic"></span>
              <span className="traffic"></span>
              <span className="traffic"></span>
              <span className="file">GET /profile.json</span>
            </div>
            <div className="console-body">
              <div className="avatar-row">
                <img src={`/assets/${hero.imgSrc}`} alt="Pari Agarwal" />
                <div>
                  <div className="name">Pari Agarwal</div>
                  <div className="role">Backend Engineer, Fintech</div>
                </div>
              </div>
              <div>
                <span className="p">{"{"}</span>
                <br />
                &nbsp;&nbsp;<span className="k">"role"</span>
                <span className="p">:</span> <span className="s">"Backend Developer Intern"</span>
                <span className="p">,</span>
                <br />
                &nbsp;&nbsp;<span className="k">"company"</span>
                <span className="p">:</span> <span className="s">"Rapipay Fintech"</span>
                <span className="p">,</span>
                <br />
                &nbsp;&nbsp;<span className="k">"stack"</span>
                <span className="p">:</span> <span className="p">[</span>
                <span className="s">"Java"</span>
                <span className="p">,</span> <span className="s">"Kotlin"</span>
                <span className="p">,</span> <span className="s">"Spring Boot"</span>
                <span className="p">]</span>
                <span className="p">,</span>
                <br />
                &nbsp;&nbsp;<span className="k">"apisShipped"</span>
                <span className="p">:</span> <span className="n">18</span>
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
      </div>
    </>
  );
};

export default Home;
