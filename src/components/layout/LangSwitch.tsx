import type { Locale } from "@/content/types";
import { otherLocale, t } from "@/lib/i18n";
import { Icon } from "@/components/ui/Icon";

/** `path` is the current pathname (e.g. "/en/pricing"); the switch keeps the same page in the other language. */
export function LangSwitch({ locale, path, className = "" }: { locale: Locale; path: string; className?: string }) {
  const target = otherLocale(locale);
  const rest = path.replace(/^\/(en|es)(?=\/|$)/, "").replace(/\/$/, "");
  return (
    <a
      href={`/${target}${rest}`}
      hrefLang={target}
      lang={target}
      aria-label={`${target === "en" ? "EN" : "ES"} · ${t(locale, "nav.language")} (${target === "en" ? "English" : "Español"})`}
      className={`inline-flex min-h-10 items-center gap-1.5 rounded-full border border-white/20 px-3 text-sm font-semibold text-white transition hover:border-white hover:bg-white hover:text-ink ${className}`}
    >
      <Icon name="Globe" size={15} />
      {target === "en" ? "EN" : "ES"}
    </a>
  );
}
