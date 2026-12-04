import { Moon, Sun } from "lucide-react";
import { useRef, useState, type CSSProperties } from "react";

/**
 * Syntra hero — drop-in landing section for IvoraWebApp.
 * Usage:  import SyntraHero from "./syntra-hero";  <SyntraHero />
 *
 * Styles live in this file (scoped under `.syntra`) so it works without Tailwind
 * config changes. The isometric stack is CSS 3D transforms, so there is no
 * animation library and no extra bundle weight.
 * Fonts: Inter is loaded via @import below; self-host it if your CSP blocks Google Fonts.
 */

type CssVars = CSSProperties & Record<`--${string}`, string | number>;

interface Integration {
  glyph: string;
  color: string;
}

interface LayerCard {
  id: string;
  number: string;
  side: "left" | "right";
  top: string; // vertical position inside the stage
  delay: string; // entrance stagger
  title: string;
  blurb: string;
  badge?: string;
  integrations: Integration[];
}

const LAYERS = [
  { number: "01" },
  { number: "02" },
  { number: "03", hot: true },
  { number: "04" },
  { number: "05", logo: true },
] as const;

const CARDS: LayerCard[] = [
  {
    id: "workflow", number: "04", side: "left", top: "20%", delay: ".35s",
    title: "Workflow Automation", blurb: "Triggers · Actions · Processes",
    integrations: [{ glyph: "✳", color: "#ff4a00" }, { glyph: "#", color: "#611f69" }, { glyph: "▲", color: "#2d7ff9" }],
  },
  {
    id: "context", number: "02", side: "left", top: "52%", delay: ".2s",
    title: "Business Context", blurb: "Knowledge · Memory · User Context",
    integrations: [{ glyph: "▤", color: "#f4b400" }, { glyph: "N", color: "#111111" }, { glyph: "▲", color: "#1fa463" }],
  },
  {
    id: "outcomes", number: "05", side: "right", top: "6%", delay: ".4s",
    title: "Business Outcomes", blurb: "Reports · Insights · Results",
    integrations: [{ glyph: "N", color: "#111111" }, { glyph: "▤", color: "#1fa463" }],
  },
  {
    id: "intelligence", number: "03", side: "right", top: "34%", delay: ".3s",
    title: "AI Intelligence", blurb: "Reasoning · Analysis · Decisions", badge: "MAIN LAYER",
    integrations: [{ glyph: "◎", color: "#111111" }, { glyph: "✦", color: "#4285f4" }, { glyph: "✺", color: "#d97757" }],
  },
  {
    id: "sources", number: "01", side: "right", top: "68%", delay: ".15s",
    title: "Connected Sources", blurb: "Apps · Documents · Business Data",
    integrations: [{ glyph: "#", color: "#611f69" }, { glyph: "●", color: "#111111" }, { glyph: "☁", color: "#00a1e0" }],
  },
];

const NAV_LINKS = ["Product", "Solutions", "Resources", "Pricing"];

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

/**
 * Hover opens the stack for mouse users; click/tap/Enter toggles it for touch and keyboard.
 * We track the pointer type so a mouse click after hover doesn't immediately close it again.
 */
function useStackToggle() {
  const [open, setOpen] = useState(false);
  const usingMouse = useRef(false);

  return {
    open,
    containerProps: {
      onPointerEnter: (e: React.PointerEvent) => {
        usingMouse.current = e.pointerType === "mouse";
        if (usingMouse.current) setOpen(true);
      },
      onPointerLeave: (e: React.PointerEvent) => {
        if (e.pointerType === "mouse") setOpen(false);
      },
    },
    onButtonClick: (e: React.MouseEvent) => {
      // detail === 0 means keyboard activation
      if (!usingMouse.current || e.detail === 0) setOpen((prev) => !prev);
    },
  };
}

