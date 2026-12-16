import { Menu, Moon, Sun, X } from "lucide-react";
import { useEffect, useRef, useState, type CSSProperties } from "react";

type CssVars = CSSProperties & Record<`--${string}`, string | number>;

interface Integration { glyph: string; color: string; }
interface LayerCard {
  id: string; number: string; side: "left" | "right"; top: string; delay: string;
  title: string; blurb: string; badge?: string; integrations: Integration[];
}

const LAYERS = [
  { number: "01" }, { number: "02" }, { number: "03", hot: true }, { number: "04" }, { number: "05", logo: true },
] as const;

const CARDS: LayerCard[] = [
  { id: "workflow", number: "04", side: "left", top: "20%", delay: ".35s", title: "Workflow Automation", blurb: "Triggers · Actions · Processes", integrations: [{ glyph: "✳", color: "#ff4a00" }, { glyph: "#", color: "#611f69" }, { glyph: "▲", color: "#2d7ff9" }] },
  { id: "context", number: "02", side: "left", top: "52%", delay: ".2s", title: "Business Context", blurb: "Knowledge · Memory · User Context", integrations: [{ glyph: "▤", color: "#f4b400" }, { glyph: "N", color: "#111111" }, { glyph: "▲", color: "#1fa463" }] },
  { id: "outcomes", number: "05", side: "right", top: "6%", delay: ".4s", title: "Business Outcomes", blurb: "Reports · Insights · Results", integrations: [{ glyph: "N", color: "#111111" }, { glyph: "▤", color: "#1fa463" }] },
  { id: "intelligence", number: "03", side: "right", top: "34%", delay: ".3s", title: "AI Intelligence", blurb: "Reasoning · Analysis · Decisions", badge: "MAIN LAYER", integrations: [{ glyph: "◎", color: "#111111" }, { glyph: "✦", color: "#4285f4" }, { glyph: "✺", color: "#d97757" }] },
  { id: "sources", number: "01", side: "right", top: "68%", delay: ".15s", title: "Connected Sources", blurb: "Apps · Documents · Business Data", integrations: [{ glyph: "#", color: "#611f69" }, { glyph: "●", color: "#111111" }, { glyph: "☁", color: "#00a1e0" }] },
];

const NAV_LINKS = [
  { label: "Product", href: "/product" },
  { label: "Solutions", href: "/solutions" },
  { label: "Resources", href: "/resources" },
  { label: "Pricing", href: "/#pricing" },
];
const STATS = [
  { value: "10K+", label: "Active teams", path: "M9 11.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7ZM2.5 20c.5-4 3-6 6.5-6s6 2 6.5 6M16 4.5a3.5 3.5 0 0 1 0 7M18 14c2 .7 3.200 2.500 3.500 6" },
  { value: "4.9/5", label: "Customer rating", path: "m12 3 2.700 5.600 6.100.8-4.500 4.300 1.100 6.100L12 16.800 6.600 19.800l1.100-6.100L3.200 9.400l6.100-.8Z" },
  { value: "99.9%", label: "Uptime", path: "M12 3 4.500 6v5.500c0 4.500 3 8 7.500 9.500 4.500-1.500 7.500-5 7.500-9.500V6ZM9 12l2.200 2.200L15.500 10" },
];

function ArrowIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 12h14m-6-6 6 6-6 6" />
    </svg>
  );
}

function useStackToggle() {
  const [open, setOpen] = useState(false);
  const usingMouse = useRef(false);
  return {
    open,
    containerProps: {
      onPointerEnter: (e: React.PointerEvent) => { usingMouse.current = e.pointerType === "mouse"; if (usingMouse.current) setOpen(true); },
      onPointerLeave: (e: React.PointerEvent) => { if (e.pointerType === "mouse") setOpen(false); },
    },
    onButtonClick: (e: React.MouseEvent) => { if (!usingMouse.current || e.detail === 0) setOpen((prev) => !prev); },
  };
}

