import React, { useState } from "react";
import { THEME } from "./data";
import Intro from "./components/Intro";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Education from "./components/Education";
import Projects from "./components/Projects";
import Certifications from "./components/Certifications";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import { ProgressBar, BackToTop } from "./components/ScrollUtils";

export default function App() {
  const [introDone, setIntroDone] = useState(false);
  return (
    <div className="app-root" style={{ background: "var(--color-bg)", fontFamily: "Inter, sans-serif" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@600;700&family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap');
        ${THEME}
        *{ box-sizing:border-box; }
        html{ scroll-behavior:smooth; }
        body{ margin:0; }
      `}</style>
      {!introDone && <Intro onDone={() => setIntroDone(true)} />}
      <ProgressBar />
      <Navbar />
      <Hero />
      <About />
      <Skills />
      <Education />
      <Projects />
      <Certifications />
      <Contact />
      <Footer />
      <BackToTop />
    </div>
  );
}