export default function Hero({ darkMode, onToggleDarkMode }: { darkMode: boolean; onToggleDarkMode: () => void }) {
  const { open, containerProps, onButtonClick } = useStackToggle();

  return (
    <div className="syntra" data-theme={darkMode ? "dark" : "light"}>
      <style>{css}</style>

      <header>
        <nav aria-label="Main">
          <a className="logo" href="/" aria-label="Syntra home">
            <img src="/logo.png" alt="Ivora Logo" className="w-30 h-15" />
          </a>
          <ul className="links">
            {NAV_LINKS.map((label) => (
              <li key={label}><a href="#">{label}</a></li>
            ))}
          </ul>
          <div className="nav-right">
            <button type="button" className="theme-toggle" onClick={onToggleDarkMode} aria-pressed={darkMode}>
              {darkMode ? <Sun className="size-4" /> : <Moon className="size-4" />}
            </button>
            <a className="login" href="#">Log in</a>
            <a className="pill dark" href="#">Get Started <ArrowIcon /></a>
          </div>
        </nav>
      </header>

      <main className="hero">
        <section>
          <h1>Build, automate and scale your workflows with <span>AI.</span></h1>
          <p className="lead">
            Connect your tools, automate repetitive work, and give your team a single intelligent system for everything that matters.
          </p>
          <div className="cta">
            <a className="pill orange" href="#">Start Free <ArrowIcon /></a>
            <a className="pill ghost" href="#">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                <circle cx="12" cy="12" r="9" />
                <path d="m10 8.5 5 3.5-5 3.5z" fill="currentColor" />
              </svg>
              See how it works
            </a>
          </div>
          <ul className="stats">
            {STATS.map(({ value, label, path }) => (
              <li key={label}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" aria-hidden="true">
                  <path d={path} />
                </svg>
                <div><b>{value}</b><small>{label}</small></div>
              </li>
            ))}
          </ul>
        </section>

        <section
          className={`viz${open ? " open" : ""}`}
          aria-label="Interactive diagram of Syntra’s five-layer workflow stack"
          {...containerProps}
        >
          {/* Purely decorative; the cards below carry the real content */}
          <div className="scene" aria-hidden="true">
            <div className="orbits">
              <div className="ring a">
                <span className="dot" style={{ left: "8%", top: "30%" }} />
                <span className="dot" style={{ left: "92%", top: "60%" }} />
                <span className="dot" style={{ left: "50%", top: "99%" }} />
              </div>
              <div className="ring b">
                <span className="dot" style={{ left: "2%", top: "55%" }} />
                <span className="dot" style={{ left: "78%", top: "12%" }} />
              </div>
            </div>

            <div className="iso">
              <div className="floor" />
              <div className="shadow" />
              {LAYERS.map((layer, index) => (
                <div
                  key={layer.number}
                  className={`layer${"hot" in layer ? " hot" : ""}`}
                  style={{ "--i": index } as CssVars}
                >
                  {"logo" in layer ? (
                    <div className="mark"><div><i /><i /><i /><i /></div></div>
                  ) : (
                    <span className="num">{layer.number}</span>
                  )}
                </div>
              ))}
            </div>

            <p className="hint">
              <svg viewBox="0 0 24 24" fill="currentColor"><path d="M4 3l16 7-7 2.500L10.500 20z" /></svg>
              Hover to see how it works
            </p>
          </div>

          <button
            type="button"
            className="toggle"
            aria-expanded={open}
            aria-controls="syntra-layers"
            aria-label="Show how the five layers work"
            onClick={onButtonClick}
          />

          <ul className="cards" id="syntra-layers">
            {CARDS.map((card) => (
              <li
                key={card.id}
                className={`card ${card.side === "left" ? "l" : "r"}`}
                style={{ "--t": card.top, "--d": card.delay } as CssVars}
              >
                <div className="h">
                  <span className="n">{card.number}</span>
                  <h3>{card.title}</h3>
                  {card.badge ? (
                    <span className="tag">{card.badge}</span>
                  ) : (
                    <Icons items={card.integrations} />
                  )}
                </div>
                <p>{card.blurb}</p>
                {card.badge && <Icons items={card.integrations} className="below" />}
              </li>
            ))}
          </ul>
        </section>
      </main>
    </div>
  );
}

