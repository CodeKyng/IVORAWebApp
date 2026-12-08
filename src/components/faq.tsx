import { useId, useState } from "react"
import { ChevronDown } from "lucide-react"
import { motion, useReducedMotion } from "motion/react"
import { cn } from "@/lib/utils"

interface FAQItem {
  id: number
  question: string
  answer: string
  icon?: string
  iconPosition?: "left" | "right"
}

interface FaqAccordionProps {
  data: FAQItem[]
  className?: string
  timestamp?: string
  questionClassName?: string
  answerClassName?: string
  darkMode?: boolean
}

export function FaqAccordion({
  data,
  className,
  timestamp,
  questionClassName,
  answerClassName,
  darkMode = false,
}: FaqAccordionProps) {
  const [openItem, setOpenItem] = useState("")
  const id = useId()

  return (
    <section
      id="faq"
      className={cn("ivora-faq", className)}
      data-theme={darkMode ? "dark" : "light"}
      aria-label="Frequently asked questions"
    >
      <style>{FAQ_CSS}</style>
      <div className="ivora-faq-inner">
        <div className="ivora-faq-grid">
          <div className="ivora-faq-intro">
            {timestamp && <p className="ivora-faq-time">{timestamp}</p>}
            <h2 className="ivora-faq-title">FAQs</h2>
            <p className="ivora-faq-description">
              Clear answers about getting started, workflows, and your IVORA account.
            </p>
            <p className="ivora-faq-support ivora-faq-support-desktop">
              Can&apos;t find what you&apos;re looking for? Contact our{" "}
              <a href="mailto:hello@ivora.com?subject=IVORA%20Support">support team</a>.
            </p>
          </div>

          <div className="ivora-faq-list">
            {data.map((item) => {
              const isOpen = openItem === String(item.id)
              const answerId = `${id}-answer-${item.id}`
              return (
                <article key={item.id} className="ivora-faq-item">
                  <h3 className="ivora-faq-question-heading">
                    <button
                      type="button"
                      className={cn("ivora-faq-question", questionClassName)}
                      aria-expanded={isOpen}
                      aria-controls={answerId}
                      onClick={() => setOpenItem((current) => current === String(item.id) ? "" : String(item.id))}
                    >
                      <span>{item.question}</span>
                      <ChevronDown className={cn("ivora-faq-chevron", isOpen && "is-open")} aria-hidden="true" />
                    </button>
                  </h3>
                  <div
                    id={answerId}
                    className={cn("ivora-faq-answer-wrap", isOpen && "is-open")}
                    aria-hidden={!isOpen}
                  >
                    <div className="ivora-faq-answer-clip">
                      <BlurredStagger text={item.answer} open={isOpen} className={answerClassName} />
                    </div>
                  </div>
                </article>
              )
            })}
          </div>

          <p className="ivora-faq-support ivora-faq-support-mobile">
            Can&apos;t find what you&apos;re looking for? Contact our{" "}
            <a href="mailto:hello@ivora.com?subject=IVORA%20Support">support team</a>.
          </p>
        </div>
      </div>
    </section>
  )
}

function BlurredStagger({ text, open, className }: { text: string; open: boolean; className?: string }) {
  const reduceMotion = useReducedMotion()
  const container = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { staggerChildren: 0.012 } },
  }
  const letter = {
    hidden: { opacity: 0, filter: "blur(8px)" },
    show: { opacity: 1, filter: "blur(0px)" },
  }

  return (
    <motion.p
      className={cn("ivora-faq-answer", className)}
      variants={container}
      initial={false}
      animate={open ? "show" : "hidden"}
      aria-label={text}
    >
      {Array.from(text).map((char, index) => (
        <motion.span
          key={`${index}-${char}`}
          variants={letter}
          transition={{ duration: reduceMotion ? 0 : 0.28 }}
          className="ivora-faq-letter"
          aria-hidden="true"
        >
          {char === " " ? "\u00a0" : char}
        </motion.span>
      ))}
    </motion.p>
  )
}

