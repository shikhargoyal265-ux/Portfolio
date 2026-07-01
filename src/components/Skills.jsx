import React from "react";
import { DATA } from "../data";
import { useReveal } from "../hooks/useReveal";
import Ring from "./Ring";

export default function Skills() {
  const [ref, visible] = useReveal();
  const categories = Object.entries(DATA.skills);
  const topSkills = categories.flatMap(([, arr]) => arr).sort((a, b) => b.level - a.level).slice(0, 4);

  return (
    <section id="skills" className="skills" ref={ref}>
      <div className="section-inner">
        <span className="eyebrow center">Skills & Expertise</span>
        <h2 className="center">What I work with</h2>
        <div className={`hex-grid ${visible ? "in" : ""}`}>
          {categories.map(([cat, items], ci) =>
            items.map((s, i) => (
              <div className="hex-wrap" key={s.name} style={{ transitionDelay: `${(ci * 2 + i) * 80}ms` }}>
                <div className="hex">
                  <div className="hex-face front">
                    <strong>{s.name}</strong>
                    <small>{cat}</small>
                  </div>
                  <div className="hex-face back">
                    <span>{s.level}%</span>
                    <small>proficiency</small>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
        <div className="soft-skills">
          {DATA.soft.map((s) => (
            <span key={s} className="soft-pill">{s}</span>
          ))}
        </div>
        <div className="rings">
          {topSkills.map((s, i) => (
            <Ring key={s.name} pct={s.level} label={s.name} delay={i * 150} />
          ))}
        </div>
      </div>
      <style>{`
        .skills{ background: var(--color-surface); padding:100px 0; }
        .eyebrow.center, h2.center{ text-align:center; display:block; }
        .skills h2{ font-family:'Playfair Display',serif; font-size:clamp(1.8rem,3vw,2.4rem); margin:10px 0 50px; color:var(--color-text); }
        .hex-grid{ display:flex; flex-wrap:wrap; justify-content:center; gap:18px; perspective:1000px; }
        .hex-wrap{ opacity:0; transform: scale(0.6); transition: all 0.5s ease; }
        .hex-grid.in .hex-wrap{ opacity:1; transform: scale(1); }
        .hex{ width:150px; height:130px; position:relative; transform-style: preserve-3d; transition: transform 0.6s ease; cursor:pointer; }
        .hex:hover{ transform: rotateY(180deg); }
        .hex-face{ position:absolute; inset:0; backface-visibility:hidden; display:flex; flex-direction:column;
          align-items:center; justify-content:center; text-align:center; padding:10px;
          clip-path: polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%); }
        .hex-face.front{ background: var(--color-primary); color:#fff; }
        .hex-face.front strong{ font-family:'Inter',sans-serif; font-size:0.85rem; }
        .hex-face.front small{ color: var(--color-accent-soft); margin-top:4px; font-size:0.7rem; }
        .hex-face.back{ background: var(--color-accent); color: var(--color-primary-deep); transform: rotateY(180deg); font-family:'JetBrains Mono', monospace; }
        .hex-face.back span{ font-size:1.4rem; font-weight:700; }
        .soft-skills{ display:flex; flex-wrap:wrap; gap:10px; justify-content:center; margin:44px 0; }
        .soft-pill{ border:1px solid var(--color-line); padding:6px 16px; border-radius:20px; font-family:'Inter',sans-serif; font-size:0.82rem; color: var(--color-muted); }
        .rings{ display:flex; flex-wrap:wrap; justify-content:center; gap:36px; margin-top:20px; }
        .ring{ display:flex; flex-direction:column; align-items:center; width:100px; }
        .ring svg{ width:100px; }
        .ring span{ font-family:'Inter',sans-serif; font-size:0.8rem; color: var(--color-muted); margin-top:8px; text-align:center; }
      `}</style>
    </section>
  );
}
