"use client";

import {
  createContext,
  startTransition,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

<<<<<<< HEAD
import {
  localeLabels,
  supportedLocales,
  type Locale,
} from "@/shared/i18n/config/locales";
=======
import { localeLabels, supportedLocales, type Locale } from "@/shared/i18n/config/locales";
>>>>>>> feat/contracts-suppliers-actions
import { getDictionary, type Dictionary } from "@/shared/i18n/lib/dictionary";
import { translate, type TranslationValues } from "@/shared/i18n/lib/translate";
import { useI18nStore } from "@/shared/store/i18n-store";

type I18nContextValue = {
  dictionary: Dictionary;
  isChanging: boolean;
  locale: Locale;
  localeLabels: Record<Locale, string>;
  locales: typeof supportedLocales;
  setLocale: (nextLocale: Locale) => Promise<void>;
  t: (key: string, values?: TranslationValues) => string;
};

const I18nContext = createContext<I18nContextValue | null>(null);

type I18nProviderProps = {
  children: ReactNode;
  initialDictionary: Dictionary;
  initialLocale: Locale;
};

export function I18nProvider({
  children,
  initialDictionary,
  initialLocale,
}: I18nProviderProps) {
  const storedLocale = useI18nStore((state) => state.locale);
  const setStoredLocale = useI18nStore((state) => state.setLocale);

  const [locale, setLocaleState] = useState<Locale>(storedLocale ?? initialLocale);
  const [dictionary, setDictionary] = useState<Dictionary>(initialDictionary);
  const [isChanging, setIsChanging] = useState(false);

  useEffect(() => {
    setStoredLocale(initialLocale);
  }, [initialLocale, setStoredLocale]);

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  const t = useCallback(
    (key: string, values?: TranslationValues) => translate(dictionary, key, values),
    [dictionary],
  );

  const setLocale = useCallback(
    async (nextLocale: Locale) => {
      if (nextLocale === locale) {
        return;
      }

      setIsChanging(true);
      const nextDictionary = await getDictionary(nextLocale);

      startTransition(() => {
        setLocaleState(nextLocale);
        setDictionary(nextDictionary);
        setStoredLocale(nextLocale);
        document.cookie = `locale=${nextLocale}; path=/; max-age=31536000`;
      });

      setIsChanging(false);
    },
    [locale, setStoredLocale],
  );

  const value = useMemo<I18nContextValue>(
    () => ({
      dictionary,
      isChanging,
      locale,
      localeLabels,
      locales: supportedLocales,
      setLocale,
      t,
    }),
    [dictionary, isChanging, locale, setLocale, t],
  );

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18nContext(): I18nContextValue {
  const context = useContext(I18nContext);

  if (!context) {
    throw new Error("useI18nContext must be used inside I18nProvider.");
  }

  return context;
}
