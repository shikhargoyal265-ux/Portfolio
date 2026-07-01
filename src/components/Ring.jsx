import React, { useState, useEffect } from "react";
import { useReveal } from "../hooks/useReveal";

export default function Ring({ pct, label, delay }) {
  const [ref, visible] = useReveal();
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!visible) return;
    let raf;
    const start = performance.now();
    const dur = 1200;
    function step(t) {
      const p = Math.min((t - start) / dur, 1);
      setCount(Math.round(p * pct));
      if (p < 1) raf = requestAnimationFrame(step);
    }
    const timer = setTimeout(() => (raf = requestAnimationFrame(step)), delay);
    return () => {
      clearTimeout(timer);
      cancelAnimationFrame(raf);
    };
  }, [visible, pct, delay]);
  const r = 44;
  const c = 2 * Math.PI * r;
  return (
    <div className="ring" ref={ref}>
      <svg viewBox="0 0 110 110">
        <circle cx="55" cy="55" r={r} fill="none" stroke="var(--color-line)" strokeWidth="8" />
        <circle
          cx="55" cy="55" r={r} fill="none" stroke="var(--color-accent)" strokeWidth="8"
          strokeDasharray={c} strokeDashoffset={c - (c * count) / 100}
          strokeLinecap="round" transform="rotate(-90 55 55)"
          style={{ transition: "stroke-dashoffset 0.1s linear" }}
        />
        <text x="55" y="61" textAnchor="middle" fontFamily="Inter, sans-serif" fontSize="18" fontWeight="700" fill="var(--color-text)">
          {count}%
        </text>
      </svg>
      <span>{label}</span>
    </div>
  );
}
