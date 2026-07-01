import React, { useState, useEffect, useRef, useCallback } from "react";

/*
=====================================================================
  SHIKHAR GOYAL — PERSONAL PORTFOLIO
  Single-file React component. Data below is parsed from resume.
  Design language: "Systems & Circuits" — an IT undergrad's world of
  terminals, schemas, and logic gates, rendered in a quiet, mature
  indigo/cyan palette instead of loud neon-hacker cliches.
=====================================================================
*/

/* ---------------------------------------------------------------
   RESUME DATA (extracted)
--------------------------------------------------------------- */
const DATA = {
  name: "Shikhar Goyal",
  titles: ["IT Undergraduate", "Java Programmer", "Aspiring Software Engineer"],
  location: "Dehradun, Uttarakhand, India",
  phone: "8218168970",
  email: "shikhargoyal265@gmail.com",
  objective:
    "To secure an entry-level position in the IT sector where I can apply my foundational knowledge of programming, databases, and system operations while gaining practical experience and contributing effectively to organizational goals.",
  education: [
    {
      degree: "B.Tech in Information Technology",
      institution: "DIT University, Dehradun",
      year: "Currently in 2nd Year (4th Semester)",
    },
    {
      degree: "Class XII",
      institution: "Raja Rammohan Roy Academy, Dehradun",
      year: "Completed",
    },
  ],
  skills: {
    Languages: [{ name: "C", level: 65 }, { name: "Java", level: 75 }],
    "Core Subjects": [
      { name: "Data Structures & Algorithms", level: 70 },
      { name: "Design & Analysis of Algorithms", level: 60 },
    ],
    Database: [{ name: "SQL (CRUD)", level: 65 }],
    Tools: [{ name: "MS Excel", level: 70 }, { name: "MS PowerPoint", level: 75 }],
    Concepts: [{ name: "Operating Systems", level: 50 }],
  },
  soft: ["Problem-solving", "Teamwork", "Quick learner", "Communication"],
  projects: [
    {
      name: "Tic-Tac-Toe Game",
      stack: "Java",
      description:
        "A classic two-player game built from scratch — the game logic, turn handling, and win detection are all hand-coded, with a simple console interface for user interaction.",
    },
    {
      name: "University Portal",
      stack: "SQL",
      description:
        "A lightweight database system modeling university records, supporting insertion, update, and retrieval operations through structured queries.",
    },
  ],
  certifications: ["One-Year Basic Computer Course"],
  quote: "Quick learner. Steady builder. Always compiling the next idea.",
};

/* ---------------------------------------------------------------
   COLOR SYSTEM — Tech palette, deliberately restrained
--------------------------------------------------------------- */
const THEME = `
  :root{
    --color-primary:#141b3d;
    --color-primary-deep:#0a0e24;
    --color-accent:#3ddcff;
    --color-accent-soft:#7c9eff;
    --color-bg:#f6f5f1;
    --color-surface:#ffffff;
    --color-text:#141b3d;
    --color-muted:#5b6280;
    --color-line: rgba(20,27,61,0.12);
  }
`;

/* ---------------------------------------------------------------
   Scroll reveal hook
--------------------------------------------------------------- */
function useReveal() {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          obs.unobserve(el);
        }
      },
      { threshold: 0.15 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return [ref, visible];
}

