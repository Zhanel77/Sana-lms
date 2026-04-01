"use client";

import { Grid, Stack } from "@mantine/core";
import { IconClipboardList, IconFileAnalytics, IconUsers } from "@tabler/icons-react";

import { useTranslation } from "@/shared/i18n/hooks/use-translation";
import { PageHeader } from "@/shared/ui/page-header";
import { StatCard } from "@/shared/ui/stat-card";

export function HrDashboardWidget() {
  const { t } = useTranslation("navigation");

  return (
    <Stack gap="lg">
      <PageHeader
        description="Manager and HR operations across assignments, events, surveys, and analytics."
        documentTitle={t("hr.dashboard")}
        title={t("hr.dashboard")}
      />
      <Grid>
        <Grid.Col span={{ base: 12, md: 4 }}>
          <StatCard
            description="Requests waiting for approval or learner confirmation."
            icon={IconClipboardList}
            title="Applications"
            value="24"
          />
        </Grid.Col>
        <Grid.Col span={{ base: 12, md: 4 }}>
          <StatCard
            description="Learners currently inside active programs."
            icon={IconUsers}
            title="Learners"
            value="1,248"
          />
        </Grid.Col>
        <Grid.Col span={{ base: 12, md: 4 }}>
          <StatCard
            description="The reporting layer is ready for exports and dashboards."
            icon={IconFileAnalytics}
            title="Reports"
            value="12"
          />
        </Grid.Col>
      </Grid>
    </Stack>
  );
}
