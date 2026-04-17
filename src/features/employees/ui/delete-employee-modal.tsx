"use client";

import { Button, Group, Modal, Stack, Text, ThemeIcon } from "@mantine/core";
import { IconAlertCircle } from "@tabler/icons-react";

type DeleteEmployeeModalProps = {
  count: number;
  loading: boolean;
  onClose: () => void;
  onConfirm: () => void;
  opened: boolean;
};

export function DeleteEmployeeModal({
  count,
  loading,
  onClose,
  onConfirm,
  opened,
}: DeleteEmployeeModalProps) {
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
        content: { borderRadius: 20, padding: 0 },
        body: { padding: "32px 28px 28px" },
      }}
    >
      <Stack align="center" gap="md">
        {/* Иконка предупреждения */}
        <ThemeIcon
          size={56}
          radius="xl"
          style={{ background: "#FFE3E3" }}
          variant="filled"
        >
          <IconAlertCircle size={28} color="#FA5252" />
        </ThemeIcon>

        {/* Заголовок */}
        <Text
          style={{
            fontSize: 20,
            fontWeight: 700,
            color: "#1A1A1A",
            textAlign: "center",
            lineHeight: 1.3,
          }}
        >
          Вы уверены, что хотите удалить{" "}
          {count === 1 ? "сотрудника" : `${count} сотрудников`}?
        </Text>

        {/* Описание */}
        <Text
          style={{
            fontSize: 14,
            color: "#64748B",
            textAlign: "center",
            lineHeight: 1.6,
          }}
        >
          Это действительно нельзя отменить. Мы рекомендуем деактивировать сотрудника
          вместо удаления.
        </Text>

        {/* Кнопки */}
        <Group w="100%" justify="space-between" mt="sm">
          <Button
            onClick={onClose}
            variant="subtle"
            color="gray"
            style={{
              color: "#1A1A1A",
              fontWeight: 500,
              fontSize: 15,
              background: "transparent",
              textDecoration: "underline",
            }}
          >
            Отмена
          </Button>
          <Button
            loading={loading}
            onClick={onConfirm}
            style={{
              background: "#FA5252",
              borderRadius: 8,
              fontWeight: 600,
              fontSize: 15,
              paddingLeft: 32,
              paddingRight: 32,
            }}
          >
            Удалить
          </Button>
        </Group>
      </Stack>
    </Modal>
  );
}
