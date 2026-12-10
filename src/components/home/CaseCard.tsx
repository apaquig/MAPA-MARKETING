import Image from "next/image";
import Link from "next/link";
import type { Locale } from "@/content/types";
import type { CaseStudy } from "@/content/cases";
import { hasFullStory } from "@/content/cases";
import { services } from "@/content/services";
import { href, t, tx } from "@/lib/i18n";
import { Icon } from "@/components/ui/Icon";

export function CaseCard({ c, locale }: { c: CaseStudy; locale: Locale }) {
  const full = hasFullStory(c);
  return (
    <article className="reveal group flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-white transition hover:-translate-y-1 hover:shadow-xl">
      <div className="relative aspect-[3/2] overflow-hidden bg-ink">
        <Image src={c.image} alt={`${c.client} — ${tx(c.industry, locale)}`} fill sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw" className="object-cover object-top transition duration-500 group-hover:scale-[1.03]" />
      </div>
      <div className="flex flex-1 flex-col p-6">
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-red-deep">{tx(c.industry, locale)}</p>
        <h3 className="mt-2 text-xl font-bold">{c.client}</h3>
        <p className="mt-3 flex-1 text-[15px] leading-6 text-slate">{tx(c.summary, locale)}</p>
        <ul className="mt-4 flex flex-wrap gap-2" aria-label={t(locale, "cases.services")}>
          {c.servicesImplemented.map((s) => {
            const sv = services.find((x) => x.slug === s)!;
            return <li key={s} className="rounded-full bg-mist px-3 py-1 text-xs font-medium text-slate">{tx(sv.short, locale)}</li>;
          })}
        </ul>
        <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm font-semibold">
          {c.liveUrl && (
            <a href={c.liveUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-red-deep hover:underline">
              {t(locale, "cases.visit")} <Icon name="ArrowUpRight" size={15} strokeWidth={2.25} /><span className="sr-only"> ({c.client})</span>
            </a>
          )}
          {full && <Link href={href(locale, `/case-studies/${c.slug}`)} className="hover:underline">{t(locale, "learnMore")} →</Link>}
        </div>
      </div>
    </article>
  );
}
