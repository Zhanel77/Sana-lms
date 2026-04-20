"use client";

import { Group, Stack, Text, Title } from "@mantine/core";
import { useEffect } from "react";
import type { CSSProperties } from "react";
import type { ReactNode } from "react";

import { appConfig } from "@/shared/config/app-config";

type PageHeaderProps = {
  actions?: ReactNode;
  description?: string;
  documentTitle?: string;
  eyebrow?: string;
  title: string;
  titleStyle?: CSSProperties;
};

export function PageHeader({
  actions,
  description,
  documentTitle,
  eyebrow,
  title,
  titleStyle,
}: PageHeaderProps) {
  useEffect(() => {
    if (documentTitle) {
      document.title = `${documentTitle} | ${appConfig.name}`;
    }
  }, [documentTitle]);

  return (
    <Group align="flex-start" justify="space-between" wrap="wrap">
      <Stack gap={6}>
        {eyebrow ? (
          <Text c="dimmed" fw={600} size="sm" tt="uppercase">
            {eyebrow}
          </Text>
        ) : null}
        <Title order={2} style={titleStyle}>
          {title}
        </Title>
        {description ? (
          <Text c="dimmed" maw={760}>
            {description}
          </Text>
        ) : null}
      </Stack>
      {actions}
    </Group>
  );
}
