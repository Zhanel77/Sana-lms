"use client";

import { Grid, Stack } from "@mantine/core";
import { IconBook2, IconLayersLinked, IconUsersGroup } from "@tabler/icons-react";

import { useTranslation } from "@/shared/i18n/hooks/use-translation";
import { PageHeader } from "@/shared/ui/page-header";
import { StatCard } from "@/shared/ui/stat-card";

export function AdminDashboardWidget() {
  const { t } = useTranslation("navigation");

  return (
    <Stack gap="lg">
      <PageHeader
        description="Administration area showing the architecture baseline, route boundaries, and one lightweight catalog example."
        documentTitle={t("admin.dashboard")}
        title={t("admin.dashboard")}
      />
      <Grid>
        <Grid.Col span={{ base: 12, md: 4 }}>
          <StatCard
            description="RBAC routes and layouts are already separated for future modules."
            icon={IconUsersGroup}
            title="Route zones"
            value="3"
          />
        </Grid.Col>
        <Grid.Col span={{ base: 12, md: 4 }}>
          <StatCard
            description="The courses page stays as the main example of entity + mapper + feature + widget."
            icon={IconBook2}
            title="Courses"
            value="Example"
          />
        </Grid.Col>
        <Grid.Col span={{ base: 12, md: 4 }}>
          <StatCard
            description="Future integrations should stay isolated in infrastructure adapters."
            icon={IconLayersLinked}
            title="Integrations"
            value="Planned"
          />
        </Grid.Col>
      </Grid>
    </Stack>
  );
}
