import type { Locale } from "@/content/types";
import { fmtUSD, type OneTimePackage } from "@/content/packages";
import { href, t, tx } from "@/lib/i18n";
import { Icon } from "@/components/ui/Icon";
import { TrackedLink } from "@/components/analytics/TrackedLink";

export function PackageCard({ pkg, locale, compact = false }: { pkg: OneTimePackage; locale: Locale; compact?: boolean }) {
  const f = pkg.featured;
  return (
    <article className={`reveal relative flex flex-col rounded-[28px] p-7 sm:p-8 ${f ? "bg-white text-ink shadow-[0_0_0_2px_#E11D2E,0_30px_80px_-20px_rgba(225,29,46,.55)] lg:-my-4" : "border border-white/12 bg-ink-2 text-white"}`}>
      {f && (
        <span className="absolute -top-3.5 left-8 rounded-full bg-red px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-white">{t(locale, "bestValue")}</span>
      )}
      <h3 className="text-2xl font-bold leading-tight">{tx(pkg.name, locale)}</h3>
      <p className={`mt-2 text-[15px] leading-6 ${f ? "text-slate" : "text-steel"}`}>{tx(pkg.short, locale)}</p>

      <div className="mt-6 flex flex-wrap items-end gap-x-3 gap-y-1">
        <span className="font-display text-5xl font-bold tracking-tight">{fmtUSD(pkg.price)}</span>
        <span className={`pb-1.5 text-sm ${f ? "text-slate" : "text-steel"}`}>{t(locale, "oneTime")}</span>
      </div>
      {pkg.anchorValue && pkg.savings && (
        <p className="mt-2 text-sm">
          <span className="text-slate">{t(locale, "individualValue")}: </span>
          <s className="text-slate">{fmtUSD(pkg.anchorValue)}</s>
          <span className="ml-2 rounded-full bg-red/10 px-2.5 py-1 font-semibold text-red-deep">{t(locale, "youSave")} {fmtUSD(pkg.savings)}</span>
        </p>
      )}
      {pkg.crmLicense && (
        <p className={`mt-3 rounded-xl px-4 py-3 text-sm ${f ? "bg-mist text-slate" : "bg-white/5 text-white/80"}`}>
          + {t(locale, "crmLicense")}: <strong className={f ? "text-ink" : "text-white"}>{fmtUSD(pkg.crmLicense)}{t(locale, "perMonth")}</strong> ({t(locale, "billedSeparately")})
        </p>
      )}

      <TrackedLink
        event="select_package"
        params={{ package_id: pkg.id, package_type: "one_time", value: pkg.price, currency: "USD" }}
        href={`${href(locale, "/contact")}?package=${pkg.id}`}
        className={`btn mt-7 w-full ${f ? "btn-primary" : "btn-outline-light"}`}
      >
        {tx(pkg.cta, locale)} <Icon name="ArrowRight" size={17} strokeWidth={2.25} />
      </TrackedLink>

      <h4 className={`mb-3 mt-8 text-xs font-semibold uppercase tracking-[0.16em] ${f ? "text-slate" : "text-steel"}`}>{t(locale, "includes")}</h4>
      <ul className="grid gap-2.5">
        {(compact ? pkg.includes.slice(0, 5) : pkg.includes).map((x, i) => (
          <li key={i} className="flex gap-3 text-[15px] leading-6">
            <Icon name="Check" size={18} strokeWidth={2.5} className="mt-0.5 shrink-0 text-red" />
            <span className={i < (pkg.contains?.length ?? 0) ? "font-semibold" : ""}>{tx(x, locale)}</span>
          </li>
        ))}
      </ul>
      {!compact && pkg.notIncluded.length > 0 && (
        <>
          <h4 className={`mb-3 mt-7 text-xs font-semibold uppercase tracking-[0.16em] ${f ? "text-slate" : "text-steel"}`}>{t(locale, "notIncluded")}</h4>
          <ul className={`grid gap-2 text-sm ${f ? "text-slate" : "text-steel"}`}>
            {pkg.notIncluded.map((x, i) => (
              <li key={i} className="flex gap-3"><Icon name="X" size={16} className="mt-0.5 shrink-0" />{tx(x, locale)}</li>
            ))}
          </ul>
        </>
      )}
    </article>
  );
}
