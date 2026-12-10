import type { Locale } from "@/content/types";
import type { Faq } from "@/content/services";
import { tx } from "@/lib/i18n";
import { Icon } from "@/components/ui/Icon";

/** Native <details>: works without JS and exposes full answers to crawlers. */
export function FaqList({ faqs, locale, dark }: { faqs: Faq[]; locale: Locale; dark?: boolean }) {
  return (
    <div className={`divide-y ${dark ? "divide-white/10 border-y border-white/10" : "divide-line border-y border-line"}`}>
      {faqs.map((f, i) => (
        <details key={i} className="group py-1">
          <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-6 py-4 text-left text-lg font-semibold [&::-webkit-details-marker]:hidden">
            <span>{tx(f.q, locale)}</span>
            <span className={`grid h-9 w-9 shrink-0 place-items-center rounded-full border transition group-open:rotate-45 group-open:border-red group-open:bg-red group-open:text-white ${dark ? "border-white/20" : "border-line"}`}>
              <Icon name="Plus" size={18} />
            </span>
          </summary>
          <p className={`max-w-3xl pb-5 pr-12 leading-7 ${dark ? "text-steel" : "text-slate"}`}>{tx(f.a, locale)}</p>
        </details>
      ))}
    </div>
  );
}
