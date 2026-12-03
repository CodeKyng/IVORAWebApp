import { BLOCK_CSS } from './syntra-hero-css'

/** Hero matching the reference video layout (IVORA brand).
 *  For the full interactive explode-on-hover core, replace this file with
 *  syntra-hero-monolith.tsx from artifacts/ivora-hero-full.zip
 */
export default function CoreHero() {
  return (
    <>
      <style>{BLOCK_CSS}</style>
      <div className="n3-root n3-bg font-(family-name:--font-n3-sans) text-(color:--color-n3-ink) w-full antialiased">
        <header className="n3-drop sticky top-0 z-50">
          <div className="n3-nav-bar n3-nav-bar-scrolled">
            <nav className="n3-frame mx-auto flex h-18 max-w-360 items-center justify-between lg:h-24" aria-label="Primary">
              <a href="#top" className="text-(color:--color-n3-ink) flex items-center gap-2.5" aria-label="IVORA home">
                <span className="grid size-9 place-items-center rounded-lg bg-(color:--color-n3-accent) text-white text-sm font-bold">IV</span>
                <span className="text-[26px] font-medium tracking-[-0.04em]">IVORA</span>
              </a>
              <ul className="hidden items-center gap-10 lg:flex">
                {["Product", "Solutions", "Resources", "Pricing"].map((label) => (
                  <li key={label}>
                    <a href={`#${label.toLowerCase()}`} className="text-(color:--color-n3-ink) hover:text-(color:--color-n3-accent) text-[16px] transition-colors">
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
              <div className="flex items-center gap-3">
                <a href="#log-in" className="hidden text-[16px] sm:block">Log in</a>
                <a href="#get-started" className="inline-flex h-11 items-center rounded-full bg-(color:--color-n3-ink) px-5 text-[15px] font-medium text-white sm:h-13 sm:px-6">
                  Get Started →
                </a>
              </div>
            </nav>
          </div>
        </header>

        <section id="top" className="n3-hero relative isolate overflow-x-clip" aria-labelledby="n3-title">
          <div className="n3-frame mx-auto grid max-w-360 items-center gap-6 pt-6 pb-12 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-12 lg:py-10">
            <div className="flex flex-col justify-center">
              <p className="n3-rise text-(color:--color-n3-grey) flex items-center gap-3 text-[12px] font-medium tracking-[0.22em] uppercase" style={{ animationDelay: "0.1s" }}>
                <span className="n3-dot bg-(color:--color-n3-accent) size-2 rounded-full" aria-hidden />
                The intelligent workflow platform
              </p>
              <h1 id="n3-title" className="n3-rise n3-h1 text-(color:--color-n3-ink) mt-7 font-normal" style={{ animationDelay: "0.18s" }}>
                <span className="block">Build, automate</span>
                <span className="block">and scale your</span>
                <span className="block">workflows with <span className="text-(color:--color-n3-accent)">AI.</span></span>
              </h1>
              <p className="n3-rise text-(color:--color-n3-grey) mt-7 max-w-[30rem] text-[17px] leading-[1.6] lg:text-[19px]" style={{ animationDelay: "0.3s" }}>
                Connect your tools, automate repetitive work, and give your team a single intelligent system for everything that matters.
              </p>
              <div className="n3-rise mt-9 flex flex-wrap items-center gap-3" style={{ animationDelay: "0.4s" }}>
                <a href="#start" className="inline-flex h-13 items-center rounded-full bg-(color:--color-n3-accent) px-7 text-[16px] font-medium text-white sm:h-14">
                  Start Free →
                </a>
                <a href="#how-it-works" className="inline-flex h-13 items-center rounded-full border border-(color:--color-n3-line) bg-white/50 px-6 text-[16px] sm:h-14">
                  ▶ See how it works
                </a>
              </div>
              <dl className="n3-rise mt-12 grid grid-cols-3 sm:flex sm:items-stretch lg:mt-20" style={{ animationDelay: "0.58s" }}>
                {[
                  { value: "10K+", label: "Active teams" },
                  { value: "4.9/5", label: "Customer rating" },
                  { value: "99.9%", label: "Uptime" },
                ].map((m, i) => (
                  <div key={m.label} className={`flex flex-col gap-1 pr-3 sm:pr-8 ${i > 0 ? "border-l border-(color:--color-n3-line) pl-4 sm:pl-8" : ""}`}>
                    <dd className="text-[14px] font-medium leading-5">{m.value}</dd>
                    <dt className="text-(color:--color-n3-grey) text-[13px] leading-5">{m.label}</dt>
                  </div>
                ))}
              </dl>
            </div>

            <div className="n3-enter relative flex aspect-square w-full max-w-[520px] items-center justify-center justify-self-center lg:max-w-none">
              <div className="n3-halo absolute inset-[8%]" aria-hidden />
              <div className="relative z-10 flex flex-col items-center gap-3">
                {[0, 1, 2].map((i) => (
                  <div
                    key={i}
                    className="n3-float flex size-[min(42vw,180px)] items-center justify-center rounded-[1.4rem] border border-(color:--color-n3-line) bg-white shadow-[0_18px_40px_-18px_rgba(90,78,62,0.35)]"
                    style={{
                      ["--n3-float" as string]: 6 + i * 2,
                      ["--n3-float-seconds" as string]: `${5.5 + i * 0.8}s`,
                      marginTop: i === 0 ? 0 : -28,
                      zIndex: 3 - i,
                      transform: `scale(${1 - i * 0.06})`,
                    }}
                  >
                    <div className="grid size-14 place-items-center rounded-xl bg-(color:--color-n3-accent)/10">
                      <div className="grid grid-cols-2 gap-1">
                        {[0, 1, 2, 3].map((k) => (
                          <span key={k} className="size-2.5 rounded-sm bg-(color:--color-n3-accent)" />
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
                <p className="text-(color:--color-n3-grey) mt-4 text-[12.5px]">Hover to see how it works</p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  )
}
