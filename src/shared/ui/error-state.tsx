import { Alert, Stack, Text, Title } from "@mantine/core";
import { IconAlertCircle } from "@tabler/icons-react";
import type { ReactNode } from "react";

type ErrorStateProps = {
  action?: ReactNode;
  description: string;
  title: string;
};

export function ErrorState({ action, description, title }: ErrorStateProps) {
  return (
    <Alert color="red" icon={<IconAlertCircle size={18} />} radius="lg" variant="light">
      <Stack gap={4}>
        <Title order={5}>{title}</Title>
        <Text size="sm">{description}</Text>
        {action}
      </Stack>
    </Alert>
  );
}
