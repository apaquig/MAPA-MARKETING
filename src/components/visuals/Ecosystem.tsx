import type { Locale } from "@/content/types";
import { t } from "@/lib/i18n";
import type { UiKey } from "@/content/dictionary";
import { Icon } from "@/components/ui/Icon";
import { LogoMark } from "@/components/ui/Logo";

const nodes: { key: UiKey; icon: string }[] = [
  { key: "eco.leads", icon: "Target" },
  { key: "eco.ads", icon: "Megaphone" },
  { key: "eco.social", icon: "Share2" },
  { key: "eco.gbp", icon: "MapPin" },
  { key: "eco.web", icon: "LayoutTemplate" },
  { key: "eco.ai", icon: "Sparkles" },
  { key: "eco.automation", icon: "Workflow" },
  { key: "eco.crm", icon: "ClipboardList" },
];

const R = 36;
const pos = (i: number) => {
  const a = (-90 + i * 45) * (Math.PI / 180);
  return { x: 50 + R * Math.cos(a), y: 50 + R * Math.sin(a) };
};

/** Custom hero composition: 8 tools orbiting one connected system. Pure SVG/CSS, no JS. */
export function Ecosystem({ locale }: { locale: Locale }) {
  return (
    <div role="img" aria-label={t(locale, "hero.visualLabel")} className="relative mx-auto aspect-square w-full max-w-[560px]">
      <div aria-hidden="true" className="absolute inset-[8%] rounded-full bg-red/20 blur-[90px]" />
      <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full" aria-hidden="true">
        <circle cx="50" cy="50" r={R} fill="none" stroke="rgba(255,255,255,.1)" strokeWidth=".25" strokeDasharray="1 1.6" />
        <circle cx="50" cy="50" r="22" fill="none" stroke="rgba(255,255,255,.07)" strokeWidth=".25" />
        {nodes.map((_, i) => {
          const p = pos(i);
          return (
            <g key={i}>
              <line x1="50" y1="50" x2={p.x} y2={p.y} stroke="rgba(255,255,255,.14)" strokeWidth=".3" />
              <line x1="50" y1="50" x2={p.x} y2={p.y} stroke="#E11D2E" strokeWidth=".5" strokeLinecap="round" strokeDasharray="2 10" className="animate-pulse-line" style={{ animationDelay: `${i * 0.35}s` }} />
            </g>
          );
        })}
      </svg>

      <div className="absolute left-1/2 top-1/2 grid h-[26%] w-[26%] -translate-x-1/2 -translate-y-1/2 place-items-center rounded-[28%] border border-red/40 bg-ink-2 text-center shadow-[0_0_60px_-10px_rgba(225,29,46,.8)]">
        <span className="absolute inset-0 rounded-[28%] border border-red/50 animate-ping-slow" aria-hidden="true" />
        <div className="flex flex-col items-center gap-1 px-1">
          <LogoMark className="h-[34%] w-[34%] min-h-7 min-w-7" />
          <span className="text-[9px] font-semibold uppercase leading-tight tracking-wider text-white/80 sm:text-[10px]">{t(locale, "eco.center")}</span>
        </div>
      </div>

      {nodes.map((n, i) => {
        const p = pos(i);
        return (
          <div
            key={n.key}
            className="absolute -translate-x-1/2 -translate-y-1/2 animate-float"
            style={{ left: `${p.x}%`, top: `${p.y}%`, animationDelay: `${i * 0.5}s` }}
          >
            <div className="flex w-[68px] flex-col items-center gap-1.5 rounded-2xl border border-white/12 bg-ink-2/95 px-1.5 py-2.5 text-center backdrop-blur sm:w-[96px] sm:py-3">
              <span className="grid h-8 w-8 place-items-center rounded-lg bg-red/15 text-red-soft sm:h-9 sm:w-9"><Icon name={n.icon} size={18} /></span>
              <span className="text-[9.5px] font-medium leading-tight text-white/90 sm:text-xs">{t(locale, n.key)}</span>
            </div>
          </div>
        );
      })}
    </div>
  );
}
