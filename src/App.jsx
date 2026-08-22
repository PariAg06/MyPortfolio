import React, { useEffect } from "react";
import Navbar from "./components/Navbar";
import Home from "./components/Home";
import Metrics from "./components/Metrics";
import Experience from "./components/Experience";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Contact from './components/Contact'
import Aos from "aos";
import "aos/dist/aos.css"


const App = () => {
 useEffect(() => {
  Aos.init({ once: true, duration: 800 });

 }, [])

  return (
    <>
      <Navbar />
      <Home />
      <Metrics />
      <Experience />
      <Skills />
      <Projects />
      <Contact />
      <footer className="site-footer">
        <span>© 2026 Pari Agarwal</span>
        <span>Built with React · Vite</span>
      </footer>
    </>
  );
};

export default App;
