import { Paper, Stack, Text, ThemeIcon, Title } from "@mantine/core";
import { IconInbox } from "@tabler/icons-react";
import type { ReactNode } from "react";

type EmptyStateProps = {
  action?: ReactNode;
  description: string;
  title: string;
};

export function EmptyState({ action, description, title }: EmptyStateProps) {
  return (
    <Paper>
      <Stack align="center" gap="sm" py="xl">
        <ThemeIcon color="primary" radius="xl" size={52} variant="light">
          <IconInbox size={24} />
        </ThemeIcon>
        <Title order={4}>{title}</Title>
        <Text c="dimmed" maw={460} ta="center">
          {description}
        </Text>
        {action}
      </Stack>
    </Paper>
  );
}
