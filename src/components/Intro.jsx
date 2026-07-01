import React, { useState, useEffect } from "react";
import { DATA } from "../data";

export default function Intro({ onDone }) {
  const [phase, setPhase] = useState(0);
  const lines = ["> initializing_profile.sh", "> loading name...", `> ${DATA.name}`, "> ready."];
  const [shown, setShown] = useState(0);

  useEffect(() => {
    const t = setTimeout(() => setShown((s) => Math.min(s + 1, lines.length)), 380);
    return () => clearTimeout(t);
  }, [shown]);

  useEffect(() => {
    const end = setTimeout(() => setPhase(1), 2200);
    const done = setTimeout(() => onDone(), 2900);
    return () => {
      clearTimeout(end);
      clearTimeout(done);
    };
  }, [onDone]);

  return (
    <div className={`intro ${phase === 1 ? "intro-out" : ""}`}>
      <button className="skip-btn" onClick={onDone}>
        Skip Intro
      </button>
      <div className="terminal">
        {lines.slice(0, shown).map((l, i) => (
          <div key={i} className="term-line" style={{ animationDelay: `${i * 0.05}s` }}>
            {l}
            {i === shown - 1 && <span className="cursor-blink">▌</span>}
          </div>
        ))}
      </div>
      <style>{`
        .intro{
          position:fixed; inset:0; z-index:999;
          background: var(--color-primary-deep);
          display:flex; align-items:center; justify-content:center;
          transition: transform 0.7s cubic-bezier(.77,0,.18,1), opacity 0.7s ease;
        }
        .intro-out{ transform: translateY(-100%); opacity:0.4; pointer-events:none; }
        .terminal{
          font-family:'JetBrains Mono', monospace;
          color: var(--color-accent);
          font-size: clamp(1rem, 2.4vw, 1.6rem);
          min-width: 280px;
        }
        .term-line{ opacity:0; animation: fadeIn 0.4s forwards; margin-bottom:0.4em; }
        @keyframes fadeIn{ to{ opacity:1; } }
        .cursor-blink{ animation: blink 1s steps(1) infinite; }
        @keyframes blink{ 50%{ opacity:0; } }
        .skip-btn{
          position:absolute; top:24px; right:24px;
          background:transparent; border:1px solid var(--color-accent);
          color:var(--color-accent); padding:8px 16px; border-radius:2px;
          font-family:'Inter',sans-serif; font-size:0.8rem; cursor:pointer;
          opacity:0; animation: fadeIn 0.4s forwards 0.5s;
        }
        .skip-btn:hover{ background: var(--color-accent); color: var(--color-primary-deep); }
      `}</style>
    </div>
  );
}
