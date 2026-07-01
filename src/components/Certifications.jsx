import React, { useState } from "react";
import { DATA } from "../data";
import { useReveal } from "../hooks/useReveal";

export default function Certifications() {
  const [ref, visible] = useReveal();
  const [open, setOpen] = useState(null);
  return (
    <section id="certifications" className="certs" ref={ref}>
      <div className="section-inner">
        <span className="eyebrow center">Certifications</span>
        <h2 className="center">Credentials</h2>
        <div className={`badge-grid ${visible ? "in" : ""}`}>
          {DATA.certifications.map((c) => (
            <div className="badge" key={c} onClick={() => setOpen(c)}>
              <span className="badge-icon">◆</span>
              {c}
            </div>
          ))}
        </div>
      </div>
      {open && (
        <div className="modal-overlay" onClick={() => setOpen(null)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <h3>{open}</h3>
            <p>A foundational course covering essential computer literacy and operating fundamentals.</p>
            <button onClick={() => setOpen(null)}>Close</button>
          </div>
        </div>
      )}
      <style>{`
        .certs{ background: var(--color-bg); padding:100px 0; }
        .certs h2{ font-family:'Playfair Display',serif; font-size:clamp(1.8rem,3vw,2.4rem); margin:10px 0 50px; color:var(--color-text); }
        .badge-grid{ display:flex; flex-wrap:wrap; justify-content:center; gap:16px; }
        .badge{ position:relative; overflow:hidden; background: var(--color-surface); border:1px solid var(--color-line);
          padding:16px 24px; border-radius:8px; font-family:'Inter',sans-serif; font-size:0.9rem; color:var(--color-text);
          cursor:pointer; display:flex; align-items:center; gap:10px; opacity:0; transform: translateY(14px); transition: all 0.5s ease; }
        .badge-grid.in .badge{ opacity:1; transform: translateY(0); }
        .badge:hover{ box-shadow: 0 4px 18px rgba(20,27,61,0.1); }
        .badge-icon{ color: var(--color-accent); }
        .modal-overlay{ position:fixed; inset:0; background: rgba(10,14,36,0.6); display:flex; align-items:center; justify-content:center; z-index:200; }
        .modal{ background:#fff; padding:32px; border-radius:8px; max-width:380px; text-align:center; }
        .modal h3{ font-family:'Playfair Display',serif; color: var(--color-text); }
        .modal p{ color: var(--color-muted); font-family:'Inter',sans-serif; margin:12px 0 20px; }
        .modal button{ background: var(--color-primary); color:#fff; border:none; padding:10px 22px; border-radius:4px; cursor:pointer; }
      `}</style>
    </section>
  );
}
