import type { Metadata } from "next";
import { Suspense } from "react";
import { site } from "@/content/site";
import { href, t } from "@/lib/i18n";
import { getLocale, type LocaleParams } from "@/lib/page";
import { buildMetadata } from "@/lib/seo";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { ButtonLink } from "@/components/ui/Button";
import { TrackBooked } from "@/components/analytics/TrackBooked";

export async function generateMetadata({ params }: LocaleParams): Promise<Metadata> {
  const locale = await getLocale(params);
  return buildMetadata({ locale, path: "/thank-you", title: t(locale, "thanks.title"), description: t(locale, "thanks.sub"), noindex: true });
}

const safe = (u?: string) => { try { return u && new URL(u).protocol === "https:" ? u : undefined; } catch { return undefined; } };

export default async function ThankYou({ params }: LocaleParams) {
  const locale = await getLocale(params);
  const booking = safe(site.bookingUrl);
  return (
    <>
      <Suspense fallback={null}><TrackBooked /></Suspense>
      <PageHero locale={locale} crumbs={[{ name: t(locale, "thanks.title"), path: href(locale, "/thank-you") }]} title={t(locale, "thanks.title")} sub={t(locale, "thanks.sub")}>
        <ButtonLink href={href(locale, "/book-a-call")}>{t(locale, "cta.book")}</ButtonLink>
        <ButtonLink href={href(locale)} variant="outline-light" arrow={false}>{t(locale, "home")}</ButtonLink>
      </PageHero>
      {booking && (
        <Section>
          <iframe src={booking} title={t(locale, "book.title")} loading="lazy" className="h-[780px] w-full rounded-3xl border border-line bg-white" />
        </Section>
      )}
    </>
  );
}
