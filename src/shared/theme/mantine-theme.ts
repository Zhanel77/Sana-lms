import { Button, Card, NavLink, Paper, createTheme, rem } from "@mantine/core";

import {
  errorColors,
  infoColors,
  inkColors,
  primaryColors,
  sandColors,
  semanticColors,
  successColors,
  warningColors,
} from "./tokens";

export const mantineTheme = createTheme({
  black: semanticColors.textBlack,
  primaryColor: "primary",
  primaryShade: { dark: 8, light: 7 },
  fontFamily: "var(--font-roboto), sans-serif",
  fontFamilyMonospace: "var(--font-ibm-plex-mono), monospace",
  defaultRadius: "md",
  colors: {
    brand: primaryColors,
    error: errorColors,
    info: infoColors,
    ink: inkColors,
    primary: primaryColors,
    sand: sandColors,
    success: successColors,
    warning: warningColors,
  },
  other: {
    semanticColors,
  },
  spacing: {
    xs: rem(10),
    sm: rem(14),
    md: rem(18),
    lg: rem(24),
    xl: rem(32),
  },
  radius: {
    sm: rem(10),
    md: rem(16),
    lg: rem(24),
    xl: rem(32),
  },
  headings: {
    fontFamily: "var(--font-roboto), sans-serif",
    sizes: {
      h1: { fontSize: rem(24), lineHeight: "1.3", fontWeight: "700" },
      h2: { fontSize: rem(18), lineHeight: "1.4", fontWeight: "700" },
      h3: { fontSize: rem(16), lineHeight: "1.4", fontWeight: "700" },
    },
  },
  components: {
    Button: Button.extend({
      defaultProps: {
        radius: "sm",
        size: "md",
      },
    }),
    Card: Card.extend({
      defaultProps: {
        padding: "lg",
        radius: "lg",
        withBorder: true,
      },
    }),
    Paper: Paper.extend({
      defaultProps: {
        p: "lg",
        radius: "lg",
        withBorder: true,
      },
    }),
    NavLink: NavLink.extend({
      styles: {
        root: {
          borderRadius: rem(8),
          fontFamily: "var(--font-roboto), sans-serif",
          fontSize: rem(14),
          fontWeight: 500,
        },
      },
    }),
  },
});
