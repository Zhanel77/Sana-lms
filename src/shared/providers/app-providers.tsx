"use client";

import { MantineProvider } from "@mantine/core";
import { Notifications } from "@mantine/notifications";
import { SessionProvider } from "next-auth/react";
import type { ReactNode } from "react";

import type { Locale } from "@/shared/i18n/config/locales";
import type { Dictionary } from "@/shared/i18n/lib/dictionary";
import { I18nProvider } from "@/shared/i18n/provider/i18n-provider";
import { mantineTheme } from "@/shared/theme/mantine-theme";

type AppProvidersProps = {
  children: ReactNode;
  initialDictionary: Dictionary;
  initialLocale: Locale;
};

export function AppProviders({
  children,
  initialDictionary,
  initialLocale,
}: AppProvidersProps) {
  return (
    <SessionProvider>
      <MantineProvider defaultColorScheme="light" theme={mantineTheme}>
        <I18nProvider
          initialDictionary={initialDictionary}
          initialLocale={initialLocale}
        >
          <Notifications position="top-right" />
          {children}
        </I18nProvider>
      </MantineProvider>
    </SessionProvider>
  );
}
