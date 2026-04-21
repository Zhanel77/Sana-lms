"use client";

import { Center, Stack } from "@mantine/core";
<<<<<<< HEAD
import { signIn } from "next-auth/react";
import { useState } from "react";
=======
>>>>>>> feat/contracts-suppliers-actions

import { AppButton } from "@/shared/ui/app-button";

export default function HomePage() {
<<<<<<< HEAD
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
=======
  return (
    <Center mih="100dvh">
      <Stack align="center">
        <AppButton onClick={() => undefined}>авторизация</AppButton>
>>>>>>> feat/contracts-suppliers-actions
      </Stack>
    </Center>
  );
}
