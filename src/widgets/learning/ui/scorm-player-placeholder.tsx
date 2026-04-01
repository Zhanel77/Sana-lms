"use client";

import { Card, Stack, Text, Title } from "@mantine/core";
import { IconPuzzle2 } from "@tabler/icons-react";

import { useTranslation } from "@/shared/i18n/hooks/use-translation";

export function ScormPlayerPlaceholder() {
  const common = useTranslation("common");

  return (
    <Card>
      <Stack gap="sm">
        <IconPuzzle2 size={24} />
        <Title order={4}>{common.t("special.scormTitle")}</Title>
        <Text c="dimmed">{common.t("special.scormDescription")}</Text>
      </Stack>
    </Card>
  );
}
