export const locales = ["en", "es"] as const;

export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "en";

export const localeNames: Record<Locale, string> = { en: "English", es: "Español" };

export const ogLocales: Record<Locale, string> = { en: "en_US", es: "es_ES" };

export function isLocale(value: string | undefined): value is Locale {
  return locales.some((locale) => locale === value);
}

export function localeParams() {
  return locales.map((locale) => ({ params: { locale } }));
}
