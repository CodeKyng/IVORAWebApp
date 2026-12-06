import { Moon, Sun } from "lucide-react";
import { useRef, useState, type CSSProperties } from "react";

/** Restored temporary - responsive version pending */
export default function Hero({ darkMode, onToggleDarkMode }: { darkMode: boolean; onToggleDarkMode: () => void }) {
  return (
    <div className="syntra" data-theme={darkMode ? "dark" : "light"} style={{ minHeight: "100vh", padding: "2rem", background: darkMode ? "#0c0b20" : "#f7f6ff", color: darkMode ? "#f7f5ff" : "#08072d" }}>
      <header style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "2rem" }}>
        <strong>IVORA</strong>
        <button type="button" onClick={onToggleDarkMode} aria-pressed={darkMode}>
          {darkMode ? <Sun className="size-4" /> : <Moon className="size-4" />}
        </button>
      </header>
      <main>
        <h1 style={{ fontSize: "clamp(2rem, 6vw, 3.5rem)", lineHeight: 1.1 }}>Build, automate and scale your workflows with AI.</h1>
        <p style={{ marginTop: "1rem", maxWidth: "28rem", opacity: 0.75 }}>Connect your tools, automate repetitive work, and give your team a single intelligent system.</p>
        <div style={{ marginTop: "1.5rem", display: "flex", flexWrap: "wrap", gap: "0.75rem" }}>
          <a href="#" style={{ padding: "0.75rem 1.25rem", borderRadius: 999, background: "#5424f5", color: "#fff", textDecoration: "none", fontWeight: 600 }}>Start Free</a>
          <a href="#" style={{ padding: "0.75rem 1.25rem", borderRadius: 999, border: "1px solid currentColor", textDecoration: "none", fontWeight: 600 }}>See how it works</a>
        </div>
      </main>
    </div>
  );
}
