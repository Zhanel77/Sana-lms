import { Button, Card, Paper, createTheme, rem } from "@mantine/core";

export const mantineTheme = createTheme({
  primaryColor: "brand",
  fontFamily: "var(--font-manrope), sans-serif",
  fontFamilyMonospace: "var(--font-ibm-plex-mono), monospace",
  defaultRadius: "md",
  colors: {
    brand: [
      "#edf8f7",
      "#d2efea",
      "#a6ddd3",
      "#77cabd",
      "#53b9a9",
      "#3daf9f",
      "#2d9789",
      "#23786d",
      "#1b5952",
      "#113b37",
    ],
    ink: [
      "#f2f5f9",
      "#e3e9f2",
      "#c3cfdf",
      "#9eaec5",
      "#7f93af",
      "#6c829f",
      "#5f7693",
      "#4d6177",
      "#415264",
      "#364553",
    ],
    sand: [
      "#fff7ec",
      "#ffefd8",
      "#f8dbb2",
      "#f0c588",
      "#eab465",
      "#e7a44d",
      "#cf8d3b",
      "#a47130",
      "#795425",
      "#50371a",
    ],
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