/* ---------------------------------------------------------------
   Intro sequence — terminal boot rather than generic particle burst
--------------------------------------------------------------- */
function Intro({ onDone }) {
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

/* ---------------------------------------------------------------
   Navbar
--------------------------------------------------------------- */
function Navbar() {
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 60);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  const links = ["About", "Skills", "Education", "Projects", "Contact"];
  return (
    <nav className={`navbar ${solid ? "solid" : ""}`}>
      <div className="nav-inner">
        <span className="logo">SG.</span>
        <div className="nav-links">
          {links.map((l) => (
            <a key={l} href={`#${l.toLowerCase()}`}>
              {l}
            </a>
          ))}
        </div>
        <button className="burger" onClick={() => setOpen((o) => !o)} aria-label="Menu">
          <span />
          <span />
          <span />
        </button>
      </div>
      {open && (
        <div className="mobile-menu">
          {links.map((l) => (
            <a key={l} href={`#${l.toLowerCase()}`} onClick={() => setOpen(false)}>
              {l}
            </a>
          ))}
        </div>
      )}
      <style>{`
        .navbar{ position:fixed; top:0; left:0; right:0; z-index:100;
          transition: background 0.4s ease, backdrop-filter 0.4s ease, box-shadow 0.4s ease; }
        .navbar.solid{ background: rgba(20,27,61,0.92); backdrop-filter: blur(10px);
          box-shadow: 0 2px 20px rgba(0,0,0,0.15); }
        .nav-inner{ max-width:1100px; margin:0 auto; padding:18px 24px;
          display:flex; align-items:center; justify-content:space-between; }
        .logo{ font-family:'Playfair Display',serif; color:#fff; font-size:1.3rem; letter-spacing:0.05em; }
        .nav-links{ display:flex; gap:28px; }
        .nav-links a{ color:#e8eaf6; text-decoration:none; font-family:'Inter',sans-serif;
          font-size:0.9rem; position:relative; padding-bottom:4px; }
        .nav-links a::after{ content:''; position:absolute; left:0; bottom:0; width:0; height:2px;
          background: var(--color-accent); transition: width 0.3s ease; }
        .nav-links a:hover::after{ width:100%; }
        .burger{ display:none; flex-direction:column; gap:5px; background:none; border:none; cursor:pointer; }
        .burger span{ width:24px; height:2px; background:#fff; }
        .mobile-menu{ display:none; }
        @media (max-width: 768px){
          .nav-links{ display:none; }
          .burger{ display:flex; }
          .mobile-menu{ display:flex; flex-direction:column; background: rgba(20,27,61,0.97);
            padding:16px 24px; gap:14px; animation: slideDown 0.3s ease; }
          .mobile-menu a{ color:#e8eaf6; text-decoration:none; font-family:'Inter',sans-serif; }
          @keyframes slideDown{ from{ opacity:0; transform: translateY(-10px);} to{opacity:1; transform:translateY(0);} }
        }
      `}</style>
    </nav>
  );
}

/* ---------------------------------------------------------------
   Hero — circuit-line canvas instead of generic bokeh
--------------------------------------------------------------- */
function Hero() {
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

/* ---------------------------------------------------------------
   About — with a compact timeline
--------------------------------------------------------------- */
function About() {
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

/* ---------------------------------------------------------------
   Skills — hex tiles + progress rings
--------------------------------------------------------------- */
function Ring({ pct, label, delay }) {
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

function Skills() {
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

/* ---------------------------------------------------------------
   Education — carousel
--------------------------------------------------------------- */
function Education() {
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

/* ---------------------------------------------------------------
   Projects — flip cards
--------------------------------------------------------------- */
function Projects() {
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

/* ---------------------------------------------------------------
   Certifications — badge grid
--------------------------------------------------------------- */
function Certifications() {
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

/* ---------------------------------------------------------------
   Contact — magnetic button
--------------------------------------------------------------- */
function Contact() {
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

/* ---------------------------------------------------------------
   Footer
--------------------------------------------------------------- */
function Footer() {
  return (
    <footer className="footer">
      <p>{DATA.name} — {DATA.titles[0]} — {new Date().getFullYear()}</p>
      <p className="quote">"{DATA.quote}"</p>
      <style>{`
        .footer{ background: var(--color-primary-deep); color: #8890b3; text-align:center; padding:32px 24px; font-family:'Inter',sans-serif; font-size:0.85rem; }
        .quote{ margin-top:8px; font-style:italic; color: var(--color-accent-soft); }
      `}</style>
    </footer>
  );
}

/* ---------------------------------------------------------------
   Progress bar + back-to-top
--------------------------------------------------------------- */
function ProgressBar() {
  const [w, setW] = useState(0);
  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement;
      const scrolled = (h.scrollTop) / (h.scrollHeight - h.clientHeight);
      setW(scrolled * 100);
    };
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <div style={{ position: "fixed", top: 0, left: 0, height: "3px", width: `${w}%`, background: "var(--color-accent)", zIndex: 300, transition: "width 0.1s linear" }} />
  );
}

function BackToTop() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 400);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  if (!show) return null;
  return (
    <button
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      style={{
        position: "fixed", bottom: 24, right: 24, zIndex: 300, width: 44, height: 44, borderRadius: "50%",
        background: "var(--color-primary)", color: "#fff", border: "none", cursor: "pointer", fontSize: "1.2rem",
        animation: "fadeIn 0.3s ease",
      }}
    >
      ↑
    </button>
  );
}

/* ---------------------------------------------------------------
   App root
--------------------------------------------------------------- */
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
