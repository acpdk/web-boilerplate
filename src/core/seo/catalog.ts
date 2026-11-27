import { siteName } from "#src/core/brand.ts";
import { legalPages, posts, translations } from "#src/core/content/entries.ts";
import { type Locale, locales } from "#src/core/i18n/locales.ts";
import { messages } from "#src/core/i18n/messages.ts";
import { type Alternates, alternatesFor, localePath } from "./urls.ts";

export type Section = "pages" | "blog" | "legal";

export interface CatalogEntry {
  section: Section;
  locale: Locale;
  path: string;
  title: string;
  description: string;
  alternates: Alternates;
  lastmod?: Date;
  markdown?: string;
  body?: string;
}

export async function catalog(): Promise<CatalogEntry[]> {
  const allPosts = await posts();
  const allLegal = await legalPages();
  const fixed = locales.flatMap((locale): CatalogEntry[] => {
    const t = messages(locale);
    const latest = allPosts.find((post) => post.locale === locale);
    return [
      {
        section: "pages",
        locale,
        path: localePath(locale),
        title: `${siteName} · ${t.product_hero_title}`,
        description: t.product_description,
        alternates: alternatesFor(locales, ""),
      },
      {
        section: "blog",
        locale,
        path: localePath(locale, "blog"),
        title: t.blog_title,
        description: t.blog_description,
        alternates: alternatesFor(locales, "blog"),
        ...(latest === undefined ? {} : { lastmod: latest.entry.data.updated ?? latest.entry.data.published }),
      },
      {
        section: "legal",
        locale,
        path: localePath(locale, "legal/notice"),
        title: t.legal_notice,
        description: t.notice_description,
        alternates: alternatesFor(locales, "legal/notice"),
      },
    ];
  });
  const blog = allPosts.map(
    ({ locale, slug, entry }): CatalogEntry => ({
      section: "blog",
      locale,
      path: localePath(locale, `blog/${slug}`),
      title: entry.data.title,
      description: entry.data.description,
      alternates: alternatesFor(translations(allPosts, slug), `blog/${slug}`),
      lastmod: entry.data.updated ?? entry.data.published,
      markdown: `/${locale}/blog/${slug}.md`,
      body: entry.body ?? "",
    }),
  );
  const legal = allLegal.map(
    ({ locale, slug, entry }): CatalogEntry => ({
      section: "legal",
      locale,
      path: localePath(locale, `legal/${slug}`),
      title: entry.data.title,
      description: entry.data.description,
      alternates: alternatesFor(translations(allLegal, slug), `legal/${slug}`),
      lastmod: entry.data.updated,
      markdown: `/${locale}/legal/${slug}.md`,
      body: entry.body ?? "",
    }),
  );
  return [...fixed, ...blog, ...legal];
}
