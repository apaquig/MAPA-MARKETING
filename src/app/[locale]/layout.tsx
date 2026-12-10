import type { Metadata, Viewport } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import { notFound } from "next/navigation";
import "../globals.css";
import { isLocale, locales, type Locale } from "@/content/types";
import { site } from "@/content/site";
import { htmlLang, t } from "@/lib/i18n";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { ConsentBanner } from "@/components/layout/ConsentBanner";
import { WhatsAppFloat } from "@/components/layout/WhatsAppFloat";
import { Analytics } from "@/components/analytics/Analytics";
import { JsonLd } from "@/components/seo/JsonLd";
import { organizationSchema, websiteSchema } from "@/lib/schema";

const space = Space_Grotesk({ subsets: ["latin"], variable: "--font-space", display: "swap" });
const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });

export const dynamicParams = false;
export const generateStaticParams = () => locales.map((locale) => ({ locale }));

export const viewport: Viewport = { themeColor: "#0A0A0B", width: "device-width", initialScale: 1 };

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const lc = (isLocale(locale) ? locale : "en") as Locale;
  return {
    metadataBase: new URL(site.url),
    title: { default: `${site.name} — ${site.tagline[lc]}`, template: `%s | ${site.name}` },
    applicationName: site.name,
    icons: { icon: "/logo.svg" },
    ...(site.analytics.gscVerification ? { verification: { google: site.analytics.gscVerification } } : {}),
  };
}

export default async function LocaleLayout({ children, params }: { children: React.ReactNode; params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const locale = raw as Locale;
  const a = site.analytics;
  const hasTrackers = Boolean(a.gtm || a.ga4 || a.metaPixel || a.googleAds);

  return (
    <html lang={htmlLang(locale)} className={`${space.variable} ${inter.variable}`}>
      <body>
        <a href="#main" className="sr-only z-[100] rounded-full bg-red px-5 py-3 font-semibold text-white focus:not-sr-only focus:fixed focus:left-4 focus:top-4">
          {t(locale, "skip")}
        </a>
        <JsonLd data={[organizationSchema(locale), websiteSchema(locale)]} />
        <Header locale={locale} />
        <main id="main">{children}</main>
        <Footer locale={locale} />
        <ConsentBanner locale={locale} hasTrackers={hasTrackers} />
        {site.whatsapp && <WhatsAppFloat number={site.whatsapp} label={t(locale, "whatsapp")} />}
        <Analytics ids={a} />
      </body>
    </html>
  );
}
