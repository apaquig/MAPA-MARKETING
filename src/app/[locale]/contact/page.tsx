import type { Metadata } from "next";
import { Suspense } from "react";
import { site } from "@/content/site";
import { href, t } from "@/lib/i18n";
import { getLocale, type LocaleParams } from "@/lib/page";
import { buildMetadata } from "@/lib/seo";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { Icon } from "@/components/ui/Icon";
import { ButtonLink } from "@/components/ui/Button";
import { LeadForm } from "@/components/forms/LeadForm";
import { TrackedAnchor } from "@/components/analytics/TrackedLink";

export async function generateMetadata({ params }: LocaleParams): Promise<Metadata> {
  const locale = await getLocale(params);
  return buildMetadata({ locale, path: "/contact", title: t(locale, "nav.contact"), description: t(locale, "contact.sub") });
}

export default async function ContactPage({ params }: LocaleParams) {
  const locale = await getLocale(params);
  return (
    <>
      <PageHero locale={locale} crumbs={[{ name: t(locale, "nav.contact"), path: href(locale, "/contact") }]} title={t(locale, "contact.title")} sub={t(locale, "contact.sub")} />
      <Section>
        <div className="grid gap-12 lg:grid-cols-[1.6fr_1fr]">
          <div>
            <Suspense fallback={<div className="h-96 animate-pulse rounded-3xl bg-mist" />}>
              <LeadForm locale={locale} />
            </Suspense>
          </div>
          <aside className="space-y-6 lg:sticky lg:top-24 lg:self-start">
            <div className="rounded-3xl bg-ink p-7 text-white on-dark">
              <h2 className="font-display text-xl font-bold">{t(locale, "contact.direct")}</h2>
              <ul className="mt-5 grid gap-4 text-[15px]">
                {site.email && <li className="flex gap-3"><Icon name="Mail" size={18} className="mt-0.5 text-red-soft" /><a className="hover:underline" href={`mailto:${site.email}`}>{site.email}</a></li>}
                {site.phoneE164 && <li className="flex gap-3"><Icon name="Phone" size={18} className="mt-0.5 text-red-soft" /><TrackedAnchor event="click_phone" className="hover:underline" href={`tel:${site.phoneE164}`}>{site.phoneDisplay ?? site.phoneE164}</TrackedAnchor></li>}
                {site.whatsapp && <li className="flex gap-3"><Icon name="MessageCircle" size={18} className="mt-0.5 text-red-soft" /><TrackedAnchor event="click_whatsapp" className="hover:underline" href={`https://wa.me/${site.whatsapp.replace(/\D/g, "")}`} target="_blank" rel="noopener noreferrer">WhatsApp</TrackedAnchor></li>}
                {site.gbpUrl && <li className="flex gap-3"><Icon name="MapPin" size={18} className="mt-0.5 text-red-soft" /><a className="hover:underline" href={site.gbpUrl} target="_blank" rel="noopener noreferrer">Google Business Profile ↗</a></li>}
                <li className="flex gap-3 text-white/75"><Icon name="Globe" size={18} className="mt-0.5 text-red-soft" />{t(locale, "contact.serving")}</li>
              </ul>
            </div>
            <div className="rounded-3xl border border-line p-7">
              <h2 className="font-display text-lg font-bold">{t(locale, "book.title")}</h2>
              <p className="mt-2 text-slate">{t(locale, "book.sub")}</p>
              <div className="mt-5"><ButtonLink href={href(locale, "/book-a-call")} variant="dark">{t(locale, "nav.book")}</ButtonLink></div>
            </div>
          </aside>
        </div>
      </Section>
    </>
  );
}
