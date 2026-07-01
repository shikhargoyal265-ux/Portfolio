import React, { useState, useEffect } from "react";

export function ProgressBar() {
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

export function BackToTop() {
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
