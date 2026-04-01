"use client";

import { Anchor, Stack, Text, Title } from "@mantine/core";
import Link from "next/link";

import { LoginForm } from "@/features/auth/login-form/ui/login-form";
import { useTranslation } from "@/shared/i18n/hooks/use-translation";

export function LoginPageWidget() {
  const { t } = useTranslation("auth");

  return (
    <Stack gap="lg">
      <Stack gap={4}>
        <Title order={2}>{t("login.title")}</Title>
        <Text c="dimmed">{t("login.subtitle")}</Text>
      </Stack>
      <LoginForm />
      <Anchor component={Link} href="/forgot-password">
        {t("login.forgotPassword")}
      </Anchor>
    </Stack>
  );
}
