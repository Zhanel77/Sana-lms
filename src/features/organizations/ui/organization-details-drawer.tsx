"use client";

import { Divider, Group, Loader, Stack, Text } from "@mantine/core";

import type { Organization } from "@/entities/organization/model/organization";
import { AppDrawer } from "@/shared/ui/app-drawer";
import { ErrorState } from "@/shared/ui/error-state";
import { StatusBadge } from "@/shared/ui/status-badge";

type OrganizationDetailsDrawerProps = {
  error?: string | null;
  loading?: boolean;
  onClose: () => void;
  opened: boolean;
  organization?: Organization;
};

function DetailRow({ label, value }: { label: string; value: string }) {
  return (
    <Group align="flex-start" justify="space-between">
      <Text c="dimmed" size="sm">
        {label}
      </Text>
      <Text fw={600} maw={280} size="sm" ta="right">
        {value}
      </Text>
    </Group>
  );
}

export function OrganizationDetailsDrawer({
  error,
  loading = false,
  onClose,
  opened,
  organization,
}: OrganizationDetailsDrawerProps) {
  return (
<<<<<<< HEAD
    <AppDrawer
      onClose={onClose}
      opened={opened}
      position="right"
      title="Organization details"
    >
=======
    <AppDrawer onClose={onClose} opened={opened} position="right" title="Organization details">
>>>>>>> feat/contracts-suppliers-actions
      {loading ? (
        <Group justify="center" py="xl">
          <Loader />
        </Group>
      ) : null}
      {error ? (
        <ErrorState description={error} title="Could not load organization" />
      ) : null}
      {!loading && !error && organization ? (
        <Stack>
          <Stack gap={4}>
            <Text fw={700} size="lg">
              {organization.name}
            </Text>
            <Text c="dimmed">{organization.code}</Text>
          </Stack>
          <StatusBadge
            label={organization.isActive ? "Active" : "Inactive"}
            status={organization.isActive ? "active" : "inactive"}
          />
          <Divider />
          <DetailRow label="ID" value={organization.id} />
          <DetailRow label="Type" value={organization.type} />
          <DetailRow label="Parent ID" value={organization.parentId ?? "None"} />
<<<<<<< HEAD
          <DetailRow
            label="Created"
            value={new Date(organization.createdAt).toLocaleString()}
          />
          <DetailRow
            label="Updated"
            value={new Date(organization.updatedAt).toLocaleString()}
          />
=======
          <DetailRow label="Created" value={new Date(organization.createdAt).toLocaleString()} />
          <DetailRow label="Updated" value={new Date(organization.updatedAt).toLocaleString()} />
>>>>>>> feat/contracts-suppliers-actions
        </Stack>
      ) : null}
    </AppDrawer>
  );
}
