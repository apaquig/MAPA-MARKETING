import type { Locale } from "@/content/types";
import type { LegalSection } from "@/content/legal";
import { site } from "@/content/site";
import { href, t, tx } from "@/lib/i18n";
import { PageHero } from "./PageHero";
import { Section } from "./Section";
import { Icon } from "./Icon";

export function LegalPage({ locale, title, path, sections }: { locale: Locale; title: string; path: string; sections: LegalSection[] }) {
  return (
    <>
      <PageHero locale={locale} crumbs={[{ name: title, path: href(locale, path) }]} title={title} sub={`${t(locale, "updated")}: ${site.contentUpdated}`} />
      <Section>
        <div className="mx-auto max-w-3xl">
          <p className="mb-10 flex items-start gap-3 rounded-2xl border border-red/30 bg-red/[.05] p-4 text-sm font-medium"><Icon name="Info" size={18} className="mt-0.5 shrink-0 text-red" />{t(locale, "legal.draft")}</p>
          <div className="prose-mapa">
            {sections.map((s, i) => (
              <div key={i}>
                <h2>{tx(s.h, locale)}</h2>
                {s.p.map((p, k) => <p key={k}>{tx(p, locale)}</p>)}
              </div>
            ))}
          </div>
        </div>
      </Section>
    </>
  );
}
