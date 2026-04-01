import type { Locale } from "@/shared/i18n/config/locales";

const intlLocaleMap: Record<Locale, string> = {
  ru: "ru-RU",
  kk: "kk-KZ",
};

export function formatCurrency(amount: number, locale: Locale): string {
  return new Intl.NumberFormat(intlLocaleMap[locale], {
    style: "currency",
    currency: "KZT",
    maximumFractionDigits: 0,
  }).format(amount);
}
