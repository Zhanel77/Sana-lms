"use client";

import { Paper, SimpleGrid, Stack, Text, Title } from "@mantine/core";

import { useTranslation } from "@/shared/i18n/hooks/use-translation";
import { PageHeader } from "@/shared/ui/page-header";
import { LearningFlowWidget } from "@/widgets/learning/ui/learning-flow-widget";

type CourseCatalogWidgetProps = {
  mode: "employee" | "admin";
};

export function CourseCatalogWidget({ mode }: CourseCatalogWidgetProps) {
  const { t } = useTranslation("courses");
  const title = mode === "admin" ? t("titles.adminCatalog") : t("titles.catalog");

  return (
    <Stack gap="lg">
      <PageHeader
        description="This screen is intentionally left as a mockup: it shows how the catalog page can be composed without shipping real data yet."
        documentTitle={title}
        title={title}
      />
      <SimpleGrid cols={{ base: 1, md: 2 }}>
        <Paper>
          <Stack gap="sm">
            <Title order={4}>Catalog grid placeholder</Title>
            <Text c="dimmed" size="sm">
              Course cards, pagination, sorting, and enrollment actions can be added to this
              widget later without growing the route file.
            </Text>
          </Stack>
        </Paper>
        <Paper>
          <Stack gap="sm">
            <Title order={4}>Integration placeholder</Title>
            <Text c="dimmed" size="sm">
              When the module becomes real, data can flow through DTOs in `entities`, API calls
              in `infrastructure`, and small UI pieces in `features` and `entities`.
            </Text>
          </Stack>
        </Paper>
      </SimpleGrid>
      {mode === "employee" ? <LearningFlowWidget /> : null}
    </Stack>
  );
}
