"use client";

import { Group, Loader, Paper, Stack, Text } from "@mantine/core";
import { notifications } from "@mantine/notifications";
import { useSession } from "next-auth/react";
import { useState } from "react";

import type {
  CreateOrganizationInput,
  Organization,
} from "@/entities/organization/model/organization";
import {
  useCreateOrganization,
  useDeleteOrganization,
  useOrganizationDetails,
  useOrganizations,
  useUpdateOrganization,
} from "@/features/organizations/model/use-organizations";
import { DeleteOrganizationModal } from "@/features/organizations/ui/delete-organization-modal";
import { OrganizationDetailsDrawer } from "@/features/organizations/ui/organization-details-drawer";
import { OrganizationFormModal } from "@/features/organizations/ui/organization-form-modal";
import { AppButton } from "@/shared/ui/app-button";
import { AppTable } from "@/shared/ui/app-table";
import { EmptyState } from "@/shared/ui/empty-state";
import { ErrorState } from "@/shared/ui/error-state";
import { ACCESS_POLICY } from "@/shared/lib/access-policy";
import { hasAnyRole } from "@/shared/lib/rbac";
import { PageHeader } from "@/shared/ui/page-header";
import { StatusBadge } from "@/shared/ui/status-badge";

function getErrorMessage(error: unknown): string {
  return error instanceof Error ? error.message : "Something went wrong.";
}

function formatOrganizationType(type: Organization["type"]): string {
  const labelMap: Record<Organization["type"], string> = {
    company: "Company",
    department: "Department",
    division: "Division",
    subsidiary: "Subsidiary",
  };

  return labelMap[type];
}

