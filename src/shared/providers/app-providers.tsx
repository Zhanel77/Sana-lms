"use client";

import { MantineProvider } from "@mantine/core";
import { Notifications } from "@mantine/notifications";
import { QueryClientProvider } from "@tanstack/react-query";
<<<<<<< HEAD
import { SessionProvider } from "next-auth/react";
import type { ReactNode } from "react";
import { useState } from "react";
=======
import { useState } from "react";
import type { ReactNode } from "react";
>>>>>>> feat/contracts-suppliers-actions

import { createQueryClient } from "@/shared/api/query-client";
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
  const [queryClient] = useState(createQueryClient);

  return (
<<<<<<< HEAD
    <SessionProvider>
      <MantineProvider defaultColorScheme="light" theme={mantineTheme}>
        <QueryClientProvider client={queryClient}>
          <I18nProvider
            initialDictionary={initialDictionary}
            initialLocale={initialLocale}
          >
            <Notifications position="top-right" />
            {children}
          </I18nProvider>
        </QueryClientProvider>
      </MantineProvider>
    </SessionProvider>
=======
    <MantineProvider defaultColorScheme="light" theme={mantineTheme}>
      <QueryClientProvider client={queryClient}>
        <I18nProvider
          initialDictionary={initialDictionary}
          initialLocale={initialLocale}
        >
          <Notifications position="top-right" />
          {children}
        </I18nProvider>
      </QueryClientProvider>
    </MantineProvider>
>>>>>>> feat/contracts-suppliers-actions
  );
}
