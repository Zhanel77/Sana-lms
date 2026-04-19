"use client";

import { useCallback } from "react";

import type { Dictionary } from "@/shared/i18n/lib/dictionary";
import type { TranslationValues } from "@/shared/i18n/lib/translate";
import { useI18nContext } from "@/shared/i18n/provider/i18n-provider";

type Namespace = keyof Dictionary;

export function useTranslation(namespace?: Namespace) {
  const context = useI18nContext();

  const t = useCallback(
    (key: string, values?: TranslationValues) =>
      context.t(namespace ? `${String(namespace)}.${key}` : key, values),
    [context, namespace],
  );

  return {
    ...context,
    t,
  };
}
