"use client";

import {
  Group,
  Text,
  Stack,
  rem,
  Box,
  useMantineTheme,
  ThemeIcon,
  VisuallyHidden,
} from "@mantine/core";
import {
  IconAlertCircle,
  IconFileSpreadsheet,
  IconUpload,
  IconX,
} from "@tabler/icons-react";
import { useRef, useState, type ChangeEvent, type DragEvent } from "react";
import { AppButton } from "@/shared/ui/app-button";
import { semanticColors } from "@/shared/theme/tokens";

type SupplierImportDropzoneProps = {
  error: string | null;
  onFileReset: () => void;
  onFileSelect: (file: File) => void;
  selectedFile: File | null;
};

export function SupplierImportDropzone({
  error,
  onFileReset,
  onFileSelect,
  selectedFile,
}: SupplierImportDropzoneProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const theme = useMantineTheme();

  const handleFileSelect = (file?: File) => {
    if (file) onFileSelect(file);
  };

  const handleInputChange = (event: ChangeEvent<HTMLInputElement>) => {
    handleFileSelect(event.currentTarget.files?.[0]);
  };

  return (
    <Stack gap="md">
      <Box
        onClick={() => inputRef.current?.click()}
        onDragOver={(e: DragEvent) => {
          e.preventDefault();
          setIsDragging(true);
        }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={(e: DragEvent) => {
          e.preventDefault();
          setIsDragging(false);
          handleFileSelect(e.dataTransfer.files?.[0]);
        }}
        style={{
          background: isDragging ? theme.colors.primary[0] : theme.white,
          border: `1.5px dashed ${
            error ? semanticColors.error : semanticColors.primary
          }`,
          borderRadius: theme.radius.sm,
          cursor: "pointer",
          minHeight: rem(200),
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: theme.spacing.lg,
          textAlign: "center",
        }}
      >
        <Stack align="center" gap="sm">
          <ThemeIcon
            color={error ? "error" : "primary"}
            radius="xl"
            size={56}
            variant="light"
          >
            {error ? <IconAlertCircle size={28} /> : <IconUpload size={28} />}
          </ThemeIcon>
          <Stack align="center" gap={4}>
            <Text fw={700} c="ink.9">
              Загрузите таблицу поставщиков
            </Text>
            <Text c="dimmed" size="sm">
              Перетащите .xlsx или .csv файл сюда или выберите на компьютере
            </Text>
          </Stack>
          <AppButton
            color="primary"
            variant="light"
            radius="sm"
            onClick={(e) => {
              e.stopPropagation();
              inputRef.current?.click();
            }}
          >
            Выбрать файл
          </AppButton>
          <VisuallyHidden>
            <input
              type="file"
              ref={inputRef}
              accept=".xlsx,.csv"
              onChange={handleInputChange}
            />
          </VisuallyHidden>
        </Stack>
      </Box>

      {selectedFile && (
        <Group
          justify="space-between"
          p="md"
          style={{
            border: `1px solid ${theme.colors.ink[2]}`,
            borderRadius: theme.radius.sm,
          }}
        >
          <Group gap="sm">
            <ThemeIcon color="success" radius="xl" size={40} variant="light">
              <IconFileSpreadsheet size={20} />
            </ThemeIcon>
            <Stack gap={0}>
              <Text fw={700} size="sm">
                {selectedFile.name}
              </Text>
              <Text c="dimmed" size="xs">
                {(selectedFile.size / 1024).toFixed(1)} KB
              </Text>
            </Stack>
          </Group>
          <AppButton
            color="error"
            leftSection={<IconX size={16} />}
            onClick={onFileReset}
            size="xs"
            variant="subtle"
            radius="sm"
          >
            Удалить
          </AppButton>
        </Group>
      )}
    </Stack>
  );
}