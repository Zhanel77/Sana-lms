"use client";

import { Center, Stack } from "@mantine/core";

import { AppButton } from "@/shared/ui/app-button";

export default function HomePage() {
  return (
    <Center mih="100dvh">
      <Stack align="center">
        <AppButton onClick={() => undefined}>авторизация</AppButton>
      </Stack>
    </Center>
  );
}
