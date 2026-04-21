import { cookies, headers } from "next/headers";

<<<<<<< HEAD
import {
  defaultLocale,
  supportedLocales,
  type Locale,
} from "@/shared/i18n/config/locales";
=======
import { defaultLocale, supportedLocales, type Locale } from "@/shared/i18n/config/locales";
>>>>>>> feat/contracts-suppliers-actions
import { isLocale } from "@/shared/i18n/lib/dictionary";

function detectLocaleFromHeader(headerValue: string | null): Locale {
  if (!headerValue) {
    return defaultLocale;
  }

  const candidates = headerValue
    .split(",")
    .map((item) => item.trim().split(";")[0]?.toLowerCase())
    .filter(Boolean)
    .flatMap((item) => [item as string, item?.split("-")[0] as string]);

  const matched = candidates.find((candidate) =>
    supportedLocales.includes(candidate as Locale),
  );

  return (matched as Locale | undefined) ?? defaultLocale;
}

export async function getRequestLocale(): Promise<Locale> {
  const cookieStore = await cookies();
  const localeFromCookie = cookieStore.get("locale")?.value;

  if (isLocale(localeFromCookie)) {
    return localeFromCookie;
  }

  const headerStore = await headers();
  return detectLocaleFromHeader(headerStore.get("accept-language"));
}
