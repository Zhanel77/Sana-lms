"use client";

import { Button, Group, Modal, Stack, Text, ThemeIcon, rem } from "@mantine/core";
import { IconAlertCircle } from "@tabler/icons-react";
import { semanticColors } from "@/shared/theme/tokens";

interface DeleteSupplierModalProps {
  count: number;
  loading: boolean;
  onClose: () => void;
  onConfirm: () => void;
  opened: boolean;
}

export function DeleteSupplierModal({
  count,
  loading,
  onClose,
  onConfirm,
  opened,
}: DeleteSupplierModalProps) {
  return (
    <Modal
      centered
      onClose={onClose}
      opened={opened}
      size="sm"
      title={null}
      withCloseButton={false}
      overlayProps={{ backgroundOpacity: 0.4, blur: 2 }}
      styles={{
        content: { borderRadius: "var(--mantine-radius-lg)", padding: 0 },
        body: { padding: "var(--mantine-spacing-xl) 28px 28px" },
      }}
    >
      <Stack align="center" gap="md">
        <ThemeIcon size={56} radius="xl" color="error" variant="light">
          <IconAlertCircle size={28} />
        </ThemeIcon>

        <Text
          style={{
            fontSize: "var(--mantine-font-size-xl)", 
            fontWeight: 700,
            color: "var(--mantine-color-black)",
            textAlign: "center",
            lineHeight: "1.3",
            fontFamily: "var(--mantine-font-family)",
          }}
        >
          Вы уверены, что хотите удалить{" "}
          {count === 1 ? "поставщика" : `${count} поставщиков`}?
        </Text>

        <Text
          style={{
            fontSize: rem(14),
            color: "var(--mantine-color-text-muted)",
            textAlign: "center",
            lineHeight: "1.6",
            fontFamily: "var(--mantine-font-family)",
          }}
        >
          Это действие нельзя будет отменить. Мы рекомендуем изменить статус на 
          «Не активен» вместо полного удаления.
        </Text>

        <Group w="100%" justify="space-between" mt="sm">
          <Button
            onClick={onClose}
            variant="subtle"
            style={{
              color: "var(--mantine-color-black)",
              fontWeight: 500,
              fontSize: rem(15),
              background: "transparent",
              textDecoration: "underline",
            }}
          >
            Отмена
          </Button>
          <Button
            loading={loading}
            onClick={onConfirm}
            color="error"
            radius="sm"
            style={{
              fontWeight: 600,
              fontSize: rem(15),
              paddingLeft: rem(32),
              paddingRight: rem(32),
            }}
          >
            Удалить
          </Button>
        </Group>
      </Stack>
    </Modal>
  );
}