import React, { useState, useEffect, useRef } from "react";
import { DATA } from "../data";

export default function Hero() {
  const canvasRef = useRef(null);
  const [titleIdx, setTitleIdx] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setTitleIdx((i) => (i + 1) % DATA.titles.length), 2400);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    let w, h, nodes;
    const NODE_COUNT = 55;

    function resize() {
      w = canvas.width = canvas.offsetWidth;
      h = canvas.height = canvas.offsetHeight;
    }
    function init() {
      nodes = Array.from({ length: NODE_COUNT }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.25,
        vy: (Math.random() - 0.5) * 0.25,
      }));
    }
    function tick() {
      ctx.clearRect(0, 0, w, h);
      nodes.forEach((n) => {
        n.x += n.vx;
        n.y += n.vy;
        if (n.x < 0 || n.x > w) n.vx *= -1;
        if (n.y < 0 || n.y > h) n.vy *= -1;
      });
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const dx = nodes[i].x - nodes[j].x;
          const dy = nodes[i].y - nodes[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 120) {
            ctx.strokeStyle = `rgba(61,220,255,${0.12 * (1 - dist / 120)})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(nodes[i].x, nodes[i].y);
            ctx.lineTo(nodes[j].x, nodes[j].y);
            ctx.stroke();
          }
        }
      }
      nodes.forEach((n) => {
        ctx.fillStyle = "rgba(61,220,255,0.55)";
        ctx.beginPath();
        ctx.arc(n.x, n.y, 1.6, 0, Math.PI * 2);
        ctx.fill();
      });
      requestAnimationFrame(tick);
    }
    resize();
    init();
    tick();
    window.addEventListener("resize", () => {
      resize();
      init();
    });
  }, []);

  return (
    <header className="hero">
      <canvas ref={canvasRef} className="hero-canvas" />
      <div className="hero-content">
        <h1 className="hero-name">{DATA.name}</h1>
        <div className="hero-title-rotator" key={titleIdx}>
          {DATA.titles[titleIdx]}
        </div>
        <p className="hero-bio">{DATA.objective}</p>
        <div className="hero-ctas">
          <a className="btn btn-primary" href="#contact">
            View My Work
          </a>
          <a className="btn btn-ghost" href={`mailto:${DATA.email}`}>
            Get In Touch
          </a>
        </div>
      </div>
      <div className="scroll-chevron">⌄</div>
      <style>{`
        .hero{ position:relative; min-height:100vh; display:flex; align-items:center;
          background: linear-gradient(160deg, var(--color-primary) 0%, var(--color-primary-deep) 100%);
          overflow:hidden; }
        .hero-canvas{ position:absolute; inset:0; width:100%; height:100%; }
        .hero-content{ position:relative; z-index:2; max-width:760px; margin:0 auto; padding:0 24px;
          text-align:center; animation: heroIn 1s ease both; }
        @keyframes heroIn{ from{ opacity:0; transform: translateY(24px);} to{opacity:1; transform:translateY(0);} }
        .hero-name{ font-family:'Playfair Display',serif; color:#fff;
          font-size: clamp(2.5rem, 6vw, 5rem); margin:0; letter-spacing:0.01em; }
        .hero-title-rotator{ color: var(--color-accent); font-family:'JetBrains Mono', monospace;
          font-size: clamp(1rem, 2vw, 1.3rem); margin-top:14px; animation: fadeIn 0.6s ease; }
        @keyframes fadeIn{ from{opacity:0;} to{opacity:1;} }
        .hero-bio{ color:#c7cbe6; font-family:'Inter',sans-serif; font-size:1.02rem; line-height:1.7;
          margin: 24px auto 0; max-width:560px; }
        .hero-ctas{ display:flex; gap:16px; justify-content:center; margin-top:34px; flex-wrap:wrap; }
        .btn{ padding:13px 28px; border-radius:2px; font-family:'Inter',sans-serif; font-size:0.92rem;
          text-decoration:none; position:relative; overflow:hidden; transition: transform 0.2s ease; }
        .btn:active{ transform: scale(0.96); }
        .btn-primary{ background: var(--color-accent); color: var(--color-primary-deep); font-weight:600; }
        .btn-primary:hover{ box-shadow: 0 0 24px rgba(61,220,255,0.5); }
        .btn-ghost{ border:1px solid rgba(255,255,255,0.4); color:#fff; }
        .btn-ghost:hover{ border-color:#fff; background: rgba(255,255,255,0.06); }
        .scroll-chevron{ position:absolute; bottom:28px; left:50%; transform:translateX(-50%);
          color: var(--color-accent); font-size:1.6rem; animation: bounce 1.8s infinite; z-index:2; }
        @keyframes bounce{ 0%,100%{ transform: translate(-50%,0);} 50%{ transform: translate(-50%,8px);} }
        @media (max-width:768px){ .hero-bio{ font-size:0.95rem; } }
      `}</style>
    </header>
  );
}
