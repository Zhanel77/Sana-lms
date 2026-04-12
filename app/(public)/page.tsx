"use client";

import { Center, Stack, Text, Title } from "@mantine/core";
import { useRouter } from "next/navigation";

import { AppButton } from "@/shared/ui/app-button";

export default function PublicHomePage() {
  const router = useRouter();

  return (
    <Center mih="100dvh" px="md">
      <Stack align="center" gap="md" maw={560} ta="center">
        <Title order={1}>Sana Platform</Title>
        <Text c="dimmed">
          Public landing page for the frontend foundation.
        </Text>
        <AppButton onClick={() => router.push("/organizations")}>
          Open organizations demo
        </AppButton>
      </Stack>
    </Center>
  );
}
