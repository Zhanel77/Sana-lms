"use client";

import { Loader, Paper, Stack, Text } from "@mantine/core";

import { useTranslation } from "@/shared/i18n/hooks/use-translation";
import { PageHeader } from "@/shared/ui/page-header";

export function SsoCallbackStatus() {
  const { t } = useTranslation("auth");

  return (
    <Stack gap="lg">
      <PageHeader
        description={t("sso.subtitle")}
        documentTitle={t("sso.title")}
        title={t("sso.title")}
      />
      <Paper>
        <Stack align="center" gap="md" py="xl">
          <Loader color="brand" />
          <Text c="dimmed">{t("sso.progress")}</Text>
        </Stack>
      </Paper>
    </Stack>
  );
}
