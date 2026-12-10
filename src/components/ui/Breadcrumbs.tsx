import Link from "@/components/ui/Link";
import type { Locale } from "@/content/types";
import { t } from "@/lib/i18n";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbSchema } from "@/lib/schema";
import { Icon } from "./Icon";

export function Breadcrumbs({ locale, items, dark }: { locale: Locale; items: { name: string; path: string }[]; dark?: boolean }) {
  const all = [{ name: t(locale, "home"), path: `/${locale}` }, ...items];
  return (
    <>
      <JsonLd data={breadcrumbSchema(all)} />
      <nav aria-label={t(locale, "breadcrumb")} className={`text-sm ${dark ? "text-steel" : "text-slate"}`}>
        <ol className="flex flex-wrap items-center gap-1.5">
          {all.map((it, i) => (
            <li key={it.path} className="flex items-center gap-1.5">
              {i > 0 && <Icon name="ChevronDown" size={14} className="-rotate-90 opacity-60" />}
              {i === all.length - 1 ? (
                <span aria-current="page" className={dark ? "text-white" : "text-ink"}>{it.name}</span>
              ) : (
                <Link href={it.path} className="hover:underline">{it.name}</Link>
              )}
            </li>
          ))}
        </ol>
      </nav>
    </>
  );
}
