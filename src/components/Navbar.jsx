import React, { useState, useEffect } from "react";

export default function Navbar() {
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
