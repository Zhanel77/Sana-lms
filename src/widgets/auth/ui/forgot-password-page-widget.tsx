"use client";

import { Anchor, Stack, Text, Title } from "@mantine/core";
import Link from "next/link";

import { ForgotPasswordForm } from "@/features/auth/forgot-password-form/ui/forgot-password-form";
import { useTranslation } from "@/shared/i18n/hooks/use-translation";

export function ForgotPasswordPageWidget() {
  const { t } = useTranslation("auth");
  const common = useTranslation("common");

  return (
    <Stack gap="lg">
      <Stack gap={4}>
        <Title order={2}>{t("forgotPassword.title")}</Title>
        <Text c="dimmed">{t("forgotPassword.subtitle")}</Text>
      </Stack>
      <ForgotPasswordForm />
      <Anchor component={Link} href="/login">
        {common.t("actions.back")}
      </Anchor>
    </Stack>
  );
}
