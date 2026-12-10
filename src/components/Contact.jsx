import React from "react";
import { CiLinkedin } from "react-icons/ci";
import { FaGithubSquare } from "react-icons/fa";
import { SiGmail } from "react-icons/si";

const Contact = () => {
  return (
    <>
      <div className="contact" id="contact">
        <div className="section-head" style={{ justifyContent: "center" }}>
          <span className="path">POST /contact</span>
        </div>
        <h1>Let's build something reliable.</h1>
        <p className="contact-sub">
          Open to backend and fintech engineering roles &mdash; feel free to
          reach out for opportunities, collaborations, or just to talk
          systems.
        </p>
        <div>
        <a href="mailto:agarwalpari185@gmail.com" className="contact-email">
          agarwalpari185@gmail.com
        </a>
        </div>
        <div>
         <a href="tel:+916397053178" className="contact-email contact-phone">
    +91 63970 53178
     </a>
    </div>
 
        <div
          className="contact-icon"
          data-aos="fade-up"
          data-aos-duration="800"
        >
          <a href="https://www.linkedin.com/in/ag06012005/" target="_blank" className="items">
            <CiLinkedin className="icons" />
          </a>
          <a href="https://github.com/PariAg06" target="_blank" className="items">
            <FaGithubSquare className="icons" />
          </a>
          <a
            href="mailto:agarwalpari185@gmail.com"
            target="_blank"
            className="items"
          >
            <SiGmail className="icons" />
          </a>
        </div>
      </div>
    </>
  );
};

export default Contact;
