import type { Locale } from "@/shared/i18n/config/locales";

const intlLocaleMap: Record<Locale, string> = {
  ru: "ru-RU",
  kk: "kk-KZ",
};

export function formatDate(value: string, locale: Locale): string {
  return new Intl.DateTimeFormat(intlLocaleMap[locale], {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(new Date(value));
}