export default function Hero({ darkMode, onToggleDarkMode }: { darkMode: boolean; onToggleDarkMode: () => void }) {
  const { open, containerProps, onButtonClick } = useStackToggle();
  return (
    <div className="syntra" data-theme={darkMode ? "dark" : "light"}>
      <LandingNav darkMode={darkMode} onToggleDarkMode={onToggleDarkMode} />
      <main className="hero">
        <section>
          <h1>Build, automate and scale your workflows with <span>AI.</span></h1>
          <p className="lead">Connect your tools, automate repetitive work, and give your team a single intelligent system for everything that matters.</p>
          <div className="cta">
            <a className="pill orange" href="/signup">Start Free <ArrowIcon /></a>
            <a className="pill ghost" href="#features">See how it works</a>
          </div>
          <ul className="stats">
            {STATS.map(({ value, label, path }) => (
              <li key={label}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" aria-hidden="true"><path d={path} /></svg>
                <div><b>{value}</b><small>{label}</small></div>
              </li>
            ))}
          </ul>
        </section>
        <section className={`viz${open ? " open" : ""}`} aria-label="Interactive diagram" {...containerProps}>
          <div className="scene" aria-hidden="true">
            <div className="iso">
              <div className="floor" />
              <div className="shadow" />
              {LAYERS.map((layer, index) => (
                <div key={layer.number} className={`layer${"hot" in layer ? " hot" : ""}`} style={{ "--i": index } as CssVars}>
                  {"logo" in layer ? <div className="mark"><div><i /><i /><i /><i /></div></div> : <span className="num">{layer.number}</span>}
                </div>
              ))}
            </div>
            <p className="hint">Hover to see how it works</p>
          </div>
          <button type="button" className="toggle" aria-expanded={open} onClick={onButtonClick} aria-label="Toggle layers" />
          <ul className="cards" id="syntra-layers">
            {CARDS.map((card) => (
              <li key={card.id} className={`card ${card.side === "left" ? "l" : "r"}`} style={{ "--t": card.top, "--d": card.delay } as CssVars}>
                <div className="h"><span className="n">{card.number}</span><h3>{card.title}</h3>{card.badge && <span className="tag">{card.badge}</span>}</div>
                <p>{card.blurb}</p>
              </li>
            ))}
          </ul>
        </section>
      </main>
    </div>
  );
}

export function LandingNav({ darkMode, onToggleDarkMode }: { darkMode: boolean; onToggleDarkMode: () => void }) {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onResize = () => { if (window.innerWidth > 900) setMenuOpen(false); };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  return (
    <div className="syntra landing-nav" data-theme={darkMode ? "dark" : "light"}>
      <style>{css}</style>
      <header>
        <nav aria-label="Main">
          <a className="logo" href="/" aria-label="IVORA home">
            <img src="/logo.png" alt="IVORA" className="logo-img" />
          </a>
          <ul className="links">
            {NAV_LINKS.map(({ label, href }) => (
              <li key={label}><a aria-current={window.location.pathname === href ? "page" : undefined} href={href}>{label}</a></li>
            ))}
          </ul>
          <div className="nav-right">
            <button type="button" className="theme-toggle" onClick={onToggleDarkMode} aria-pressed={darkMode} aria-label={darkMode ? "Switch to light mode" : "Switch to dark mode"}>
              {darkMode ? <Sun className="size-4" /> : <Moon className="size-4" />}
            </button>
            <a className="login" href="/login">Log in</a>
            <a className="pill dark cta-desktop" href="/signup">Get Started <ArrowIcon /></a>
            <button type="button" className="menu-toggle" aria-expanded={menuOpen} aria-controls="mobile-nav" aria-label={menuOpen ? "Close menu" : "Open menu"} onClick={() => setMenuOpen((v) => !v)}>
              {menuOpen ? <X className="size-5" /> : <Menu className="size-5" />}
            </button>
          </div>
        </nav>
        <div id="mobile-nav" className={`mobile-panel${menuOpen ? " open" : ""}`} hidden={!menuOpen}>
          <ul className="mobile-links">
            {NAV_LINKS.map(({ label, href }) => (
              <li key={label}><a aria-current={window.location.pathname === href ? "page" : undefined} href={href} onClick={() => setMenuOpen(false)}>{label}</a></li>
            ))}
          </ul>
          <div className="mobile-actions">
            <a className="login" href="/login" onClick={() => setMenuOpen(false)}>Log in</a>
            <a className="pill dark" href="/signup" onClick={() => setMenuOpen(false)}>Get Started <ArrowIcon /></a>
          </div>
        </div>
      </header>
    </div>
  )
}

