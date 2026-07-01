import React, { useRef, useCallback } from "react";
import { DATA } from "../data";
import { useReveal } from "../hooks/useReveal";

export default function Contact() {
  const btnRef = useRef(null);
  const [ref, visible] = useReveal();
  const handleMove = useCallback((e) => {
    const btn = btnRef.current;
    if (!btn) return;
    const rect = btn.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    btn.style.transform = `translate(${x * 0.25}px, ${y * 0.25}px)`;
  }, []);
  const reset = () => { if (btnRef.current) btnRef.current.style.transform = "translate(0,0)"; };

  const items = [
    { label: "Email", value: DATA.email, href: `mailto:${DATA.email}` },
    { label: "Phone", value: DATA.phone, href: `tel:${DATA.phone}` },
    { label: "Location", value: DATA.location, href: null },
  ];

  return (
    <section id="contact" className="contact" ref={ref}>
      <div className="section-inner">
        <h2>Let's Connect</h2>
        <div className={`contact-list ${visible ? "in" : ""}`}>
          {items.map((it, i) => (
            <div className="contact-item" key={it.label} style={{ transitionDelay: `${i * 100}ms` }}>
              <span className="c-label">{it.label}</span>
              {it.href ? <a href={it.href}>{it.value}</a> : <span>{it.value}</span>}
            </div>
          ))}
        </div>
        <div
          className="magnet-wrap"
          onMouseMove={handleMove}
          onMouseLeave={reset}
        >
          <a ref={btnRef} className="magnet-btn" href={`mailto:${DATA.email}`}>
            Send Email
          </a>
        </div>
      </div>
      <style>{`
        .contact{ background: linear-gradient(160deg, var(--color-primary), var(--color-primary-deep)); padding:110px 0; text-align:center; }
        .contact h2{ font-family:'Playfair Display',serif; color:#fff; font-size:clamp(2rem,4vw,3rem); margin:0 0 50px; }
        .contact-list{ display:flex; flex-direction:column; gap:18px; max-width:420px; margin:0 auto 50px; }
        .contact-item{ display:flex; justify-content:space-between; border-bottom:1px solid rgba(255,255,255,0.12); padding-bottom:12px;
          opacity:0; transform: translateX(-14px); transition: all 0.5s ease; }
        .contact-list.in .contact-item{ opacity:1; transform: translateX(0); }
        .c-label{ color: var(--color-accent-soft); font-family:'JetBrains Mono', monospace; font-size:0.8rem; }
        .contact-item a, .contact-item span:last-child{ color:#fff; font-family:'Inter',sans-serif; text-decoration:none; }
        .contact-item a:hover{ color: var(--color-accent); }
        .magnet-wrap{ display:inline-block; }
        .magnet-btn{ display:inline-block; background: var(--color-accent); color: var(--color-primary-deep);
          font-weight:700; padding:16px 40px; border-radius:2px; text-decoration:none; transition: transform 0.15s ease; }
      `}</style>
    </section>
  );
}
