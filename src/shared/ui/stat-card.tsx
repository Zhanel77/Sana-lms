import { Group, Paper, Stack, Text, ThemeIcon } from "@mantine/core";
import type { TablerIcon } from "@tabler/icons-react";

type StatCardProps = {
  description: string;
  icon: TablerIcon;
  title: string;
  value: string;
};

export function StatCard({ description, icon: Icon, title, value }: StatCardProps) {
  return (
    <Paper>
      <Group align="flex-start" justify="space-between">
        <Stack gap={6}>
          <Text c="dimmed" fw={600} size="sm">
            {title}
          </Text>
          <Text fw={700} size="2rem">
            {value}
          </Text>
          <Text c="dimmed" size="sm">
            {description}
          </Text>
        </Stack>
        <ThemeIcon color="primary" radius="xl" size={48} variant="light">
          <Icon size={22} />
        </ThemeIcon>
      </Group>
    </Paper>
  );
}
