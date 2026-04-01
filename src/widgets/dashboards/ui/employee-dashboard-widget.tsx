"use client";

import { Grid, Stack } from "@mantine/core";
import { IconBook2, IconFileCertificate, IconTargetArrow } from "@tabler/icons-react";

import { LearningAssignmentFlow } from "@/processes/learning-assignment/ui/learning-assignment-flow";
import { useTranslation } from "@/shared/i18n/hooks/use-translation";
import { PageHeader } from "@/shared/ui/page-header";
import { StatCard } from "@/shared/ui/stat-card";

export function EmployeeDashboardWidget() {
  const common = useTranslation("common");

  return (
    <Stack gap="lg">
      <PageHeader
        description={common.t("dashboard.welcome")}
        documentTitle={common.t("navigation.employee.dashboard")}
        title={common.t("navigation.employee.dashboard")}
      />
      <Grid>
        <Grid.Col span={{ base: 12, md: 4 }}>
          <StatCard
            description="Assigned and available in your learning path."
            icon={IconBook2}
            title="Courses"
            value="18"
          />
        </Grid.Col>
        <Grid.Col span={{ base: 12, md: 4 }}>
          <StatCard
            description="Including mandatory and role-based learning."
            icon={IconTargetArrow}
            title="Completion"
            value="82%"
          />
        </Grid.Col>
        <Grid.Col span={{ base: 12, md: 4 }}>
          <StatCard
            description="Tracked in certificates and learner profile flows."
            icon={IconFileCertificate}
            title="Certificates"
            value="7"
          />
        </Grid.Col>
      </Grid>
      <LearningAssignmentFlow />
    </Stack>
  );
}
