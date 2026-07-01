import React from "react";
import { DATA } from "../data";

export default function Footer() {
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
