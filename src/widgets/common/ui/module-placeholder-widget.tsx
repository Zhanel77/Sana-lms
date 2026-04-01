import { List, ListItem, Paper, Stack, Text, ThemeIcon } from "@mantine/core";
import { IconCheck, IconTemplate } from "@tabler/icons-react";
import type { ReactNode } from "react";

import { PageHeader } from "@/shared/ui/page-header";

type ModulePlaceholderWidgetProps = {
  actions?: ReactNode;
  bullets?: string[];
  description: string;
  eyebrow?: string;
  title: string;
};

export function ModulePlaceholderWidget({
  actions,
  bullets = [],
  description,
  eyebrow,
  title,
}: ModulePlaceholderWidgetProps) {
  return (
    <Stack gap="lg">
      <PageHeader
        actions={actions}
        description={description}
        documentTitle={title}
        eyebrow={eyebrow}
        title={title}
      />
      <Paper>
        <Stack gap="md">
          <ThemeIcon color="brand" radius="xl" size={48} variant="light">
            <IconTemplate size={22} />
          </ThemeIcon>
          <Text c="dimmed">{description}</Text>
          {bullets.length > 0 ? (
            <List
              icon={
                <ThemeIcon color="brand" radius="xl" size={22} variant="light">
                  <IconCheck size={14} />
                </ThemeIcon>
              }
              spacing="sm"
            >
              {bullets.map((bullet) => (
                <ListItem key={bullet}>{bullet}</ListItem>
              ))}
            </List>
          ) : null}
        </Stack>
      </Paper>
    </Stack>
  );
}
