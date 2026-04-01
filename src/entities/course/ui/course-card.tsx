"use client";

import { Badge, Card, Group, Stack, Text, Title } from "@mantine/core";

import type { Course } from "@/entities/course/model/course";
import { useTranslation } from "@/shared/i18n/hooks/use-translation";
import { formatDate } from "@/shared/lib/format/date";
import { StatusBadge } from "@/shared/ui/status-badge";

type CourseCardProps = {
  course: Course;
};

export function CourseCard({ course }: CourseCardProps) {
  const { locale, t } = useTranslation("courses");

  return (
    <Card>
      <Stack gap="md">
        <Group justify="space-between" wrap="wrap">
          <Stack gap={2}>
            <Title order={4}>{course.title}</Title>
            <Text c="dimmed" size="sm">
              {course.providerName}
            </Text>
          </Stack>
          <StatusBadge
            label={t(`statuses.${course.status}`)}
            status={course.status}
          />
        </Group>

        <Text c="dimmed">{course.description}</Text>

        <Group gap="xs">
          <Badge color="brand" variant="light">
            {t(`formats.${course.format}`)}
          </Badge>
          <Badge color="sand" variant="light">
            {course.category}
          </Badge>
          {course.tags.map((tag) => (
            <Badge color="ink" key={tag} variant="light">
              {tag}
            </Badge>
          ))}
        </Group>

        <Group grow>
          <Stack gap={2}>
            <Text c="dimmed" size="sm">
              {t("labels.duration")}
            </Text>
            <Text>{course.durationHours} h</Text>
          </Stack>
          <Stack gap={2}>
            <Text c="dimmed" size="sm">
              {t("labels.nextSession")}
            </Text>
            <Text>{formatDate(course.nextSessionAt, locale)}</Text>
          </Stack>
        </Group>
      </Stack>
    </Card>
  );
}
