"use client";

import * as React from "react";
import { Minus, Plus } from "lucide-react";
import { cn } from "@/lib/utils";
import { Bubble, BubbleContent, BubbleGroup } from "@/components/ui/bubble";

interface FAQItem {
  id: number;
  question: string;
  answer: string;
  icon?: string;
  iconPosition?: "left" | "right";
}

interface FaqAccordionProps {
  data: FAQItem[];
  className?: string;
  timestamp?: string;
  questionClassName?: string;
  answerClassName?: string;
  darkMode?: boolean;
}

export function FaqAccordion({
  data,
  className,
  timestamp = "Every day, 9:01 AM",
  questionClassName,
  answerClassName,
  darkMode = false,
}: FaqAccordionProps) {
  const [openItem, setOpenItem] = React.useState("");
  const id = React.useId();

  return (
    <section id="faq" className={cn("ivora-faq", className)} data-theme={darkMode ? "dark" : "light"} aria-label="Frequently asked questions">
      <style>{FAQ_CSS}</style>
      <div className="ivora-faq-inner">
        <h2 className="ivora-faq-title">Frequently asked questions</h2>
        {timestamp && <div className="ivora-faq-time">{timestamp}</div>}

      <BubbleGroup className="ivora-faq-list">
        {data.map((item) => (
          <div key={item.id} className={cn("ivora-faq-item", openItem === item.id.toString() && "is-open")}>
            <Bubble className="ivora-faq-question-bubble" variant="default" align="end">
              <BubbleContent
                render={
                  <button
                    type="button"
                    aria-expanded={openItem === item.id.toString()}
                    aria-controls={`${id}-answer-${item.id}`}
                    onClick={() => setOpenItem((current) => current === item.id.toString() ? "" : item.id.toString())}
                  />
                }
                className={cn("ivora-faq-question", questionClassName)}
              >
                  {item.icon && (
                    <span
                      className={cn("ivora-faq-icon", item.iconPosition === "right" ? "right-0" : "left-0")}
                      style={{
                        transform: item.iconPosition === "right"
                          ? "rotate(7deg)"
                          : "rotate(-4deg)",
                      }}
                    >
                      {item.icon}
                    </span>
                  )}
                  <span className="ivora-faq-label">{item.question}</span>
                  <span className="ivora-faq-symbol" aria-hidden="true">
                  {openItem === item.id.toString() ? (
                    <Minus className="h-5 w-5" />
                  ) : (
                    <Plus className="h-5 w-5" />
                  )}
                  </span>
              </BubbleContent>
            </Bubble>
            <div id={`${id}-answer-${item.id}`} className={cn("ivora-faq-content", openItem === item.id.toString() && "is-open")} aria-hidden={openItem !== item.id.toString()}>
              <Bubble className="ivora-faq-answer-bubble" variant="tinted" align="start">
                <BubbleContent className={cn("ivora-faq-answer", answerClassName)}>{item.answer}</BubbleContent>
              </Bubble>
            </div>
          </div>
        ))}
      </BubbleGroup>
      </div>
    </section>
  );
}

const FAQ_CSS = `
.ivora-faq{--faq-ink:#111039;--faq-accent:#5424f5;--faq-muted:#716d8a;--faq-line:#e2dff1;--faq-panel:#fbfaff;--primary:#3210d8;--primary-foreground:#fff;--secondary:#eee9ff;--secondary-foreground:#17104a;box-sizing:border-box;width:100%;padding:clamp(24px,4vw,48px) clamp(12px,3vw,24px);background:linear-gradient(135deg,#f7f6ff 0%,#f7f6ff 54%,#ece9ff 54%,#ece9ff 100%);color:var(--faq-ink);font-family:Inter,ui-sans-serif,system-ui,sans-serif}
.ivora-faq[data-theme="dark"]{--faq-ink:#f7f5ff;--faq-accent:#a28aff;--faq-muted:#aaa5c8;--faq-line:#302b55;--faq-panel:#17152f;--primary:#7047ff;--primary-foreground:#fff;--secondary:#2c205c;--secondary-foreground:#f4f0ff;background:linear-gradient(135deg,#0c0b20 0%,#0c0b20 54%,#171337 54%,#171337 100%)}
.ivora-faq-inner{max-width:760px;margin:0 auto;padding:clamp(16px,3vw,28px);border:1px solid var(--faq-line);border-radius:24px;background:color-mix(in srgb,var(--faq-panel) 94%,transparent);box-shadow:0 18px 60px -40px rgba(17,16,57,.35)}
.ivora-faq-title{margin:0;color:var(--faq-ink);font-size:clamp(28px,4vw,40px);font-weight:600;letter-spacing:-.04em}
.ivora-faq-time{margin:6px 0 16px;color:var(--faq-muted);font-size:13px}
.ivora-faq-list{display:grid;gap:10px}
.ivora-faq-item{display:flex;flex-direction:column;gap:8px;min-width:0}
.ivora-faq-question-bubble{align-self:flex-end;max-width:min(92%,100%)}
.ivora-faq-question{display:flex;align-items:flex-start;gap:10px;min-height:2.75rem;min-width:0;border-color:color-mix(in srgb,var(--primary) 22%,transparent);border-radius:16px 16px 5px 16px;background:var(--primary);color:var(--primary-foreground);padding:12px 14px;font-size:14px;font-weight:550;line-height:1.35;cursor:pointer;text-align:left}
.ivora-faq-question:hover{background:color-mix(in srgb,var(--primary) 88%,black)}
.ivora-faq-question:focus-visible{outline:2px solid var(--faq-accent);outline-offset:3px}
.ivora-faq-label{flex:1 1 auto;min-width:0;font-weight:550;overflow-wrap:anywhere;word-break:break-word}
.ivora-faq-icon{position:absolute;top:-9px;font-size:18px;line-height:1}
.ivora-faq-symbol{display:grid;flex:none;place-items:center;margin-top:1px;color:inherit;transition:transform .2s}
.ivora-faq-content{display:grid;grid-template-rows:0fr;opacity:0;overflow:hidden;color:var(--faq-muted);transition:grid-template-rows .24s ease,opacity .2s ease}
.ivora-faq-content.is-open{grid-template-rows:1fr;opacity:1}
.ivora-faq-answer-bubble{max-width:min(92%,100%)}
.ivora-faq-answer{width:fit-content;max-width:100%;border:1px solid color-mix(in srgb,var(--faq-accent) 18%,var(--faq-line));border-radius:16px 16px 16px 5px;background:color-mix(in srgb,var(--faq-accent) 9%,var(--faq-panel));color:var(--faq-ink);padding:12px 14px;font-size:14px;line-height:1.5;overflow-wrap:anywhere}
@media(max-width:560px){
  .ivora-faq{padding:clamp(16px,4vw,28px) 12px}
  .ivora-faq-inner{padding:14px;border-radius:18px}
  .ivora-faq-title{font-size:clamp(22px,7vw,28px)}
  .ivora-faq-question,.ivora-faq-answer{font-size:13px;padding:11px 12px}
  .ivora-faq-question{min-height:3rem;align-items:center}
  .ivora-faq-question-bubble,.ivora-faq-answer-bubble{max-width:100%}
}
@media(prefers-reduced-motion:reduce){.ivora-faq-item,.ivora-faq-symbol,.ivora-faq-content{transition:none}}
`;
