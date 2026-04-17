"use client";

import {
  Group,
  Paper,
  Stack,
  Text,
  ThemeIcon,
  VisuallyHidden,
} from "@mantine/core";
import { IconAlertCircle, IconFileSpreadsheet, IconUpload } from "@tabler/icons-react";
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
  const [dragActive, setDragActive] = useState(false);

  function handleFileSelect(file?: File | null) {
    if (file) {
      onFileSelect(file);
    }
  }

  return (
    <Stack gap="md">
      <Paper
        bd={dragActive ? "2px solid var(--mantine-color-brand-6)" : "1px dashed var(--mantine-color-gray-4)"}
        p="xl"
        radius="md"
        onDragEnter={(event) => {
          event.preventDefault();
          setDragActive(true);
        }}
        onDragLeave={(event) => {
          event.preventDefault();
          setDragActive(false);
        }}
        onDragOver={(event) => {
          event.preventDefault();
          setDragActive(true);
        }}
        onDrop={(event) => {
          event.preventDefault();
          setDragActive(false);
          handleFileSelect(event.dataTransfer.files.item(0));
        }}
      >
        <Stack align="center" gap="sm">
          <ThemeIcon color={error ? "red" : "brand"} radius="xl" size={56} variant="light">
            {error ? <IconAlertCircle size={28} /> : <IconUpload size={28} />}
          </ThemeIcon>
          <Stack align="center" gap={4}>
            <Text fw={700}>Drag and drop an Excel file here</Text>
            <Text c="dimmed" size="sm" ta="center">
              Only .xlsx files are supported for employee import.
            </Text>
          </Stack>
          <AppButton onClick={() => inputRef.current?.click()} variant="light">
            Choose file
          </AppButton>
          <VisuallyHidden>
            <input
              accept=".xlsx,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
              onChange={(event) => handleFileSelect(event.currentTarget.files?.item(0))}
              ref={inputRef}
              type="file"
            />
          </VisuallyHidden>
        </Stack>
      </Paper>

      {selectedFile ? (
        <Paper p="md" radius="md" withBorder>
          <Group justify="space-between" wrap="wrap">
            <Group gap="sm">
              <ThemeIcon color="green" radius="xl" variant="light">
                <IconFileSpreadsheet size={18} />
              </ThemeIcon>
              <Stack gap={0}>
                <Text fw={700}>{selectedFile.name}</Text>
                <Text c="dimmed" size="sm">
                  {(selectedFile.size / 1024).toFixed(1)} KB
                </Text>
              </Stack>
            </Group>
            <AppButton onClick={onFileReset} size="xs" variant="subtle">
              Remove
            </AppButton>
          </Group>
        </Paper>
      ) : null}

      {error ? (
        <Text c="red" fw={500} size="sm">
          {error}
        </Text>
      ) : null}
    </Stack>
  );
}
