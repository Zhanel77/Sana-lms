import { Box, Container, Group, Paper, Stack, Text, Title } from "@mantine/core";
import type { ReactNode } from "react";

import { LocaleSwitcher } from "@/shared/ui/locale-switcher";

type PublicShellProps = {
  children: ReactNode;
  subtitle: string;
  title: string;
};

export function PublicShell({ children, subtitle, title }: PublicShellProps) {
  return (
    <Box className="sana-auth-shell">
      <Container py="xl" size="lg">
        <Group justify="flex-end" mb="xl">
          <LocaleSwitcher />
        </Group>
        <div className="sana-auth-grid">
          <Stack className="sana-auth-intro" gap="lg">
            <Text c="brand.2" fw={700} tt="uppercase">
              Sana Platform
            </Text>
            <Title order={1}>{title}</Title>
            <Text c="dimmed" maw={480}>
              {subtitle}
            </Text>
          </Stack>
          <Paper className="sana-auth-card" shadow="md">
            {children}
          </Paper>
        </div>
      </Container>
    </Box>
  );
}
