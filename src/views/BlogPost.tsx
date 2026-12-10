import { getPost } from "@/content/blog";
import { getService } from "@/content/services";
import { href, t, tx } from "@/lib/i18n";
import type { Locale } from "@/content/types";
import { buildMetadata, type PageMeta } from "@/lib/seo";
import { articleSchema } from "@/lib/schema";
import { JsonLd } from "@/components/seo/JsonLd";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { ButtonLink } from "@/components/ui/Button";
import { CtaBand } from "@/components/home/CtaBand";



export function meta(locale: Locale, slug: string): PageMeta | null {
  const p = getPost(slug);
  if (!p) return null;
  return buildMetadata({ locale, path: `/blog/${p.slug}`, title: tx(p.title, locale), description: tx(p.excerpt, locale), type: "article", publishedTime: p.published, modifiedTime: p.updated });
}

export default function PostPage({ locale, slug }: { locale: Locale; slug: string }) {
  const p = getPost(slug);
  if (!p) return null;
  const svc = getService(p.related.service);

  return (
    <>
      <JsonLd data={articleSchema(p, locale)} />
      <PageHero locale={locale} crumbs={[{ name: t(locale, "blog.title"), path: href(locale, "/blog") }, { name: tx(p.title, locale), path: href(locale, `/blog/${p.slug}`) }]} title={tx(p.title, locale)} sub={tx(p.excerpt, locale)} />
      <Section>
        <article className="mx-auto max-w-3xl">
          <p className="mb-10 text-sm text-slate">
            {t(locale, "by")} <strong className="text-ink">{p.author.name}</strong> · <time dateTime={p.published}>{p.published}</time> · {t(locale, "updated")} <time dateTime={p.updated}>{p.updated}</time> · {p.readMinutes} {t(locale, "minRead")}
          </p>
          <div className="prose-mapa">
            {p.sections.map((s, i) => (
              <section key={i}>
                <h2>{tx(s.h, locale)}</h2>
                {s.p.map((x, k) => <p key={k}>{tx(x, locale)}</p>)}
              </section>
            ))}
          </div>
          {svc && (
            <div className="mt-12 rounded-3xl bg-ink p-8 text-white on-dark">
              <p className="font-display text-xl font-bold">{tx(svc.name, locale)}</p>
              <p className="mt-2 text-steel">{tx(svc.tagline, locale)}</p>
              <div className="mt-5"><ButtonLink href={href(locale, `/services/${svc.slug}`)}>{t(locale, "learnMore")}</ButtonLink></div>
            </div>
          )}
        </article>
      </Section>
      <CtaBand locale={locale} />
    </>
  );
}
