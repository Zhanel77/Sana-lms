"use client";

import { Text, Group, Stack, Title } from "@mantine/core";
import { IconAlertTriangle } from "@tabler/icons-react";
import { AppModal } from "@/shared/ui/app-modal";
import { AppButton } from "@/shared/ui/app-button";

interface DeleteSupplierModalProps {
  opened: boolean;
  onClose: () => void;
  onConfirm: () => void;
  count: number;
  loading?: boolean;
}

export function DeleteSupplierModal({ 
  opened, 
  onClose, 
  onConfirm, 
  count,
  loading 
}: DeleteSupplierModalProps) {
  return (
    <AppModal
      opened={opened}
      onClose={onClose}
      title={
        <Group gap="sm">
          <IconAlertTriangle color="var(--mantine-color-red-6)" size={24} />
          <Title order={4}>Подтверждение удаления</Title>
        </Group>
      }
    >
      <Stack gap="md">
        <Text size="sm">
          Вы уверены, что хотите удалить {count === 1 ? "выбранного поставщика" : `выбранных поставщиков (${count})`}? 
          Это действие нельзя будет отменить.
        </Text>

        <Group justify="flex-end" mt="md">
          <AppButton 
            variant="subtle" 
            onClick={onClose} 
            disabled={loading}
          >
            Отмена
          </AppButton>
          <AppButton 
            color="red" 
            onClick={onConfirm}
            loading={loading}
          >
            Удалить
          </AppButton>
        </Group>
      </Stack>
    </AppModal>
  );
}