export function OrganizationsPageWidget() {
  const organizationsQuery = useOrganizations();
  const createOrganizationMutation = useCreateOrganization();
  const updateOrganizationMutation = useUpdateOrganization();
  const deleteOrganizationMutation = useDeleteOrganization();
  const { data: session } = useSession();

  const [createOpened, setCreateOpened] = useState(false);
  const [editingOrganization, setEditingOrganization] = useState<Organization | null>(
    null,
  );
  const [deletingOrganization, setDeletingOrganization] = useState<Organization | null>(
    null,
  );
  const [detailsOrganizationId, setDetailsOrganizationId] = useState<string | null>(null);

  const detailsQuery = useOrganizationDetails(detailsOrganizationId);
  const organizations = organizationsQuery.data ?? [];
  const roles = session?.roles ?? [];
  const canManageOrganizations = hasAnyRole(
    roles,
    ACCESS_POLICY.actions.organizationsManage,
  );

  async function handleCreate(values: CreateOrganizationInput) {
    await createOrganizationMutation.mutateAsync(values);
    setCreateOpened(false);
    notifications.show({
      color: "green",
      message: "Organization was created successfully.",
      title: "Created",
    });
  }

  async function handleUpdate(values: CreateOrganizationInput) {
    if (!editingOrganization) {
      return;
    }

    await updateOrganizationMutation.mutateAsync({
      id: editingOrganization.id,
      input: values,
    });
    setEditingOrganization(null);
    notifications.show({
      color: "green",
      message: "Organization was updated successfully.",
      title: "Updated",
    });
  }

  async function handleDelete() {
    if (!deletingOrganization) {
      return;
    }

    await deleteOrganizationMutation.mutateAsync(deletingOrganization.id);
    setDeletingOrganization(null);
    notifications.show({
      color: "green",
      message: "Organization was deleted successfully.",
      title: "Deleted",
    });
  }

  return (
    <Stack gap="lg" maw={1200} mx="auto">
      <PageHeader
        actions={
          canManageOrganizations ? (
            <AppButton onClick={() => setCreateOpened(true)}>
              Create organization
            </AppButton>
          ) : null
        }
        description={
          canManageOrganizations
            ? "A small CRUD spike connected to the local Encore backend through a generated TypeScript client."
            : "Your role currently has read-only access to the organization structure."
        }
        documentTitle="Organizations"
        title="Organizations"
      />

      {organizationsQuery.isLoading ? (
        <Paper p="xl">
          <Group justify="center">
            <Loader />
            <Text c="dimmed">Loading organizations...</Text>
          </Group>
        </Paper>
      ) : null}

      {organizationsQuery.isError ? (
        <ErrorState
          description={getErrorMessage(organizationsQuery.error)}
          title="Could not load organizations"
        />
      ) : null}

      {!organizationsQuery.isLoading && !organizationsQuery.isError ? (
        <Paper p="md">
          {organizations.length === 0 ? (
            <EmptyState
              action={
                canManageOrganizations ? (
                  <AppButton onClick={() => setCreateOpened(true)}>
                    Create first organization
                  </AppButton>
                ) : null
              }
              description={
                canManageOrganizations
                  ? "The backend returned an empty list. Create an organization to verify the mutation flow."
                  : "There are no organizations available for your current role."
              }
              title="No organizations yet"
            />
          ) : (
            <AppTable
              columns={[
                {
                  key: "name",
                  label: "Organization",
                  render: (organization) => (
                    <Stack gap={2}>
                      <Text fw={700}>{organization.name}</Text>
                      <Text c="dimmed" size="sm">
                        {organization.code}
                      </Text>
                    </Stack>
                  ),
                },
                {
                  key: "type",
                  label: "Type",
                  render: (organization) => formatOrganizationType(organization.type),
                },
                {
                  key: "status",
                  label: "Status",
                  render: (organization) => (
                    <StatusBadge
                      label={organization.isActive ? "Active" : "Inactive"}
                      status={organization.isActive ? "active" : "inactive"}
                    />
                  ),
                },
                {
                  key: "updatedAt",
                  label: "Updated",
                  render: (organization) =>
                    new Date(organization.updatedAt).toLocaleDateString(),
                },
                {
                  key: "actions",
                  label: "Actions",
                  render: (organization) => (
                    <Group gap="xs" justify="flex-end">
                      <AppButton
                        onClick={() => setDetailsOrganizationId(organization.id)}
                        size="xs"
                        variant="subtle"
                      >
                        View
                      </AppButton>
                      {canManageOrganizations ? (
                        <AppButton
                          onClick={() => setEditingOrganization(organization)}
                          size="xs"
                          variant="light"
                        >
                          Edit
                        </AppButton>
                      ) : null}
                      {canManageOrganizations ? (
                        <AppButton
                          color="red"
                          onClick={() => setDeletingOrganization(organization)}
                          size="xs"
                          variant="subtle"
                        >
                          Delete
                        </AppButton>
                      ) : null}
                    </Group>
                  ),
                  width: canManageOrganizations ? 260 : 120,
                },
              ]}
              data={organizations}
              emptyMessage="No organizations yet."
              rowKey={(organization) => organization.id}
            />
          )}
        </Paper>
      ) : null}

      {createOpened && canManageOrganizations ? (
        <OrganizationFormModal
          loading={createOrganizationMutation.isPending}
          mode="create"
          onClose={() => setCreateOpened(false)}
          onSubmit={handleCreate}
          opened
        />
      ) : null}

      {editingOrganization && canManageOrganizations ? (
        <OrganizationFormModal
          initialValue={editingOrganization}
          loading={updateOrganizationMutation.isPending}
          mode="edit"
          onClose={() => setEditingOrganization(null)}
          onSubmit={handleUpdate}
          opened
        />
      ) : null}

      {canManageOrganizations ? (
        <DeleteOrganizationModal
          loading={deleteOrganizationMutation.isPending}
          onClose={() => setDeletingOrganization(null)}
          onConfirm={handleDelete}
          opened={Boolean(deletingOrganization)}
          organization={deletingOrganization}
        />
      ) : null}

      <OrganizationDetailsDrawer
        error={detailsQuery.isError ? getErrorMessage(detailsQuery.error) : null}
        loading={detailsQuery.isFetching}
        onClose={() => setDetailsOrganizationId(null)}
        opened={Boolean(detailsOrganizationId)}
        organization={detailsQuery.data}
      />
    </Stack>
  );
}
