import { en as productEn } from "#src/app/messages/en.ts";
import { es as productEs } from "#src/app/messages/es.ts";
import { en as coreEn } from "./en.ts";
import { es as coreEs } from "./es.ts";
import type { Locale } from "./locales.ts";

const catalogs = {
  en: { ...coreEn, ...productEn },
  es: { ...coreEs, ...productEs },
} satisfies Record<Locale, typeof coreEn & typeof productEn>;

export type Messages = (typeof catalogs)[Locale];

export function messages(locale: Locale): Messages {
  return catalogs[locale];
}

export function formatDate(locale: Locale, date: Date): string {
  return new Intl.DateTimeFormat(locale, { dateStyle: "long", timeZone: "UTC" }).format(date);
}
