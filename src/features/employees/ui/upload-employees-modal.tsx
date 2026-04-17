"use client";

import { Button, Group, Modal, Stack, Text } from "@mantine/core";
import { useRef, useState } from "react";

type UploadEmployeesModalProps = {
  onClose: () => void;
  opened: boolean;
};

export function UploadEmployeesModal({ onClose, opened }: UploadEmployeesModalProps) {
  const [file, setFile] = useState<File | null>(null);
  const [error, setError] = useState(false);
  const [loading, setLoading] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const f = e.target.files?.[0];
    if (f) {
      setFile(f);
      setError(false);
    }
  }

  async function handleSubmit() {
    if (!file) return;
    setLoading(true);
    // Имитация загрузки — пока мок
    await new Promise((r) => setTimeout(r, 800));
    // Здесь будет POST /employees/bulk с FormData
    // Для мока просто показываем ошибку если файл неправильный
    const isXlsx = file.name.endsWith(".xlsx") || file.name.endsWith(".xls");
    setLoading(false);
    if (!isXlsx) {
      setError(true);
      return;
    }
    setFile(null);
    setError(false);
    onClose();
  }

  function handleClose() {
    setFile(null);
    setError(false);
    onClose();
  }

  if (error) {
    return (
      <Modal
        centered
        onClose={handleClose}
        opened={opened}
        size="sm"
        withCloseButton={false}
        overlayProps={{ color: "#DEE1FF", backgroundOpacity: 0.55, blur: 3 }}
        styles={{ body: { padding: "32px 24px" } }}
      >
        <Stack align="center" gap="md">
          <div
            style={{
              width: 56,
              height: 56,
              borderRadius: "50%",
              background: "#FFF5F5",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 24,
              color: "#FA5252",
              border: "2px solid #FA5252",
            }}
          >
            !
          </div>
          <Text fw={700} size="lg" ta="center">
            Не получилось записать таблицу
          </Text>
          <Text size="sm" c="dimmed" ta="center">
            Пожалуйста, проверьте таблицу на соответствие формата данных.
          </Text>
          <Button
            onClick={() => setError(false)}
            style={{ background: "#FA5252", width: "100%" }}
          >
            Закрыть
          </Button>
        </Stack>
      </Modal>
    );
  }

  return (
    <Modal
      centered
      onClose={handleClose}
      opened={opened}
      size="sm"
      title="Добавить таблицу сотрудников"
      overlayProps={{ color: "#DEE1FF", backgroundOpacity: 0.55, blur: 3 }}
      styles={{ title: { fontWeight: 700, fontSize: 16 } }}
    >
      <Stack gap="md">
        <Group justify="space-between" align="flex-end">
          <div>
            <Text size="sm" fw={600} mb={2}>
              Загрузить таблицу
            </Text>
            <Text size="xs" c="dimmed">
              {file ? file.name : "Формат файла .xlsx"}
            </Text>
          </div>
          <Button
            onClick={() => inputRef.current?.click()}
            style={{ background: "#6C757D" }}
            size="sm"
          >
            Загрузить
          </Button>
          <input
            ref={inputRef}
            accept=".xlsx,.xls"
            hidden
            onChange={handleFileChange}
            type="file"
          />
        </Group>

        <div>
          <Text size="sm" fw={700} mb={4}>
            Таблица должна иметь следующие поля по порядку:
          </Text>
          <Text size="sm">
            id, Полное имя, Фамилия и инициалы, Позиция, Департамент, Направление, Почта,
            Внутренний номер, Дата рождения.
          </Text>
        </div>

        <Group justify="flex-end" mt="sm">
          <Button onClick={handleClose} variant="subtle" color="gray">
            Отмена
          </Button>
          <Button
            disabled={!file}
            loading={loading}
            onClick={handleSubmit}
            style={{ background: "#364FC7" }}
          >
            Добавить
          </Button>
        </Group>
      </Stack>
    </Modal>
  );
}
