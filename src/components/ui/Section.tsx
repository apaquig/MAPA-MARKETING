import type { ReactNode } from "react";

export function Section({
  id, tone = "light", children, className = "", labelledBy,
}: { id?: string; tone?: "light" | "mist" | "dark"; children: ReactNode; className?: string; labelledBy?: string }) {
  const bg = tone === "dark" ? "bg-ink text-white on-dark" : tone === "mist" ? "bg-mist" : "bg-white";
  return (
    <section id={id} aria-labelledby={labelledBy} className={`section-y relative scroll-mt-20 ${bg} ${className}`}>
      <div className="container-x">{children}</div>
    </section>
  );
}

export function SectionHead({
  id, eyebrow, title, sub, align = "left", dark,
}: { id?: string; eyebrow?: string; title: string; sub?: string; align?: "left" | "center"; dark?: boolean }) {
  return (
    <div className={`reveal mb-12 max-w-3xl sm:mb-16 ${align === "center" ? "mx-auto text-center" : ""}`}>
      {eyebrow && <p className="eyebrow mb-4">{eyebrow}</p>}
      <h2 id={id} className="text-3xl font-bold leading-[1.08] sm:text-5xl">{title}</h2>
      {sub && <p className={`mt-5 text-lg leading-8 ${dark ? "text-steel" : "text-slate"}`}>{sub}</p>}
    </div>
  );
}
