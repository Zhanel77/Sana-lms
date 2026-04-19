"use client";

import { create } from "zustand";

import { defaultLocale, type Locale } from "@/shared/i18n/config/locales";

type I18nState = {
  locale: Locale;
  setLocale: (locale: Locale) => void;
};

export const useI18nStore = create<I18nState>((set) => ({
  locale: defaultLocale,
  setLocale: (locale) => set({ locale }),
}));
