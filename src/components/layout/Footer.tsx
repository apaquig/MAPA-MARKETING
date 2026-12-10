import Link from "@/components/ui/Link";
import type { Locale } from "@/content/types";
import { services } from "@/content/services";
import { pillars, site } from "@/content/site";
import { href, t, tx } from "@/lib/i18n";
import { Logo } from "@/components/ui/Logo";
import { ConsentReopen } from "./ConsentBanner";
import { TrackedAnchor } from "@/components/analytics/TrackedLink";

export function Footer({ locale }: { locale: Locale }) {
  const social = Object.entries(site.social).filter(([, v]) => v) as [string, string][];
  return (
    <footer className="bg-ink pb-10 pt-20 text-white on-dark">
      <div className="container-x">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <Logo />
            <p className="mt-5 max-w-sm text-steel">{t(locale, "footer.tag")}</p>
            <p className="mt-3 font-display text-lg font-semibold text-white">{tx(site.tagline, locale)}</p>
            <ul className="mt-6 flex gap-2" aria-label="MAPA">
              {pillars.map((p) => (
                <li key={p.id} title={tx(p.name, locale)} className="grid h-9 w-9 place-items-center rounded-lg border border-white/15 font-display text-sm font-bold text-red-soft">{p.letter}</li>
              ))}
            </ul>
          </div>
          <nav aria-label={t(locale, "nav.services")}>
            <h2 className="mb-4 text-sm font-semibold uppercase tracking-[0.16em] text-steel">{t(locale, "nav.services")}</h2>
            <ul className="grid gap-2.5 text-[15px]">
              {services.map((s) => (
                <li key={s.slug}><Link className="text-white/85 hover:text-white hover:underline" href={href(locale, `/services/${s.slug}`)}>{tx(s.short, locale)}</Link></li>
              ))}
            </ul>
          </nav>
          <nav aria-label={t(locale, "footer.company")}>
            <h2 className="mb-4 text-sm font-semibold uppercase tracking-[0.16em] text-steel">{t(locale, "footer.company")}</h2>
            <ul className="grid gap-2.5 text-[15px]">
              {[["/about", "nav.about"], ["/pricing", "nav.pricing"], ["/industries", "nav.industries"], ["/case-studies", "nav.caseStudies"], ["/blog", "nav.blog"], ["/contact", "nav.contact"], ["/book-a-call", "nav.book"]].map(([p, k]) => (
                <li key={p}><Link className="text-white/85 hover:text-white hover:underline" href={href(locale, p)}>{t(locale, k as never)}</Link></li>
              ))}
            </ul>
          </nav>
          <div>
            <h2 className="mb-4 text-sm font-semibold uppercase tracking-[0.16em] text-steel">{t(locale, "nav.contact")}</h2>
            <ul className="grid gap-2.5 text-[15px] text-white/85">
              {site.email && <li><a className="hover:underline" href={`mailto:${site.email}`}>{site.email}</a></li>}
              {site.phoneE164 && <li><TrackedAnchor event="click_phone" className="hover:underline" href={`tel:${site.phoneE164}`}>{site.phoneDisplay ?? site.phoneE164}</TrackedAnchor></li>}
              {site.gbpUrl && <li><a className="hover:underline" href={site.gbpUrl} target="_blank" rel="noopener noreferrer">Google Business Profile ↗</a></li>}
              {social.map(([name, url]) => (
                <li key={name}><a className="capitalize hover:underline" href={url} target="_blank" rel="noopener noreferrer">{name} ↗</a></li>
              ))}
              <li className="text-steel">{t(locale, "footer.areas")}</li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-white/10 pt-8 text-sm text-steel md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} {site.legalName}. {t(locale, "footer.rights")}</p>
          <p className="max-w-md">{t(locale, "footer.noGuarantee")}</p>
          <ul className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <li><Link className="hover:text-white hover:underline" href={href(locale, "/privacy-policy")}>{t(locale, "footer.privacy")}</Link></li>
            <li><Link className="hover:text-white hover:underline" href={href(locale, "/terms-of-service")}>{t(locale, "footer.terms")}</Link></li>
            <li><ConsentReopen label={t(locale, "consent.change")} /></li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
