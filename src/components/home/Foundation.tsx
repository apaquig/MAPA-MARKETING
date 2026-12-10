import type { Locale } from "@/content/types";
import { oneTimePackages } from "@/content/packages";
import { t } from "@/lib/i18n";
import { Section, SectionHead } from "@/components/ui/Section";
import { PackageCard } from "./PackageCard";

export function Foundation({ locale }: { locale: Locale }) {
  return (
    <Section id="packages" tone="dark" labelledBy="foundation-title">
      <SectionHead id="foundation-title" eyebrow={t(locale, "found.eyebrow")} title={t(locale, "found.title")} sub={t(locale, "found.sub")} dark />
      <div className="grid items-start gap-6 lg:grid-cols-3 lg:gap-7">
        {oneTimePackages.map((p) => <PackageCard key={p.id} pkg={p} locale={locale} />)}
      </div>
      <p className="mt-10 text-center text-sm text-steel">{t(locale, "recurringSeparate")}</p>
    </Section>
  );
}
