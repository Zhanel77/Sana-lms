import { defaultLocale, supportedLocales } from "@/shared/i18n/config/locales";

export const appConfig = {
  name: "Sana Platform",
  shortName: "Sana",
  description: "Enterprise learning platform frontend foundation.",
  defaultLocale,
  supportedLocales,
} as const;