const css = `
.syntra, .public-surface {
  --bg:#f7f6ff; --bg2:#ece9ff; --ink:#08072d; --mute:#716d8a; --line:#e2dff1; --card:#fff; --or:#5424f5; --or2:#3210d8;
  --l1:#fbfaff; --l2:#e9e5ff; --edge:#c9bfff; --shadow:rgba(38,20,110,.16); --lab:#aaa4c4;
  font-family: Inter, system-ui, sans-serif; background: linear-gradient(135deg, var(--bg) 0%, var(--bg) 54%, var(--bg2) 54%, var(--bg2) 100%); color: var(--ink); min-height: 100vh; overflow-x: hidden;
}
.syntra.landing-nav { min-height: 0; }
.syntra a[aria-current="page"] { color: var(--or); text-decoration: underline; text-underline-offset: .3em; }
.syntra[data-theme="dark"] a[aria-current="page"] { color: #b9a8ff; }
.syntra * { box-sizing: border-box; margin: 0; }
.syntra a { color: inherit; text-decoration: none; }
.syntra[data-theme="dark"], .public-surface[data-theme="dark"] {
  --bg:#0c0b20; --bg2:#171337; --ink:#f7f5ff; --mute:#aaa5c8; --line:#2c2850; --card:#15132f;
  --l1:#29234e; --l2:#1b1739; --edge:#100d2a; --shadow:rgba(0,0,0,.5); --lab:#5e587f;
}
.syntra header { position: fixed; inset: 0 0 auto; width: 100%; z-index: 100; background: color-mix(in srgb, var(--bg) 88%, transparent); backdrop-filter: blur(14px); border-bottom: 1px solid var(--line); }
.syntra nav { max-width: 1280px; margin: auto; height: 4.5rem; padding: 0 1.5rem; display: flex; align-items: center; gap: 2rem; }
.syntra .logo-img { display: block; height: 2.25rem; width: auto; max-width: 7.5rem; object-fit: contain; }
.syntra .links { display: flex; gap: 2rem; margin: 0 auto; font-size: .9rem; font-weight: 500; list-style: none; padding: 0; }
.syntra .nav-right { display: flex; align-items: center; gap: .75rem; font-size: .9rem; font-weight: 500; }

/* Shared control control styles */
.syntra .theme-toggle,
.syntra .menu-toggle,
.syntra .pill,
.syntra .login {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: .45rem;
  min-height: 2.75rem;
  line-height: 1.2;
  font-weight: 600;
  text-align: center;
  white-space: nowrap;
  max-width: 100%;
  border-radius: 999px;
  cursor: pointer;
  transition: background .15s ease, color .15s ease, border-color .15s ease, transform .1s ease;
}
.syntra .theme-toggle:active,
.syntra .menu-toggle:active,
.syntra .pill:active { transform: translateY(1px); }

.syntra .theme-toggle,
.syntra .menu-toggle {
  border: 1px solid var(--line);
  color: var(--ink);
  background: color-mix(in srgb, var(--card) 88%, transparent);
  flex-shrink: 0;
}
.syntra .theme-toggle {
  width: 2.75rem;
  height: 2.75rem;
  padding: 0;
}
.syntra .menu-toggle {
  display: none;
  width: 2.75rem;
  height: 2.75rem;
  padding: 0;
}
.syntra .login {
  padding: 0 .9rem;
  min-height: 2.75rem;
  font-weight: 500;
  border-radius: .75rem;
}
.syntra .login:hover { background: color-mix(in srgb, var(--line) 55%, transparent); }

/* Primary CTAs */
.syntra .pill {
  font-size: clamp(.85rem, 2.4vw, .95rem);
  padding: .7rem 1.2rem;
  border: 1px solid transparent;
}
.syntra .pill svg {
  width: 1em;
  height: 1em;
  flex-shrink: 0;
}
.syntra .dark { background: var(--ink); color: var(--bg); }
.syntra .orange { background: var(--or); color: #fff; }
.syntra .ghost { background: var(--card); border-color: var(--line); color: var(--ink); }
.syntra .dark:hover { filter: brightness(1.08); }
.syntra .orange:hover { filter: brightness(1.06); }
.syntra .ghost:hover { background: color-mix(in srgb, var(--card) 80%, var(--line)); }

.syntra .mobile-panel { display: none; border-top: 1px solid var(--line); padding: 1rem 1.25rem 1.5rem; }
.syntra .mobile-panel.open { display: block; }
.syntra .mobile-links { list-style: none; padding: 0; margin: 0 0 1rem; display: grid; gap: .25rem; }
.syntra .mobile-links a {
  display: flex; align-items: center; min-height: 2.75rem; padding: 0 .75rem;
  border-radius: .75rem; font-weight: 500;
}
.syntra .mobile-links a:hover { background: color-mix(in srgb, var(--line) 50%, transparent); }
.syntra .mobile-actions {
  display: flex; flex-wrap: wrap; gap: .75rem; align-items: stretch;
  padding-top: .75rem; border-top: 1px solid var(--line);
}
.syntra .mobile-actions .login,
.syntra .mobile-actions .pill {
  flex: 1 1 auto;
  min-width: min(100%, 9rem);
  justify-content: center;
}

.syntra .hero { max-width: 1280px; margin: auto; padding: 7.5rem 1.5rem 2rem; display: grid; grid-template-columns: minmax(0,5fr) minmax(0,6fr); align-items: center; gap: 1rem; min-height: 100vh; }
.syntra h1 { font-size: clamp(2rem, 5.2vw, 4rem); line-height: 1.05; letter-spacing: -.035em; font-weight: 500; }
.syntra h1 span { color: var(--or); }
.syntra .lead { margin-top: 1.6rem; max-width: 27rem; color: var(--mute); font-size: 1.05rem; line-height: 1.6; }
.syntra .cta { display: flex; flex-wrap: wrap; gap: .75rem; margin-top: 2rem; align-items: stretch; }
.syntra .cta .pill { flex: 0 1 auto; }
.syntra .stats { display: flex; flex-wrap: wrap; gap: 1.5rem 2rem; margin-top: 3rem; list-style: none; padding: 0; }
.syntra .stats li { display: flex; align-items: center; gap: .7rem; }
.syntra .stats svg { width: 1.5rem; height: 1.5rem; color: var(--mute); }
.syntra .stats b { display: block; font-size: .85rem; font-weight: 600; }
.syntra .stats small { color: var(--mute); font-size: .75rem; }
.syntra .viz { position: relative; font-size: clamp(8px, .95vw, 14px); height: 36em; }
.syntra .scene { position: absolute; inset: 0; pointer-events: none; }
.syntra .toggle { position: absolute; inset: 0; width: 100%; background: none; border: 0; cursor: pointer; }
.syntra .iso { position: absolute; left: 50%; top: 62%; width: 0; height: 0; transform-style: preserve-3d; --gap: .9em; transform: translateY(-5em) rotateX(58deg) rotateZ(45deg); transition: transform 1s cubic-bezier(.2,.8,.2,1); }
.syntra .open .iso { transform: translateY(1.5em) rotateX(58deg) rotateZ(45deg); --gap: 6em; }
.syntra .shadow { position: absolute; width: 17em; height: 17em; margin: -8.5em 0 0 -8.5em; border-radius: 3em; background: var(--shadow); filter: blur(2em); transform: translateZ(-1.6em); }
.syntra .floor { position: absolute; width: 44em; height: 44em; margin: -22em 0 0 -22em; opacity: 0; transition: opacity .8s; transform: translateZ(-1.4em); background-image: linear-gradient(rgba(84,36,245,.16) 1px, transparent 1px), linear-gradient(90deg, rgba(84,36,245,.16) 1px, transparent 1px); background-size: 4em 4em; mask-image: radial-gradient(closest-side, #000 30%, transparent); }
.syntra .open .floor { opacity: 1; }
.syntra .layer { position: absolute; left: 50%; top: 50%; width: 15em; height: 15em; margin: -7.5em 0 0 -7.5em; border-radius: 2.4em; transform-style: preserve-3d; background: linear-gradient(145deg, var(--l1), var(--l2)); transform: translateZ(calc(var(--i) * var(--gap))); transition: transform 1s cubic-bezier(.2,.8,.2,1); }
.syntra .layer::before { content: ""; position: absolute; inset: 0; border-radius: inherit; background: var(--edge); transform: translateZ(-.8em); }
.syntra .layer.hot::before { background: linear-gradient(90deg, #9c7cff, var(--or2)); }
.syntra .num { position: absolute; right: 2.6em; bottom: 2.6em; z-index: 2; font-size: 1.1em; color: var(--lab); transform: rotateZ(-45deg); }
.syntra .mark { position: absolute; inset: 0; z-index: 2; display: grid; place-items: center; }
.syntra .mark div { display: grid; grid-template-columns: repeat(2, 2.5em); gap: .35em; }
.syntra .mark i { height: 2.5em; border-radius: .9em; background: linear-gradient(145deg, #9c7cff, var(--or2)); }
.syntra .cards { position: absolute; inset: 0; list-style: none; padding: 0; pointer-events: none; }
.syntra .card { position: absolute; top: var(--t); width: 15em; background: var(--card); border-radius: 1em; padding: .9em 1em; box-shadow: 0 .8em 2em -.8em rgba(38,20,110,.18), 0 0 0 1px var(--line); opacity: 0; visibility: hidden; transform: translateX(var(--dx)); transition: opacity .5s, transform .8s, visibility 0s .8s; }
.syntra .card.l { left: 0; --dx: -1.5em; }
.syntra .card.r { right: 0; --dx: 1.5em; }
.syntra .open .card { opacity: 1; visibility: visible; transform: none; transition-delay: var(--d), var(--d), 0s; }
.syntra .card .h { display: flex; align-items: center; gap: .5em; font-size: .95em; }
.syntra .card .n { font-size: .7em; color: var(--mute); }
.syntra .card h3 { font-size: .85em; font-weight: 600; margin-right: auto; }
.syntra .card p { margin-top: .4em; color: var(--mute); font-size: .72em; }
.syntra .tag { font-size: .6em; font-weight: 600; color: var(--or); }
.syntra .hint { position: absolute; left: 50%; bottom: .5em; transform: translateX(-50%); font-size: .8em; color: var(--mute); }

@media (max-width: 900px) {
  .syntra .links, .syntra .login, .syntra .cta-desktop { display: none; }
  .syntra .menu-toggle { display: inline-flex; }
  .syntra nav { justify-content: space-between; height: 3.75rem; padding: 0 1rem; gap: .75rem; }
  .syntra .nav-right { gap: .5rem; }
  .syntra .theme-toggle, .syntra .menu-toggle { width: 2.5rem; height: 2.5rem; min-height: 2.5rem; }
  .syntra .hero { grid-template-columns: 1fr; min-height: 0; padding: 5.5rem 1.15rem 2rem; gap: 1.75rem; }
  .syntra h1 { font-size: clamp(2rem, 8vw, 2.75rem); }
  .syntra .viz { font-size: clamp(9px, 2.6vw, 13px); height: auto; }
  .syntra .scene { position: relative; height: 28em; }
  .syntra .toggle { height: 28em; }
  .syntra .cards { position: static; display: grid; gap: .65rem; margin-top: 1rem; font-size: 14px; }
  .syntra .card { position: static; width: auto; --dx: 0; opacity: 1; visibility: visible; transform: none; }
}

@media (max-width: 560px) {
  .syntra .cta {
    flex-direction: column;
    align-items: stretch;
    gap: .65rem;
  }
  .syntra .cta .pill {
    width: 100%;
    justify-content: center;
    min-height: 3rem;
    padding: .85rem 1rem;
    font-size: .95rem;
  }
  .syntra .mobile-actions {
    flex-direction: column;
  }
  .syntra .mobile-actions .login,
  .syntra .mobile-actions .pill {
    width: 100%;
    min-width: 0;
    min-height: 3rem;
  }
  .syntra .stats { flex-direction: column; gap: .85rem; }
  .syntra .scene { height: 24em; }
  .syntra .toggle { height: 24em; }
}

@media (max-width: 380px) {
  .syntra .pill { font-size: .85rem; padding: .75rem .9rem; }
  .syntra .nav-right { gap: .35rem; }
}
`;
