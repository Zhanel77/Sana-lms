import { Button, Card, Paper, createTheme, rem } from "@mantine/core";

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
  fontFamily: "var(--font-manrope), sans-serif",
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
    fontFamily: "var(--font-manrope), sans-serif",
    sizes: {
      h1: {
        fontSize: rem(36),
        lineHeight: "1.1",
        fontWeight: "700",
      },
      h2: {
        fontSize: rem(30),
        lineHeight: "1.15",
        fontWeight: "700",
      },
      h3: {
        fontSize: rem(24),
        lineHeight: "1.2",
        fontWeight: "700",
      },
    },
  },
  components: {
    Button: Button.extend({
      defaultProps: {
        radius: "md",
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
  },
});
