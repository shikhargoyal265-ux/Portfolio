import React, { useState } from "react";
import { DATA } from "../data";
import { useReveal } from "../hooks/useReveal";

export default function Education() {
  const [idx, setIdx] = useState(0);
  const [ref, visible] = useReveal();
  const next = () => setIdx((i) => (i + 1) % DATA.education.length);
  const prev = () => setIdx((i) => (i - 1 + DATA.education.length) % DATA.education.length);
  return (
    <section id="education" className="education" ref={ref}>
      <div className="section-inner">
        <span className="eyebrow center">Education</span>
        <h2 className="center">Academic record</h2>
        <div className={`carousel ${visible ? "in" : ""}`}>
          <button className="car-arrow" onClick={prev} aria-label="Previous">‹</button>
          <div className="edu-card">
            <div className="corner tl" /><div className="corner tr" /><div className="corner bl" /><div className="corner br" />
            <h3>{DATA.education[idx].degree}</h3>
            <p className="edu-inst">{DATA.education[idx].institution}</p>
            <p className="edu-year">{DATA.education[idx].year}</p>
          </div>
          <button className="car-arrow" onClick={next} aria-label="Next">›</button>
        </div>
        <div className="dots">
          {DATA.education.map((_, i) => (
            <span key={i} className={`dot ${i === idx ? "active" : ""}`} onClick={() => setIdx(i)} />
          ))}
        </div>
      </div>
      <style>{`
        .education{ background: var(--color-bg); padding:100px 0; }
        .education h2{ font-family:'Playfair Display',serif; font-size:clamp(1.8rem,3vw,2.4rem); margin:10px 0 50px; color:var(--color-text); }
        .carousel{ display:flex; align-items:center; justify-content:center; gap:20px; opacity:0; transform: translateY(16px); transition: all 0.6s ease; }
        .carousel.in{ opacity:1; transform: translateY(0); }
        .car-arrow{ background:none; border:1px solid var(--color-line); width:40px; height:40px; border-radius:50%;
          font-size:1.4rem; cursor:pointer; color: var(--color-text); flex-shrink:0; }
        .car-arrow:hover{ background: var(--color-primary); color:#fff; border-color: var(--color-primary); }
        .edu-card{ position:relative; background: var(--color-surface); border:1px solid var(--color-line); padding:44px 40px;
          max-width:440px; width:100%; text-align:center; transition: transform 0.4s ease; }
        .edu-card:hover{ transform: perspective(600px) rotateX(3deg) translateY(-4px); }
        .corner{ position:absolute; width:16px; height:16px; border: 2px solid var(--color-accent); }
        .corner.tl{ top:8px; left:8px; border-right:none; border-bottom:none; }
        .corner.tr{ top:8px; right:8px; border-left:none; border-bottom:none; }
        .corner.bl{ bottom:8px; left:8px; border-right:none; border-top:none; }
        .corner.br{ bottom:8px; right:8px; border-left:none; border-top:none; }
        .edu-card h3{ font-family:'Playfair Display',serif; color: var(--color-text); font-size:1.3rem; margin:0 0 12px; }
        .edu-inst{ color: var(--color-muted); font-family:'Inter',sans-serif; margin:0 0 6px; }
        .edu-year{ color: var(--color-accent-soft); font-family:'JetBrains Mono', monospace; font-size:0.85rem; }
        .dots{ display:flex; justify-content:center; gap:8px; margin-top:24px; }
        .dot{ width:8px; height:8px; border-radius:50%; background: var(--color-line); cursor:pointer; }
        .dot.active{ background: var(--color-accent); }
      `}</style>
    </section>
  );
}
