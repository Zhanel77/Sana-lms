"use client";

import { Stack } from "@mantine/core";
import { signIn } from "next-auth/react";
import { useState } from "react";

import { useTranslation } from "@/shared/i18n/hooks/use-translation";
import { AppButton } from "@/shared/ui/app-button";

export function LoginForm() {
  const { t } = useTranslation("auth");
  const [loading, setLoading] = useState(false);

  const handleKeycloakLogin = async () => {
    try {
      setLoading(true);
      await signIn("keycloak", { callbackUrl: "/" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Stack>
      <AppButton loading={loading} onClick={handleKeycloakLogin}>
        {t("login.submit")}
      </AppButton>
    </Stack>
  );
}

