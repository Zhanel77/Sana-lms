"use client";

import { Text, Title, Group, Stack, Modal, Button, ThemeIcon, rem } from "@mantine/core";
import { semanticColors } from "@/shared/theme/tokens";

interface DeleteSupplierModalProps {
  opened: boolean;
  onClose: () => void;
  onConfirm: () => Promise<void>;
  count?: number;
  loading?: boolean;
}

export function DeleteSupplierModal({ 
  opened, 
  onClose, 
  onConfirm, 
  count = 1,
  loading 
}: DeleteSupplierModalProps) {
  const isPlural = count > 1;
  
  return (
    <Modal 
      opened={opened} 
      onClose={onClose} 
      centered 
      withCloseButton={false} 
      radius="lg"
      size="md"
      padding="xl"
      overlayProps={{
        backgroundOpacity: 0.55,
        blur: 4,
      }}
    >
      <Stack align="center" gap="lg">
        <ThemeIcon 
          color="error" 
          variant="light" 
          size={60} 
          radius="xl"
        >
          <Text fz={32} fw={800} style={{ lineHeight: 1 }}>!</Text>
        </ThemeIcon>
        
        <Title order={2} fz={20} fw={700} ta="center">
          {isPlural 
            ? `Вы уверены, что хотите удалить выбранных поставщиков?`
            : 'Вы уверены, что хотите удалить поставщика услуг?'
          }
        </Title>
        
        <Text c="dimmed" fz={15} ta="center" style={{ color: semanticColors.textMuted }}>
          Это действие нельзя отменить. Мы рекомендуем деактивировать поставщика вместо удаления.
        </Text>

        <Group justify="space-between" w="100%" mt="xl">
          <Button
            onClick={onClose}
            variant="subtle"
            color="gray"
            style={{ fontWeight: 500, textDecoration: "underline" }}
          >
            Отмена
          </Button>
          <Button
            loading={loading}
            onClick={onConfirm}
            color="error"
            radius="sm"
            fw={600}
          >
            Удалить
          </Button>
        </Group>
      </Stack>
    </Modal>
  );
}