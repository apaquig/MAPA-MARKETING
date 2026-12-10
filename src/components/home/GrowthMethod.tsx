"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import type { Locale } from "@/content/types";
import { method } from "@/content/home";
import { t, tx } from "@/lib/i18n";
import { Section, SectionHead } from "@/components/ui/Section";
import { Icon } from "@/components/ui/Icon";

export function GrowthMethod({ locale }: { locale: Locale }) {
  const [active, setActive] = useState(0);
  const reduce = useReducedMotion();
  const step = method[active];
  const progress = (active / (method.length - 1)) * 100;

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowRight" || e.key === "ArrowDown") { e.preventDefault(); setActive((a) => Math.min(a + 1, method.length - 1)); }
    if (e.key === "ArrowLeft" || e.key === "ArrowUp") { e.preventDefault(); setActive((a) => Math.max(a - 1, 0)); }
  };

  return (
    <Section id="method" tone="dark" labelledBy="method-title">
      <SectionHead id="method-title" eyebrow={t(locale, "method.eyebrow")} title={t(locale, "method.title")} sub={t(locale, "method.sub")} dark />

      <div role="tablist" aria-label={t(locale, "method.title")} onKeyDown={onKey} className="relative grid grid-cols-5">
        <div aria-hidden="true" className="absolute left-[10%] right-[10%] top-7 h-px bg-white/15" />
        <motion.div aria-hidden="true" className="absolute left-[10%] top-7 h-px bg-red" initial={false} animate={{ width: `${progress * 0.8}%` }} transition={{ duration: reduce ? 0 : 0.5, ease: "easeOut" }} />
        {method.map((m, i) => {
          const on = i === active;
          const done = i < active;
          return (
            <button
              key={m.n}
              role="tab"
              id={`method-tab-${i}`}
              aria-selected={on}
              aria-controls="method-panel"
              tabIndex={on ? 0 : -1}
              onClick={() => setActive(i)}
              className="group relative flex flex-col items-center gap-3 px-1 text-center outline-offset-8"
            >
              <span className={`relative z-10 grid h-14 w-14 place-items-center rounded-full border-2 font-display text-sm font-bold transition duration-300 ${on ? "scale-110 border-red bg-red text-white shadow-[0_0_40px_-4px_rgba(225,29,46,.9)]" : done ? "border-red bg-ink text-red-soft" : "border-white/20 bg-ink text-white/60 group-hover:border-white/50"}`}>
                {done ? <Icon name="Check" size={20} strokeWidth={2.5} /> : m.n}
              </span>
              <span className={`text-xs font-semibold transition sm:text-base ${on ? "text-white" : "text-white/60"}`}>{tx(m.name, locale)}</span>
            </button>
          );
        })}
      </div>

      <div id="method-panel" role="tabpanel" aria-labelledby={`method-tab-${active}`} className="mt-12 min-h-[220px]">
        <AnimatePresence mode="wait">
          <motion.div
            key={step.n}
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? undefined : { opacity: 0, y: -10 }}
            transition={{ duration: 0.25 }}
            className="card-dark grid gap-8 p-8 sm:p-10 md:grid-cols-[auto_1fr] md:items-center"
          >
            <span className="grid h-20 w-20 place-items-center rounded-3xl bg-red text-white"><Icon name={step.icon} size={34} /></span>
            <div>
              <p className="font-display text-sm font-bold tracking-widest text-red-soft">{step.n}</p>
              <h3 className="mt-1 text-3xl font-bold">{tx(step.name, locale)}</h3>
              <p className="mt-3 text-lg text-white">{tx(step.desc, locale)}</p>
              <p className="mt-3 max-w-2xl leading-7 text-steel">{tx(step.detail, locale)}</p>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Full text for crawlers and no-JS readers */}
      <ol className="sr-only">
        {method.map((m) => <li key={m.n}>{m.n} {tx(m.name, locale)}: {tx(m.desc, locale)} {tx(m.detail, locale)}</li>)}
      </ol>
    </Section>
  );
}
