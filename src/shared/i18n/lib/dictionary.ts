import ruDictionary from "@/shared/i18n/dictionaries/ru";
<<<<<<< HEAD
import {
  defaultLocale,
  supportedLocales,
  type Locale,
} from "@/shared/i18n/config/locales";
=======
import { defaultLocale, supportedLocales, type Locale } from "@/shared/i18n/config/locales";
>>>>>>> feat/contracts-suppliers-actions

type DeepDictionaryShape<T> = {
  [Key in keyof T]: T[Key] extends string
    ? string
    : T[Key] extends Record<string, unknown>
      ? DeepDictionaryShape<T[Key]>
      : T[Key];
};

export type Dictionary = DeepDictionaryShape<typeof ruDictionary>;

const dictionaryLoaders: Record<Locale, () => Promise<Dictionary>> = {
  ru: () => import("@/shared/i18n/dictionaries/ru").then((module) => module.default),
  kk: () => import("@/shared/i18n/dictionaries/kk").then((module) => module.default),
};

export function isLocale(value: string | null | undefined): value is Locale {
  if (!value) {
    return false;
  }

  return supportedLocales.includes(value as Locale);
}

export function ensureLocale(value: string | null | undefined): Locale {
  return isLocale(value) ? value : defaultLocale;
}

export async function getDictionary(locale: Locale): Promise<Dictionary> {
  return dictionaryLoaders[locale]();
}
