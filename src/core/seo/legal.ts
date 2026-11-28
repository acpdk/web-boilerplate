import { locales } from "#src/core/i18n/locales.ts";
import type { Messages } from "#src/core/i18n/messages.ts";
import { localePath } from "#src/core/seo/urls.ts";

export const legalLinks = [
  { slug: "notice", label: "legal_notice" },
  { slug: "privacy", label: "legal_privacy" },
  { slug: "cookies", label: "legal_cookies" },
  { slug: "terms", label: "legal_terms" },
  { slug: "accessibility", label: "legal_accessibility" },
] as const satisfies readonly { slug: string; label: keyof Messages }[];

// Legal pages are not for search engines or bots: every page is `noindex, nofollow`
// (meta tag and `X-Robots-Tag` in deploy/Caddyfile), none is in the sitemap or llms.txt,
// and robots.txt disallows these prefixes for every user agent.
export const legalPrefixes = locales.map((locale) => localePath(locale, "legal"));
