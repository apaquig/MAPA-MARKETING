import type { Locale } from "@/content/types";
import { l } from "@/content/types";
import type { Service } from "@/content/services";
import { t, tx } from "@/lib/i18n";
import { Icon } from "@/components/ui/Icon";

/**
 * Conceptual illustrations. They contain NO numbers, client names or results —
 * only generic structure, so nothing can be mistaken for real data.
 */
export function ServiceVisual({ kind, locale }: { kind: Service["visual"]; locale: Locale }) {
  return (
    <figure className="card-dark overflow-hidden p-5 sm:p-7">
      <div aria-hidden="true">{render(kind, locale)}</div>
      <figcaption className="mt-5 text-xs text-steel">{t(locale, "illustrative")}</figcaption>
    </figure>
  );
}

const bar = "h-2 rounded-full bg-white/15";

function render(kind: Service["visual"], locale: Locale) {
  switch (kind) {
    case "pipeline": {
      const cols = [l("New lead", "Nuevo prospecto"), l("Contacted", "Contactado"), l("Quote sent", "Cotización enviada"), l("Won", "Ganado")];
      return (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {cols.map((c, i) => (
            <div key={i} className="rounded-2xl bg-white/[.04] p-3">
              <p className="mb-3 text-[11px] font-semibold uppercase tracking-wider text-white/70">{tx(c, locale)}</p>
              {Array.from({ length: 3 - (i === 3 ? 1 : 0) - (i % 2) }).map((_, k) => (
                <div key={k} className={`mb-2 rounded-xl border p-3 ${i === 3 && k === 0 ? "border-red/50 bg-red/10" : "border-white/10 bg-ink-3"}`}>
                  <div className={`${bar} mb-2 w-3/4`} /><div className={`${bar} w-1/2`} />
                </div>
              ))}
            </div>
          ))}
        </div>
      );
    }
    case "funnel": {
      const steps = [l("Attention", "Atención"), l("Lead", "Prospecto"), l("Conversation", "Conversación"), l("Customer", "Cliente")];
      return (
        <div className="mx-auto flex max-w-md flex-col items-center gap-2">
          {steps.map((s, i) => (
            <div key={i} className="flex h-12 items-center justify-center rounded-xl text-sm font-semibold text-white" style={{ width: `${100 - i * 18}%`, background: `rgba(225,29,46,${0.95 - i * 0.2})` }}>
              {tx(s, locale)}
            </div>
          ))}
        </div>
      );
    }
    case "search":
      return (
        <div className="space-y-3">
          <div className="flex items-center gap-3 rounded-full bg-ink-3 px-4 py-3"><Icon name="MapPin" size={16} className="text-red-soft" /><div className={`${bar} w-1/2`} /></div>
          {[0, 1, 2].map((i) => (
            <div key={i} className={`rounded-2xl border p-4 ${i === 0 ? "border-red/50 bg-red/10" : "border-white/10 bg-ink-3"}`}>
              <div className={`${bar} mb-2 w-2/5`} /><div className={`${bar} mb-2 w-4/5`} /><div className={`${bar} w-3/5`} />
            </div>
          ))}
        </div>
      );
    case "calendar":
      return (
        <div className="grid grid-cols-7 gap-1.5">
          {Array.from({ length: 28 }).map((_, i) => {
            const on = [1, 3, 5, 8, 10, 12, 15, 17, 19, 22, 24, 26].includes(i);
            const reel = [3, 12, 19, 26].includes(i);
            return <div key={i} className={`aspect-square rounded-lg ${reel ? "bg-red" : on ? "bg-white/30" : "bg-white/[.06]"}`} />;
          })}
        </div>
      );
    case "web":
      return (
        <div className="overflow-hidden rounded-2xl border border-white/10 bg-ink-3">
          <div className="flex items-center gap-1.5 border-b border-white/10 px-4 py-3"><i className="h-2.5 w-2.5 rounded-full bg-white/20" /><i className="h-2.5 w-2.5 rounded-full bg-white/20" /><i className="h-2.5 w-2.5 rounded-full bg-white/20" /></div>
          <div className="space-y-3 p-5">
            <div className={`${bar} w-1/3`} /><div className="h-5 w-4/5 rounded-full bg-white/80" /><div className="h-5 w-3/5 rounded-full bg-white/80" />
            <div className="mt-4 h-10 w-36 rounded-full bg-red" />
            <div className="grid grid-cols-3 gap-3 pt-3">{[0, 1, 2].map((i) => <div key={i} className="h-16 rounded-xl bg-white/[.06]" />)}</div>
          </div>
        </div>
      );
    case "strategy": {
      const steps = [l("Discover", "Descubrir"), l("Diagnose", "Diagnosticar"), l("Prioritise", "Priorizar"), l("Execute", "Ejecutar")];
      return (
        <ol className="space-y-3">
          {steps.map((s, i) => (
            <li key={i} className="flex items-center gap-4 rounded-2xl border border-white/10 bg-ink-3 p-4">
              <span className="grid h-9 w-9 place-items-center rounded-full bg-red font-display text-sm font-bold text-white">{i + 1}</span>
              <span className="font-medium text-white">{tx(s, locale)}</span>
              <div className={`${bar} ml-auto w-1/4`} />
            </li>
          ))}
        </ol>
      );
    }
  }
}
