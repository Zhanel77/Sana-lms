import type { MantineColorsTuple } from "@mantine/core";

export const semanticColors = {
  error: "#FA5252",
  info: "#228BE6",
  link: "#4263EB",
  primary: "#364FC7",
  primaryActive: "#ECF4FF",
  primaryHover: "#213078",
  primaryMuted: "#DEE1FF",
  success: "#40C057",
  textBlack: "#000000",
  textMuted: "#475569",
  warning: "#FD7E14",
} as const;

export const primaryColors: MantineColorsTuple = [
  "#F1F3FF",
  semanticColors.primaryMuted,
  "#C7CEFF",
  "#AAB5FF",
  "#8193FF",
  "#5E77F5",
  semanticColors.link,
  semanticColors.primary,
  semanticColors.primaryHover,
  "#17214F",
];

export const errorColors: MantineColorsTuple = [
  "#FFF5F5",
  "#FFE3E3",
  "#FFC9C9",
  "#FFA8A8",
  "#FF8787",
  "#FF6B6B",
  semanticColors.error,
  "#F03E3E",
  "#E03131",
  "#C92A2A",
];

export const warningColors: MantineColorsTuple = [
  "#FFF4E6",
  "#FFE8CC",
  "#FFD8A8",
  "#FFC078",
  "#FFA94D",
  "#FF922B",
  semanticColors.warning,
  "#F76707",
  "#E8590C",
  "#D9480F",
];

export const successColors: MantineColorsTuple = [
  "#EBFBEE",
  "#D3F9D8",
  "#B2F2BB",
  "#8CE99A",
  "#69DB7C",
  "#51CF66",
  semanticColors.success,
  "#37B24D",
  "#2F9E44",
  "#2B8A3E",
];

export const infoColors: MantineColorsTuple = [
  "#E7F5FF",
  "#D0EBFF",
  "#A5D8FF",
  "#74C0FC",
  "#4DABF7",
  "#339AF0",
  semanticColors.info,
  "#1C7ED6",
  "#1971C2",
  "#1864AB",
];

export const inkColors: MantineColorsTuple = [
  "#F2F5F9",
  "#E3E9F2",
  "#C3CFDF",
  "#9EAEC5",
  "#7F93AF",
  "#6C829F",
  "#5F7693",
  "#4D6177",
  "#415264",
  "#364553",
];

export const sandColors: MantineColorsTuple = [
  "#FFF7EC",
  "#FFEFD8",
  "#F8DBB2",
  "#F0C588",
  "#EAB465",
  "#E7A44D",
  "#CF8D3B",
  "#A47130",
  "#795425",
  "#50371A",
];
