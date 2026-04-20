import "@mantine/core/styles.css";
import "@mantine/notifications/styles.css";
import "@/shared/style/globals.scss";

import { ColorSchemeScript } from "@mantine/core";
import type { Metadata } from "next";
import { IBM_Plex_Mono, Manrope, Roboto } from "next/font/google";
import type { ReactNode } from "react";

import { appConfig } from "@/shared/config/app-config";
import { getDictionary } from "@/shared/i18n/lib/dictionary";
import { getRequestLocale } from "@/shared/i18n/lib/request-locale";
import { AppProviders } from "@/shared/providers/app-providers";

const manrope = Manrope({
  subsets: ["latin", "cyrillic"],
  variable: "--font-manrope",
});

const roboto = Roboto({
  subsets: ["latin", "cyrillic"],
  variable: "--font-roboto",
  weight: ["400", "500", "700"],
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin", "cyrillic"],
  variable: "--font-ibm-plex-mono",
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  description: appConfig.description,
  title: appConfig.name,
};

export default async function RootLayout({ children }: { children: ReactNode }) {
  const locale = await getRequestLocale();
  const dictionary = await getDictionary(locale);

  return (
    <html
      className={`${roboto.variable} ${manrope.variable} ${ibmPlexMono.variable}`}
      lang={locale}
      suppressHydrationWarning
    >
      <head>
        <ColorSchemeScript defaultColorScheme="light" />
      </head>
      <body style={{ fontFamily: "var(--font-roboto), sans-serif" }}>
        <AppProviders initialDictionary={dictionary} initialLocale={locale}>
          {children}
        </AppProviders>
      </body>
    </html>
  );
}
