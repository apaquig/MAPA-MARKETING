import type { Metadata } from "next";
import { site } from "@/content/site";
import { href, t } from "@/lib/i18n";
import { getLocale, type LocaleParams } from "@/lib/page";
import { buildMetadata } from "@/lib/seo";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { ButtonLink } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { l } from "@/content/types";

export async function generateMetadata({ params }: LocaleParams): Promise<Metadata> {
  const locale = await getLocale(params);
  return buildMetadata({ locale, path: "/book-a-call", title: t(locale, "book.title"), description: t(locale, "book.sub") });
}

const expect = [
  l("A review of your business, customers and current digital presence.", "Una revisión de tu negocio, clientes y presencia digital actual."),
  l("Honest recommendations on what to do first, and what to skip for now.", "Recomendaciones honestas sobre qué hacer primero y qué dejar para después."),
  l("A clear view of which package, if any, fits. No pressure.", "Una idea clara de qué paquete encaja, si alguno. Sin presión."),
];

/** Only embed https booking widgets. */
const safeBooking = (u?: string) => {
  try { return u && new URL(u).protocol === "https:" ? u : undefined; } catch { return undefined; }
};

export default async function BookPage({ params }: LocaleParams) {
  const locale = await getLocale(params);
  const booking = safeBooking(site.bookingUrl);
  return (
    <>
      <PageHero locale={locale} crumbs={[{ name: t(locale, "nav.book"), path: href(locale, "/book-a-call") }]} title={t(locale, "book.title")} sub={t(locale, "book.sub")} />
      <Section>
        <div className="grid gap-12 lg:grid-cols-[1fr_1.5fr]">
          <div>
            <h2 className="font-display text-2xl font-bold">{t(locale, "book.expect")}</h2>
            <ul className="mt-6 grid gap-4">
              {expect.map((e, i) => <li key={i} className="flex gap-3 text-lg leading-7 text-slate"><Icon name="Check" size={22} strokeWidth={2.5} className="mt-0.5 shrink-0 text-red" />{e[locale]}</li>)}
            </ul>
          </div>
          <div>
            {booking ? (
              <iframe src={booking} title={t(locale, "book.title")} loading="lazy" className="h-[780px] w-full rounded-3xl border border-line bg-white" />
            ) : (
              <div className="rounded-3xl border border-dashed border-ink/25 bg-mist p-10 text-center">
                <Icon name="CalendarClock" size={36} className="mx-auto text-red" />
                <p className="mt-4 text-lg text-slate">{t(locale, "book.notConfigured")}</p>
                <div className="mt-6 flex justify-center"><ButtonLink href={href(locale, "/contact")}>{t(locale, "cta.contact")}</ButtonLink></div>
              </div>
            )}
          </div>
        </div>
      </Section>
    </>
  );
}
