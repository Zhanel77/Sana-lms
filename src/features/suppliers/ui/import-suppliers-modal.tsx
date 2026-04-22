"use client";

import { useRef, useState } from "react";
import { Button, Group, Modal, Stack, Text, rem } from "@mantine/core";
import { notifications } from "@mantine/notifications";
import { supplierApi } from "@/infrastructure/api/suppliers/suppliers.api";

interface ImportSuppliersModalProps {
  opened: boolean;
  onClose: () => void;
  onRefresh: () => void;
}

export function ImportSuppliersModal({ opened, onClose, onRefresh }: ImportSuppliersModalProps) {
  const [file, setFile] = useState<File | null>(null);
  const [base64, setBase64] = useState<string>("");
  const [loading, setLoading] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) {
      setFile(selectedFile);
      const reader = new FileReader();
      reader.readAsDataURL(selectedFile);
      reader.onload = () => {
        const result = (reader.result as string).split(",")[1];
        setBase64(result);
      };
    }
  };

  const handleImport = async () => {
    if (!file || !base64) return;

    setLoading(true);
    try {
      const preview = await supplierApi.uploadPreview(file.name, base64);
      const validRows = preview.rows.filter(r => r.is_valid).map(r => r.row_number);

      if (validRows.length === 0) {
        throw new Error("В файле нет корректных данных");
      }

      const response = await supplierApi.importSuppliers(file.name, base64, validRows);
      
      notifications.show({
        title: "Успех",
        message: `Импортировано поставщиков: ${response.imported_count}`,
        color: "green",
      });

      onRefresh();
      handleClose();
    } catch (e) {
      notifications.show({
        title: "Ошибка",
        message: "Не удалось импортировать файл. Проверьте формат данных.",
        color: "red",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleClose = () => {
    setFile(null);
    setBase64("");
    onClose();
  };

  return (
    <Modal
      centered
      opened={opened}
      onClose={handleClose}
      title="Добавить таблицу поставщиков"
      size="sm"
      overlayProps={{ backgroundOpacity: 0.55, blur: 3 }}
      styles={{ title: { fontWeight: 700, fontSize: rem(16) } }}
    >
      <Stack gap="md">
        <Group justify="space-between" align="flex-end">
          <div>
            <Text size="sm" fw={600} mb={2}>
              Загрузить таблицу
            </Text>
            <Text size="xs" c="dimmed">
              {file ? file.name : "Формат файла .xlsx, .csv"}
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
            type="file"
            accept=".xlsx,.csv"
            hidden
            onChange={handleFileChange}
          />
        </Group>

        <div>
          <Text size="sm" fw={700} mb={4}>
            Таблица должна иметь следующие поля по порядку:
          </Text>
          <Text size="sm">
            Наименование поставщика, Юр.лицо/Физ.лицо, БИН/ИИН, Процент МС.
          </Text>
        </div>

        <Group justify="flex-end" mt="sm">
          <Button onClick={handleClose} variant="subtle" color="gray">
            Отмена
          </Button>
          <Button
            disabled={!file}
            loading={loading}
            onClick={handleImport}
            style={{ background: "#364FC7" }}
          >
            Добавить
          </Button>
        </Group>
      </Stack>
    </Modal>
  );
}