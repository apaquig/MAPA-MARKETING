import type { Locale } from "@/content/types";
import { monthlyPlans, fmtUSD } from "@/content/packages";
import { t, tx } from "@/lib/i18n";
import { Icon } from "@/components/ui/Icon";

export function CompareTable({ locale }: { locale: Locale }) {
  const yes = <><Icon name="Check" size={18} strokeWidth={2.5} className="mx-auto text-red" /><span className="sr-only">{t(locale, "yes")}</span></>;
  const no = <span aria-label="—" className="text-steel">—</span>;
  const rows: { label: string; vals: React.ReactNode[] }[] = [
    { label: t(locale, "monthly.platforms"), vals: monthlyPlans.map((p) => `${t(locale, "monthly.upTo")} ${p.platforms}`) },
    { label: t(locale, "monthly.posts"), vals: monthlyPlans.map((p) => p.content.posts) },
    { label: t(locale, "monthly.reels"), vals: monthlyPlans.map((p) => p.content.reels) },
    { label: t(locale, "monthly.stories"), vals: monthlyPlans.map((p) => p.content.stories) },
    { label: t(locale, "monthly.campaigns"), vals: monthlyPlans.map((p) => (p.metaCampaigns ? `${t(locale, "monthly.upTo")} ${p.metaCampaigns}` : no)) },
    { label: t(locale, "monthly.gbp"), vals: monthlyPlans.map((p) => (p.includesGbp ? yes : no)) },
    { label: t(locale, "monthly.maintenance"), vals: monthlyPlans.map((p) => (p.includesWebMaintenance ? yes : no)) },
  ];
  return (
    <div className="reveal mt-16 overflow-x-auto rounded-3xl border border-line bg-white">
      <table className="w-full min-w-[640px] text-left text-[15px]">
        <caption className="p-5 text-left font-display text-xl font-bold">{t(locale, "monthly.compare")}</caption>
        <thead>
          <tr className="border-y border-line bg-mist">
            <th scope="col" className="px-5 py-4 font-semibold"><span className="sr-only">Feature</span></th>
            {monthlyPlans.map((p) => (
              <th key={p.id} scope="col" className="px-5 py-4 text-center">
                <span className="block font-display text-base font-bold">{tx(p.name, locale)}</span>
                <span className="text-sm font-normal text-slate">{fmtUSD(p.price)}{t(locale, "perMonth")}</span>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.label} className="border-b border-line last:border-0">
              <th scope="row" className="px-5 py-4 font-medium">{r.label}</th>
              {r.vals.map((v, i) => <td key={i} className="px-5 py-4 text-center font-semibold">{v}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
