"use client";

import { Text, Title, Group, Stack, Modal, Button } from "@mantine/core";

interface DeleteSupplierModalProps {
  opened: boolean;
  onClose: () => void;
  onConfirm: () => Promise<void>;
  count?: number;
}

export function DeleteSupplierModal({ 
  opened, 
  onClose, 
  onConfirm, 
  count = 1 
}: DeleteSupplierModalProps) {
  const isPlural = count > 1;
  
  return (
    <Modal 
      opened={opened} 
      onClose={onClose} 
      centered 
      withCloseButton={false} 
      radius="sm" 
      size="md"
      padding="xl"
      overlayProps={{
        backgroundOpacity: 0.55,
        blur: 4,
      }}
    >
      <Stack align="center" gap="lg">
        <div style={{ 
          background: '#FFF5F5', 
          borderRadius: '50%', 
          width: 60, 
          height: 60, 
          display: 'flex', 
          alignItems: 'center', 
          justifyContent: 'center' 
        }}>
          <Text c="red" fz={32} fw={800}>!</Text>
        </div>
        
        <Title order={2} fz={24} fw={700} ta="center">
          {isPlural 
            ? `Вы уверены, что хотите удалить выбранных поставщиков услуг?`
            : 'Вы уверены, что хотите удалить поставщика услуг?'
          }
        </Title>
        
        <Text c="dimmed" fz={16} ta="center">
          Это действие нельзя отменить. Мы рекомендуем деактивировать поставщика вместо удаления, чтобы сохранить историю данных.
        </Text>

        <Group justify="space-between" w="100%" mt="xl">
          <Button variant="subtle" c="dimmed" onClick={onClose} radius="sm">
            Отмена
          </Button>
          <Button color="red" onClick={onConfirm} radius="sm" px={40}>
            {isPlural ? 'Удалить всех' : 'Удалить'}
          </Button>
        </Group>
      </Stack>
    </Modal>
  );
}