import type { Dictionary } from "@/shared/i18n/lib/dictionary";

export type TranslationValues = Record<string, string | number>;

function interpolate(input: string, values?: TranslationValues): string {
  if (!values) {
    return input;
  }

  return Object.entries(values).reduce((result, [key, value]) => {
    return result.replaceAll(`{{${key}}}`, String(value));
  }, input);
}

export function translate(
  dictionary: Dictionary,
  key: string,
  values?: TranslationValues,
): string {
  const resolved = key.split(".").reduce<unknown>((current, part) => {
    if (!current || typeof current !== "object") {
      return undefined;
    }

    return (current as Record<string, unknown>)[part];
  }, dictionary);

  if (typeof resolved !== "string") {
    return key;
  }

  return interpolate(resolved, values);
}
