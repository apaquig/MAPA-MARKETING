import type { Metadata } from "next";
import Link from "next/link";
import { blogPosts } from "@/content/blog";
import { href, t, tx } from "@/lib/i18n";
import { getLocale, type LocaleParams } from "@/lib/page";
import { buildMetadata } from "@/lib/seo";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { Icon } from "@/components/ui/Icon";
import { CtaBand } from "@/components/home/CtaBand";

export async function generateMetadata({ params }: LocaleParams): Promise<Metadata> {
  const locale = await getLocale(params);
  return buildMetadata({ locale, path: "/blog", title: t(locale, "blog.title"), description: t(locale, "blog.sub") });
}

export default async function BlogPage({ params }: LocaleParams) {
  const locale = await getLocale(params);
  return (
    <>
      <PageHero locale={locale} crumbs={[{ name: t(locale, "blog.title"), path: href(locale, "/blog") }]} title={t(locale, "blog.title")} sub={t(locale, "blog.sub")} />
      <Section>
        <ul className="grid gap-6 md:grid-cols-2">
          {blogPosts.map((p) => (
            <li key={p.slug} className="reveal">
              <Link href={href(locale, `/blog/${p.slug}`)} className="group flex h-full flex-col rounded-3xl border border-line p-8 transition hover:border-ink hover:shadow-xl">
                <time dateTime={p.published} className="text-sm font-semibold text-red-deep">{p.published}</time>
                <h2 className="mt-3 text-2xl font-bold leading-snug">{tx(p.title, locale)}</h2>
                <p className="mt-3 flex-1 leading-7 text-slate">{tx(p.excerpt, locale)}</p>
                <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold">{t(locale, "readMore")} · {p.readMinutes} {t(locale, "minRead")} <Icon name="ArrowRight" size={15} strokeWidth={2.25} className="transition group-hover:translate-x-1" /></span>
              </Link>
            </li>
          ))}
        </ul>
      </Section>
      <CtaBand locale={locale} />
    </>
  );
}
