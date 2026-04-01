"use client";

import { Card, Stack, Text, Title } from "@mantine/core";
import { IconPlayerPlay } from "@tabler/icons-react";

import { useTranslation } from "@/shared/i18n/hooks/use-translation";

export function VideoPlayerPlaceholder() {
  const common = useTranslation("common");

  return (
    <Card>
      <Stack gap="sm">
        <IconPlayerPlay size={24} />
        <Title order={4}>{common.t("special.videoTitle")}</Title>
        <Text c="dimmed">{common.t("special.videoDescription")}</Text>
      </Stack>
    </Card>
  );
}
