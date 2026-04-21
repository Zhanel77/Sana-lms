import "@mantine/core/styles.css";
import "@mantine/notifications/styles.css";
import "@/shared/style/globals.scss";

import { ColorSchemeScript } from "@mantine/core";
import type { Metadata } from "next";
import { IBM_Plex_Mono, Manrope } from "next/font/google";
import type { ReactNode } from "react";

import { appConfig } from "@/shared/config/app-config";
import { getDictionary } from "@/shared/i18n/lib/dictionary";
import { getRequestLocale } from "@/shared/i18n/lib/request-locale";
import { AppProviders } from "@/shared/providers/app-providers";
import { AppShellLayout } from "@/shared/ui/app-shell-layout";

const manrope = Manrope({
  subsets: ["latin", "cyrillic"],
  variable: "--font-manrope",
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

<<<<<<< HEAD
export default async function RootLayout({ children }: { children: ReactNode }) {
=======
export default async function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
>>>>>>> feat/contracts-suppliers-actions
  const locale = await getRequestLocale();
  const dictionary = await getDictionary(locale);

  return (
    <html
      className={`${manrope.variable} ${ibmPlexMono.variable}`}
      lang={locale}
      suppressHydrationWarning
    >
      <head>
        <ColorSchemeScript defaultColorScheme="light" />
      </head>
      <body>
        <AppProviders initialDictionary={dictionary} initialLocale={locale}>
          <AppShellLayout>{children}</AppShellLayout>
        </AppProviders>
      </body>
    </html>
  );
}
