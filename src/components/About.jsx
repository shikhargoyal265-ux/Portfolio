import React from "react";
import { useReveal } from "../hooks/useReveal";

export default function About() {
  const [ref, visible] = useReveal();
  return (
    <section id="about" className="about" ref={ref}>
      <div className="section-inner about-grid">
        <div className={`about-avatar ${visible ? "in" : ""}`}>
          <svg viewBox="0 0 200 200" className="avatar-svg">
            <polygon points="100,15 180,60 180,140 100,185 20,140 20,60" fill="none" stroke="var(--color-accent)" strokeWidth="2" />
            <polygon points="100,45 150,72 150,128 100,155 50,128 50,72" fill="var(--color-primary)" opacity="0.9" />
            <text x="100" y="112" textAnchor="middle" fontFamily="Playfair Display, serif" fontSize="46" fill="var(--color-accent)">SG</text>
          </svg>
        </div>
        <div className={`about-text ${visible ? "in" : ""}`}>
          <span className="eyebrow">About</span>
          <h2>Building a foundation, one system at a time</h2>
          <p>
            I'm a second-year Information Technology undergraduate at DIT University, Dehradun,
            developing a solid base in programming, data structures, and database systems. My focus
            right now is on turning classroom fundamentals — C, Java, SQL, algorithms — into small,
            working pieces of software, while I prepare for a full-time role in the IT sector.
          </p>
          <div className="timeline">
            <div className="tl-item">
              <span className="tl-dot" />
              <div>
                <strong>Class XII</strong>
                <p>Raja Rammohan Roy Academy, Dehradun</p>
              </div>
            </div>
            <div className="tl-item">
              <span className="tl-dot" />
              <div>
                <strong>B.Tech, Information Technology</strong>
                <p>DIT University, Dehradun — 2nd Year, 4th Semester</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <style>{`
        .about{ background: var(--color-bg); padding: 100px 0; }
        .section-inner{ max-width:1000px; margin:0 auto; padding:0 24px; }
        .about-grid{ display:grid; grid-template-columns: 260px 1fr; gap:56px; align-items:center; }
        .about-avatar{ opacity:0; transform: scale(0.9); transition: all 0.7s ease; }
        .about-avatar.in{ opacity:1; transform: scale(1); }
        .avatar-svg{ width:100%; filter: drop-shadow(0 0 18px rgba(61,220,255,0.35));
          animation: pulseGlow 3.5s ease-in-out infinite; }
        @keyframes pulseGlow{ 0%,100%{ filter: drop-shadow(0 0 10px rgba(61,220,255,0.25)); }
          50%{ filter: drop-shadow(0 0 22px rgba(61,220,255,0.5)); } }
        .about-text{ opacity:0; transform: translateY(16px); transition: all 0.7s ease 0.15s; }
        .about-text.in{ opacity:1; transform: translateY(0); }
        .eyebrow{ color: var(--color-accent-soft); font-family:'JetBrains Mono', monospace; font-size:0.8rem; letter-spacing:0.1em; text-transform:uppercase; }
        .about-text h2{ font-family:'Playfair Display',serif; font-size: clamp(1.8rem,3vw,2.4rem); margin:10px 0 16px; color: var(--color-text); }
        .about-text p{ color: var(--color-muted); line-height:1.75; font-family:'Inter',sans-serif; }
        .timeline{ margin-top:30px; border-left:2px dotted var(--color-line); padding-left:24px; display:flex; flex-direction:column; gap:20px; }
        .tl-item{ position:relative; display:flex; gap:14px; }
        .tl-dot{ position:absolute; left:-30px; top:4px; width:10px; height:10px; border-radius:50%;
          background: var(--color-accent); box-shadow: 0 0 8px var(--color-accent); }
        .tl-item strong{ color: var(--color-text); font-family:'Inter',sans-serif; }
        .tl-item p{ color: var(--color-muted); margin:2px 0 0; font-size:0.92rem; }
        @media (max-width:768px){ .about-grid{ grid-template-columns:1fr; text-align:center; }
          .about-avatar{ max-width:180px; margin:0 auto; } .timeline{ text-align:left; } }
      `}</style>
    </section>
  );
}
