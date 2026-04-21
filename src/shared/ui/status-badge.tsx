import { Badge } from "@mantine/core";

type StatusBadgeProps = {
  label: string;
  status: string;
};

const colorMap: Record<string, string> = {
  active: "success",
  archived: "gray",
  completed: "success",
  draft: "warning",
  inactive: "error",
  planned: "info",
  published: "primary",
};

export function StatusBadge({ label, status }: StatusBadgeProps) {
  return (
    <Badge color={colorMap[status.toLowerCase()] ?? "gray"} radius="xl" variant="light">
      {label}
    </Badge>
  );
}
