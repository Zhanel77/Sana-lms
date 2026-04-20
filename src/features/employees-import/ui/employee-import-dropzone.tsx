"use client";

import {
  Box,
  Group,
  Stack,
  Text,
  ThemeIcon,
  VisuallyHidden,
  rem,
} from "@mantine/core";
import { IconAlertCircle, IconFileSpreadsheet, IconUpload, IconX } from "@tabler/icons-react";
import type { ChangeEvent, DragEvent } from "react";
import { useRef, useState } from "react";

import { AppButton } from "@/shared/ui/app-button";

type EmployeeImportDropzoneProps = {
  error: string | null;
  onFileReset: () => void;
  onFileSelect: (file: File) => void;
  selectedFile: File | null;
};

export function EmployeeImportDropzone({
  error,
  onFileReset,
  onFileSelect,
  selectedFile,
}: EmployeeImportDropzoneProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);

  function handleFileSelect(file?: File) {
    if (file) {
      onFileSelect(file);
    }
  }

  function handleInputChange(event: ChangeEvent<HTMLInputElement>) {
    handleFileSelect(event.currentTarget.files?.[0]);
    event.currentTarget.value = "";
  }

  function handleDragOver(event: DragEvent<HTMLDivElement>) {
    event.preventDefault();
    setIsDragging(true);
  }

  function handleDragLeave(event: DragEvent<HTMLDivElement>) {
    event.preventDefault();
    setIsDragging(false);
  }

  function handleDrop(event: DragEvent<HTMLDivElement>) {
    event.preventDefault();
    setIsDragging(false);
    handleFileSelect(event.dataTransfer.files?.[0]);
  }

  return (
    <Stack gap="md">
      <Box
        onClick={() => inputRef.current?.click()}
        onDragLeave={handleDragLeave}
        onDragOver={handleDragOver}
        onDrop={handleDrop}
        style={{
          alignItems: "center",
          background: isDragging ? "#F1F3FF" : "#FFFFFF",
          border: `1.5px dashed ${error ? "#FA5252" : "#3747C5"}`,
          borderRadius: 8,
          cursor: "pointer",
          display: "flex",
          justifyContent: "center",
          minHeight: rem(260),
          padding: rem(24),
          textAlign: "center",
        }}
      >
        <Stack align="center" gap="sm">
          <ThemeIcon color={error ? "red" : "indigo"} radius="xl" size={56} variant="light">
            {error ? <IconAlertCircle size={28} /> : <IconUpload size={28} />}
          </ThemeIcon>
          <Stack align="center" gap={4}>
            <Text fw={700}>Загрузите таблицу сотрудников</Text>
            <Text c="dimmed" maw={560} size="sm" ta="center">
              Перетащите .xlsx файл сюда или выберите его на компьютере.
            </Text>
          </Stack>
          <AppButton
            color="indigo"
            onClick={(event) => {
              event.stopPropagation();
              inputRef.current?.click();
            }}
            variant="light"
          >
            Выбрать файл
          </AppButton>
          <VisuallyHidden>
            <input
              accept=".xlsx,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
              onChange={handleInputChange}
              ref={inputRef}
              type="file"
            />
          </VisuallyHidden>
        </Stack>
      </Box>

      {selectedFile ? (
        <Group
          justify="space-between"
          p="md"
          style={{
            border: "1px solid #E2E8F0",
            borderRadius: 8,
          }}
          wrap="wrap"
        >
          <Group gap="sm">
            <ThemeIcon color="green" radius="xl" size={40} variant="light">
              <IconFileSpreadsheet size={20} />
            </ThemeIcon>
            <Stack gap={0}>
              <Text fw={700}>{selectedFile.name}</Text>
              <Text c="dimmed" size="sm">
                {(selectedFile.size / 1024).toFixed(1)} KB
              </Text>
            </Stack>
          </Group>
          <AppButton
            color="red"
            leftSection={<IconX size={16} />}
            onClick={onFileReset}
            size="xs"
            variant="subtle"
          >
            Удалить
          </AppButton>
        </Group>
      ) : null}

      {error ? (
        <Text c="red" fw={500} size="sm">
          {error}
        </Text>
      ) : null}
    </Stack>
  );
}
