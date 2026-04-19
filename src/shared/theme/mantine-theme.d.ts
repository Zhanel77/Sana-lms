import "@mantine/core";

import type { semanticColors } from "./tokens";

type SemanticColors = typeof semanticColors;

declare module "@mantine/core" {
  export interface MantineThemeOther {
    semanticColors: SemanticColors;
  }
}
