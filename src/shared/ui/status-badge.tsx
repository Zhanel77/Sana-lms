import { Badge } from "@mantine/core";

type StatusBadgeProps = {
  label: string;
  status: string;
};

const colorMap: Record<string, string> = {
  active: "green",
  archived: "gray",
  completed: "teal",
  draft: "yellow",
  inactive: "red",
  planned: "blue",
  published: "brand",
};

export function StatusBadge({ label, status }: StatusBadgeProps) {
  return (
    <Badge color={colorMap[status.toLowerCase()] ?? "ink"} radius="xl" variant="light">
      {label}
    </Badge>
  );
}
