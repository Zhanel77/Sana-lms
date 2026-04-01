import { Card, Grid, GridCol, Stack, Text, ThemeIcon, Title } from "@mantine/core";
import {
  IconClipboardList,
  IconMailCheck,
  IconRouteAltLeft,
} from "@tabler/icons-react";

const steps = [
  {
    description: "Employees or managers create requests with clear assignment targets.",
    icon: IconClipboardList,
    title: "Request and capture",
  },
  {
    description: "HR confirms learners, providers, dates, and budgets before launch.",
    icon: IconRouteAltLeft,
    title: "Review and assign",
  },
  {
    description: "Notifications, deadlines, and reporting are connected after approval.",
    icon: IconMailCheck,
    title: "Deliver and track",
  },
];

export function LearningAssignmentFlow() {
  return (
    <Grid>
      {steps.map((step) => {
        const Icon = step.icon;

        return (
          <GridCol key={step.title} span={{ base: 12, md: 4 }}>
            <Card>
              <Stack gap="sm">
                <ThemeIcon color="brand" radius="xl" size={46} variant="light">
                  <Icon size={22} />
                </ThemeIcon>
                <Title order={4}>{step.title}</Title>
                <Text c="dimmed" size="sm">
                  {step.description}
                </Text>
              </Stack>
            </Card>
          </GridCol>
        );
      })}
    </Grid>
  );
}