function Icons({ items, className = "" }: { items: Integration[]; className?: string }) {
  return (
    <span className={`ics ${className}`} aria-hidden="true">
      {items.map(({ glyph, color }, i) => (
        <i key={i} className="ic" style={{ "--c": color } as CssVars}>{glyph}</i>
      ))}
    </span>
  );
}

/*
 * Uses native CSS nesting under `.syntra` for scoping (Chrome 120+, Safari 17.2+, Firefox 117+).
 * If you must support older browsers, move this into a CSS file and run it through
 * postcss-nesting. Tailwind v4 already handles nesting in .css files.
 */
const css = `
@import url("https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&display=swap");

@keyframes syntra-spin { to { transform: rotate(360deg); } }

.syntra {
  --bg:#f7f6ff; --bg2:#ece9ff; --ink:#08072d; --mute:#716d8a; --line:#e2dff1; --card:#fff;
  --or:#5424f5; --or2:#3210d8;
  --l1:#fbfaff; --l2:#e9e5ff; --edge:#c9bfff; --shadow:rgba(38,20,110,.16); --lab:#aaa4c4;
  font-family: Inter, system-ui, -apple-system, "Segoe UI", sans-serif;
  background: var(--bg);
  background-image: radial-gradient(60em 40em at 75% 45%, var(--bg2), transparent 70%);
  color: var(--ink);
  min-height: 100vh;
  overflow-x: hidden;

  * { box-sizing: border-box; margin: 0; }
  a { color: inherit; text-decoration: none; }
  :focus-visible { outline: 2px solid var(--or); outline-offset: 3px; }
  &[data-theme="dark"] {
    --bg:#0c0b20; --bg2:#171337; --ink:#f7f5ff; --mute:#aaa5c8; --line:#2c2850; --card:#15132f;
    --l1:#29234e; --l2:#1b1739; --edge:#100d2a; --shadow:rgba(0,0,0,.5); --lab:#5e587f;
    background-image: linear-gradient(135deg, #0c0b20 0%, #0c0b20 54%, #171337 54%, #171337 100%);
  }

  /* nav */
  header { position: sticky; top: 0; z-index: 20; background: color-mix(in srgb, var(--bg) 80%, transparent); backdrop-filter: blur(10px); border-bottom: 1px solid var(--line); }
  nav { max-width: 1280px; margin: auto; height: 4.5rem; padding: 0 1.5rem; display: flex; align-items: center; gap: 2rem; }
  .logo { display: flex; align-items: center; gap: .5rem; font-weight: 600; font-size: 1.2rem; letter-spacing: -.02em; }
  .logo svg { width: 1.6rem; height: 1.6rem; }
  .links { display: flex; gap: 2rem; margin: 0 auto; font-size: .9rem; font-weight: 500; list-style: none; padding: 0; }
  .links a:hover { color: var(--or); }
  .nav-right { display: flex; align-items: center; gap: 1.4rem; font-size: .9rem; font-weight: 500; }
  .theme-toggle { border: 1px solid var(--line); color: var(--ink); background: color-mix(in srgb, var(--card) 88%, transparent); border-radius: 999px; padding: .65rem 1rem; font: inherit; cursor: pointer; }
  .pill { display: inline-flex; align-items: center; gap: .5rem; border-radius: 999px; font-weight: 600; font-size: .9rem; padding: .8rem 1.3rem; transition: transform .2s; }
  .pill:hover { transform: translateY(-1px); }
  .pill svg { width: 1rem; height: 1rem; }
  .dark { background: var(--ink); color: var(--bg); }
  .orange { background: var(--or); color: #fff; box-shadow: 0 .6rem 1.4rem -.5rem rgba(84,36,245,.42); }
  .ghost { background: var(--card); border: 1px solid var(--line); }

  /* hero copy */
  .hero { max-width: 1280px; margin: auto; padding: 3rem 1.5rem 2rem; display: grid; grid-template-columns: minmax(0,5fr) minmax(0,6fr); align-items: center; gap: 1rem; min-height: calc(100vh - 4.5rem); }
  h1 { font-size: clamp(2.6rem, 5.2vw, 4.4rem); line-height: 1.05; letter-spacing: -.035em; font-weight: 500; }
  h1 span { color: var(--or); }
  .lead { margin-top: 1.6rem; max-width: 27rem; color: var(--mute); font-size: 1.05rem; line-height: 1.6; }
  .cta { display: flex; flex-wrap: wrap; gap: .9rem; margin-top: 2rem; }
  .stats { display: flex; flex-wrap: wrap; gap: 1.5rem 2rem; margin-top: 3rem; list-style: none; padding: 0; }
  .stats li { display: flex; align-items: center; gap: .7rem; padding-right: 2rem; border-right: 1px solid var(--line); }
  .stats li:last-child { border: 0; }
  .stats svg { width: 1.5rem; height: 1.5rem; color: var(--mute); }
  .stats b { display: block; font-size: .85rem; font-weight: 600; }
  .stats small { color: var(--mute); font-size: .75rem; }

  /* visual: everything is sized in em so the stage scales with one font-size */
  .viz { position: relative; font-size: clamp(8px, .95vw, 14px); height: 36em; }
  .scene { position: absolute; inset: 0; pointer-events: none; }
  .toggle { position: absolute; inset: 0; width: 100%; background: none; border: 0; cursor: pointer; border-radius: 2em; }
  .orbits { position: absolute; left: 50%; top: 60%; width: 0; height: 0; transform: rotateX(66deg); transform-style: preserve-3d; transition: opacity .6s; }
  .ring { position: absolute; border: 1px solid rgba(84,36,245,.2); border-radius: 50%; animation: syntra-spin 60s linear infinite; }
  .ring.a { width: 36em; height: 36em; margin: -18em 0 0 -18em; }
  .ring.b { width: 26em; height: 26em; margin: -13em 0 0 -13em; animation-direction: reverse; animation-duration: 45s; }
  .dot { position: absolute; width: .55em; height: .55em; border-radius: 50%; background: radial-gradient(circle at 35% 30%, #c3b4ff, var(--or)); box-shadow: 0 0 .8em rgba(84,36,245,.55); }
  .open .orbits { opacity: .25; }

  .iso { position: absolute; left: 50%; top: 62%; width: 0; height: 0; transform-style: preserve-3d; --gap: .9em;
    transform: translateY(-5em) rotateX(58deg) rotateZ(45deg); transition: transform 1s cubic-bezier(.2,.8,.2,1); }
  .open .iso { transform: translateY(1.5em) rotateX(58deg) rotateZ(45deg); --gap: 6em; }
  .shadow { position: absolute; width: 17em; height: 17em; margin: -8.5em 0 0 -8.5em; border-radius: 3em; background: var(--shadow); filter: blur(2em); transform: translateZ(-1.6em); }
  .floor { position: absolute; width: 44em; height: 44em; margin: -22em 0 0 -22em; opacity: 0; transition: opacity .8s; transform: translateZ(-1.4em);
    background-image: linear-gradient(rgba(84,36,245,.16) 1px, transparent 1px), linear-gradient(90deg, rgba(84,36,245,.16) 1px, transparent 1px);
    background-size: 4em 4em; mask-image: radial-gradient(closest-side, #000 30%, transparent); }
  .open .floor { opacity: 1; }
  .layer { position: absolute; left: 50%; top: 50%; width: 15em; height: 15em; margin: -7.5em 0 0 -7.5em; border-radius: 2.4em; transform-style: preserve-3d;
    background: linear-gradient(145deg, var(--l1), var(--l2)); box-shadow: inset 0 0 0 .14em rgba(255,255,255,.55);
    transform: translateZ(calc(var(--i) * var(--gap))); transition: transform 1s cubic-bezier(.2,.8,.2,1); }
  .layer::before { content: ""; position: absolute; inset: 0; border-radius: inherit; background: var(--edge); transform: translateZ(-.8em); }
  .layer::after { content: ""; position: absolute; inset: 1.5em; border-radius: 1.6em; box-shadow: inset 0 .12em .5em rgba(0,0,0,.08), 0 .1em 0 rgba(255,255,255,.7); }
  .layer.hot::before { background: linear-gradient(90deg, #9c7cff, var(--or2)); box-shadow: 0 0 2.2em rgba(50,16,216,.45); transform: translateZ(-1em); }
  .layer.hot { box-shadow: inset 0 0 0 .14em rgba(255,255,255,.55), 0 0 0 .18em rgba(84,36,245,.3); }
  .num { position: absolute; right: 2.6em; bottom: 2.6em; z-index: 2; font-size: 1.1em; letter-spacing: .1em; color: var(--lab); transform: rotateZ(-45deg); font-weight: 500; }
  .hot .num { color: var(--or); }
  .mark { position: absolute; inset: 0; z-index: 2; display: grid; place-items: center; }
  .mark div { display: grid; grid-template-columns: repeat(2, 2.5em); gap: .35em; }
  .mark i { height: 2.5em; border-radius: .9em; background: linear-gradient(145deg, #9c7cff, var(--or2)); box-shadow: 0 .25em .6em rgba(255,106,0,.45); }

  /* cards */
  .cards { position: absolute; inset: 0; list-style: none; padding: 0; pointer-events: none; }
  .card { position: absolute; top: var(--t); width: 15em; background: var(--card); border-radius: 1em; padding: .9em 1em;
    box-shadow: 0 .8em 2em -.8em rgba(38,20,110,.18), 0 0 0 1px var(--line);
    opacity: 0; visibility: hidden; transform: translateX(var(--dx));
    transition: opacity .5s, transform .8s cubic-bezier(.2,.8,.2,1), visibility 0s .8s; }
  .card.l { left: 0; --dx: -1.5em; }
  .card.r { right: 0; --dx: 1.5em; }
  .open .card { opacity: 1; visibility: visible; transform: none; transition-delay: var(--d), var(--d), 0s; }
  .card::after { content: ""; position: absolute; top: 50%; width: 2.6em; height: 1px; background: linear-gradient(90deg, transparent, var(--or)); }
  .card.l::after { right: -3em; }
  .card.r::after { left: -3em; transform: scaleX(-1); }
  .card::before { content: ""; position: absolute; top: 50%; width: .4em; height: .4em; margin-top: -.2em; border-radius: 50%; background: var(--or); }
  .card.l::before { right: -3.2em; }
  .card.r::before { left: -3.2em; }
  .card .h { display: flex; align-items: center; gap: .5em; font-size: .95em; }
  .card .n { font-size: .7em; color: var(--mute); font-weight: 500; }
  .card h3 { font-size: .85em; font-weight: 600; letter-spacing: -.01em; margin-right: auto; }
  .card p { margin-top: .4em; color: var(--mute); font-size: .72em; line-height: 1.4; }
  .tag { font-size: .6em; font-weight: 600; letter-spacing: .08em; color: var(--or); }
  .ics { display: flex; gap: .3em; }
  .ics.below { margin-top: .6em; justify-content: flex-end; }
  .ic { display: inline-grid; place-items: center; width: 1.4em; height: 1.4em; border-radius: .4em; font-size: .7em; font-weight: 700; font-style: normal; color: #fff; background: var(--c); }
  .hint { position: absolute; left: 50%; bottom: .5em; transform: translateX(-10%); display: flex; align-items: center; gap: .5em; font-size: .8em; color: var(--mute); transition: opacity .4s; }
  .hint svg { width: 1em; height: 1em; color: var(--or); }
  .open .hint { opacity: 0; }

  @media (max-width: 900px) {
    .links, .login { display: none; }
    nav { justify-content: space-between; }
    .hero { grid-template-columns: 1fr; min-height: 0; padding-top: 2rem; }
    .viz { font-size: clamp(9px, 2.4vw, 14px); height: auto; }
    .scene { position: relative; height: 30em; }
    .toggle { height: 30em; }
    .cards { position: static; display: grid; gap: .7rem; margin-top: 1rem; font-size: 14px; }
    .card { position: static; width: auto; --dx: 0; }
    .card::before, .card::after { display: none; }
    .open .card { transition-delay: 0s; }
  }

  @media (prefers-reduced-motion: reduce) {
    .iso, .layer, .card { transition-duration: .01s !important; transition-delay: 0s !important; }
    .ring { animation: none; }
  }
}

`;
