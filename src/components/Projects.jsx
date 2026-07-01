import React from "react";
import { DATA } from "../data";
import { useReveal } from "../hooks/useReveal";

export default function Projects() {
  const [ref, visible] = useReveal();
  return (
    <section id="projects" className="projects" ref={ref}>
      <div className="section-inner">
        <span className="eyebrow center">Projects</span>
        <h2 className="center">Things I've built</h2>
        <div className={`proj-grid ${visible ? "in" : ""}`}>
          {DATA.projects.map((p, i) => (
            <div className="proj-card" key={p.name} style={{ transitionDelay: `${i * 100}ms` }}>
              <div className="proj-inner">
                <div className="proj-front">
                  <span className="proj-stack">{p.stack}</span>
                  <h3>{p.name}</h3>
                </div>
                <div className="proj-back">
                  <p>{p.description}</p>
                  <span className="proj-tag">{p.stack}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      <style>{`
        .projects{ background: var(--color-surface); padding:100px 0; }
        .projects h2{ font-family:'Playfair Display',serif; font-size:clamp(1.8rem,3vw,2.4rem); margin:10px 0 50px; color:var(--color-text); }
        .proj-grid{ display:grid; grid-template-columns: repeat(auto-fit, minmax(260px,1fr)); gap:28px; perspective:1200px; }
        .proj-card{ opacity:0; transform: translateY(24px); transition: all 0.6s ease; height:220px; }
        .proj-grid.in .proj-card{ opacity:1; transform: translateY(0); }
        .proj-inner{ position:relative; width:100%; height:100%; transform-style: preserve-3d; transition: transform 0.7s ease; }
        .proj-card:hover .proj-inner{ transform: rotateY(180deg); }
        .proj-front, .proj-back{ position:absolute; inset:0; backface-visibility:hidden; border-radius:6px; padding:28px; display:flex; flex-direction:column; justify-content:flex-end; }
        .proj-front{ background: linear-gradient(160deg, var(--color-primary), var(--color-primary-deep)); }
        .proj-front:hover{ box-shadow: 0 0 0 2px var(--color-accent); }
        .proj-stack{ color: var(--color-accent); font-family:'JetBrains Mono', monospace; font-size:0.75rem; }
        .proj-front h3{ color:#fff; font-family:'Playfair Display',serif; margin:8px 0 0; }
        .proj-back{ background: var(--color-bg); border:1px solid var(--color-line); transform: rotateY(180deg); justify-content:space-between; }
        .proj-back p{ color: var(--color-muted); font-family:'Inter',sans-serif; font-size:0.9rem; line-height:1.6; }
        .proj-tag{ align-self:flex-start; background: var(--color-accent); color: var(--color-primary-deep); font-size:0.7rem; padding:4px 10px; border-radius:12px; font-family:'JetBrains Mono', monospace; }
      `}</style>
    </section>
  );
}
