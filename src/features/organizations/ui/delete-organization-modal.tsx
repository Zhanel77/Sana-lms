"use client";

import { Group, Stack, Text } from "@mantine/core";

import type { Organization } from "@/entities/organization/model/organization";
import { AppButton } from "@/shared/ui/app-button";
import { AppModal } from "@/shared/ui/app-modal";

type DeleteOrganizationModalProps = {
  loading?: boolean;
  onClose: () => void;
  onConfirm: () => Promise<void>;
  opened: boolean;
  organization: Organization | null;
};

export function DeleteOrganizationModal({
  loading = false,
  onClose,
  onConfirm,
  opened,
  organization,
}: DeleteOrganizationModalProps) {
  return (
    <AppModal onClose={onClose} opened={opened} title="Delete organization">
      <Stack>
        <Text>
          This will deactivate{" "}
          <Text component="span" fw={700}>
            {organization?.name ?? "this organization"}
          </Text>
          . The backend performs a soft delete.
        </Text>
        <Group justify="flex-end">
          <AppButton disabled={loading} onClick={onClose} variant="subtle">
            Cancel
          </AppButton>
          <AppButton color="red" loading={loading} onClick={onConfirm}>
            Delete
          </AppButton>
        </Group>
      </Stack>
    </AppModal>
  );
}