const FAQ_CSS = `
.ivora-faq{--faq-ink:#111039;--faq-accent:#5424f5;--faq-muted:#716d8a;--faq-line:#d8d4e8;box-sizing:border-box;width:100%;padding:clamp(28px,5vw,64px) clamp(18px,4vw,32px);background:linear-gradient(135deg,#f7f6ff 0%,#f7f6ff 54%,#ece9ff 54%,#ece9ff 100%);color:var(--faq-ink);font-family:Inter,ui-sans-serif,system-ui,sans-serif}
.ivora-faq[data-theme="dark"]{--faq-ink:#f7f5ff;--faq-accent:#a28aff;--faq-muted:#aaa5c8;--faq-line:#302b55;background:linear-gradient(135deg,#0c0b20 0%,#0c0b20 54%,#171337 54%,#171337 100%)}
.ivora-faq-inner{width:100%;max-width:1120px;margin:0 auto}
.ivora-faq-grid{display:grid;grid-template-columns:minmax(0,1fr);gap:24px 40px;align-items:start}
.ivora-faq-intro{min-width:0}
.ivora-faq-time{margin:0 0 12px;color:var(--faq-muted);font-size:12px;font-weight:500;letter-spacing:.04em}
.ivora-faq-title{margin:0;color:var(--faq-ink);font-size:clamp(36px,5vw,52px);font-weight:600;letter-spacing:-.055em;line-height:1.05}
.ivora-faq-description{max-width:25rem;margin:14px 0 0;color:var(--faq-muted);font-size:clamp(16px,2vw,19px);line-height:1.6;text-wrap:balance}
.ivora-faq-list{min-width:0;border-top:1px solid var(--faq-line)}
.ivora-faq-item{border-bottom:1px solid var(--faq-line)}
.ivora-faq-question-heading{margin:0}
.ivora-faq-question{display:flex;width:100%;min-height:60px;align-items:center;justify-content:space-between;gap:18px;border:0;background:transparent;padding:17px 0;color:var(--faq-ink);font:500 16px/1.45 Inter,ui-sans-serif,system-ui,sans-serif;text-align:left;cursor:pointer}
.ivora-faq-question:hover{color:var(--faq-accent)}
.ivora-faq-question:focus-visible{outline:2px solid var(--faq-accent);outline-offset:4px;border-radius:4px}
.ivora-faq-chevron{width:18px;height:18px;flex:none;color:var(--faq-muted);transition:transform .22s ease,color .22s ease}
.ivora-faq-chevron.is-open{transform:rotate(180deg);color:var(--faq-accent)}
.ivora-faq-answer-wrap{display:grid;grid-template-rows:0fr;opacity:0;transition:grid-template-rows .28s ease,opacity .2s ease}
.ivora-faq-answer-wrap.is-open{grid-template-rows:1fr;opacity:1}
.ivora-faq-answer-clip{min-height:0;overflow:hidden}
.ivora-faq-answer{margin:0;padding:0 28px 20px 0;color:var(--faq-muted);font-size:15px;line-height:1.75;overflow-wrap:anywhere}
.ivora-faq-letter{display:inline-block}
.ivora-faq-support{max-width:30rem;margin:24px 0 0;color:var(--faq-muted);font-size:14px;line-height:1.7}
.ivora-faq-support a{color:var(--faq-accent);font-weight:600;text-decoration:none}
.ivora-faq-support a:hover{text-decoration:underline;text-underline-offset:3px}
.ivora-faq-support-mobile{display:block}
.ivora-faq-support-desktop{display:none}
@media(min-width:768px){.ivora-faq{padding:clamp(48px,7vw,88px) 32px}.ivora-faq-grid{grid-template-columns:repeat(5,minmax(0,1fr));gap:48px}.ivora-faq-intro{grid-column:span 2}.ivora-faq-list{grid-column:span 3}.ivora-faq-support-mobile{display:none}.ivora-faq-support-desktop{display:block}}
@media(max-width:560px){.ivora-faq{padding:28px 18px}.ivora-faq-grid{gap:18px}.ivora-faq-question{min-height:56px;gap:12px;padding:15px 0;font-size:15px}.ivora-faq-answer{padding:0 10px 17px 0;font-size:14px}}
@media(prefers-reduced-motion:reduce){.ivora-faq-chevron,.ivora-faq-answer-wrap{transition:none}}
`;
