"use client";

import { Center, Stack } from "@mantine/core";
import { signIn } from "next-auth/react";
import { useState } from "react";

import { AppButton } from "@/shared/ui/app-button";

export default function HomePage() {
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    setLoading(true);
    await signIn("keycloak", { callbackUrl: "/organizations" });
  };

  return (
    <Center mih="100dvh">
      <Stack align="center">
        <AppButton loading={loading} onClick={handleLogin}>
          Авторизация
        </AppButton>
      </Stack>
    </Center>
  );
}
