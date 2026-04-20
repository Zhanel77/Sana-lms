"use client";

import {
  Badge,
  Box,
  Checkbox,
  Divider,
  Group,
  Paper,
  SimpleGrid,
  Stack,
  Text,
  Title,
} from "@mantine/core";
import { notifications } from "@mantine/notifications";
import { IconAlertCircle, IconCheck } from "@tabler/icons-react";
import { useState } from "react";

import { EmployeeImportDropzone } from "@/features/employees-import/ui/employee-import-dropzone";
import {
  EmployeeImportError,
  formatEmployeeImportMessage,
  importEmployeesFile,
  type ImportEmployeesResponse,
  type UploadEmployeesResponse,
  type UploadEmployeeRow,
  uploadEmployeesFile,
} from "@/infrastructure/api/employees-import/employees-import.api";
import { AppButton } from "@/shared/ui/app-button";
import { AppTable } from "@/shared/ui/app-table";
import { PageHeader } from "@/shared/ui/page-header";

function validateImportFile(file: File): string | null {
  if (!file.name.toLowerCase().endsWith(".xlsx")) {
    return "Поддерживаются только файлы .xlsx.";
  }

  if (file.size === 0) {
    return "Выбранный файл пустой.";
  }

  return null;
}

export function EmployeesImportPageWidget() {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [fileError, setFileError] = useState<string | null>(null);
  const [uploadResult, setUploadResult] =
    useState<UploadEmployeesResponse | null>(null);
  const [importResult, setImportResult] =
    useState<ImportEmployeesResponse | null>(null);
  const [importError, setImportError] = useState<string | null>(null);
  const [selectedRows, setSelectedRows] = useState<number[]>([]);
  const [isUploading, setIsUploading] = useState(false);
  const [isImporting, setIsImporting] = useState(false);

  const validRows = uploadResult?.rows.filter((row) => row.is_valid) ?? [];
  const invalidRows = uploadResult?.rows.filter((row) => !row.is_valid) ?? [];
  const validRowNumbers = validRows.map((row) => row.row_number);
  const allValidRowsSelected =
    validRowNumbers.length > 0 &&
    validRowNumbers.every((rowNumber) => selectedRows.includes(rowNumber));
  const someValidRowsSelected =
    selectedRows.length > 0 && selectedRows.length < validRowNumbers.length;

  function handleFileSelect(file: File) {
    const validationError = validateImportFile(file);

    setSelectedFile(validationError ? null : file);
    setFileError(validationError);
    setUploadResult(null);
    setImportResult(null);
    setImportError(null);
    setSelectedRows([]);
  }

  function handleFileReset() {
    setSelectedFile(null);
    setFileError(null);
    setUploadResult(null);
    setImportResult(null);
    setImportError(null);
    setSelectedRows([]);
  }

  async function handleUpload() {
    if (!selectedFile) {
      return;
    }

    setIsUploading(true);
    setUploadResult(null);
    setImportResult(null);
    setImportError(null);

    try {
      const result = await uploadEmployeesFile(selectedFile);

      setUploadResult(result);
      setSelectedRows(
        result.rows
          .filter((row) => row.is_valid && row.include)
          .map((row) => row.row_number),
      );
      notifications.show({
        color: result.invalid_rows > 0 ? "yellow" : "green",
        icon:
          result.invalid_rows > 0 ? (
            <IconAlertCircle size={18} />
          ) : (
            <IconCheck size={18} />
          ),
        message: `Корректных строк: ${result.valid_rows}, с ошибками: ${result.invalid_rows}`,
        title: result.invalid_rows > 0 ? "Файл проверен с ошибками" : "Файл проверен",
      });
    } catch (error) {
      const message =
        error instanceof Error ? error.message : "Не удалось проверить файл.";

      setImportError(message);
      notifications.show({
        color: "red",
        icon: <IconAlertCircle size={18} />,
        message,
        title: "Ошибка проверки файла",
      });
    } finally {
      setIsUploading(false);
    }
  }

  async function handleImport() {
    if (!selectedFile || selectedRows.length === 0) {
      return;
    }

    setIsImporting(true);
    setImportResult(null);
    setImportError(null);

    try {
      const result = await importEmployeesFile(selectedFile, selectedRows);

      setImportResult(result);
      notifications.show({
        color: "green",
        icon: <IconCheck size={18} />,
        message: `Импортировано сотрудников: ${result.imported_count}`,
        title: "Импорт завершен",
      });
    } catch (error) {
      const message =
        error instanceof Error ? error.message : "Не удалось импортировать сотрудников.";
      const statusPrefix =
        error instanceof EmployeeImportError ? `Status ${error.status}: ` : "";

      setImportError(`${statusPrefix}${message}`);
      notifications.show({
        color: "red",
        icon: <IconAlertCircle size={18} />,
        message,
        title: "Ошибка импорта",
      });
    } finally {
      setIsImporting(false);
    }
  }

  function handleRowToggle(rowNumber: number, checked: boolean) {
    setSelectedRows((current) =>
      checked
        ? [...current, rowNumber]
        : current.filter((item) => item !== rowNumber),
    );
  }

  function handleAllRowsToggle(checked: boolean) {
    setSelectedRows(checked ? validRowNumbers : []);
  }

  return (
    <Stack
      gap="xl"
      maw={1280}
      mx="auto"
      p={{ base: "md", md: "xl" }}
      style={{ minHeight: "100%", width: "100%" }}
    >
      <PageHeader
        actions={
          <Group gap="sm" justify="flex-end" wrap="wrap">
            <AppButton
              color="indigo"
              disabled={!selectedFile || Boolean(fileError)}
              loading={isUploading}
              onClick={handleUpload}
              variant="light"
            >
              Проверить файл
            </AppButton>
            <AppButton
              color="indigo"
              disabled={!uploadResult || selectedRows.length === 0}
              loading={isImporting}
              onClick={handleImport}
            >
              Импортировать выбранные
            </AppButton>
          </Group>
        }
        description="Загрузите .xlsx файл, проверьте строки и импортируйте сотрудников в LMS."
        documentTitle="Импорт сотрудников"
        title="Импорт сотрудников"
      />

      <Paper p={{ base: "md", md: "lg" }} radius="md" shadow="xs" withBorder>
        <EmployeeImportDropzone
          error={fileError}
          onFileReset={handleFileReset}
          onFileSelect={handleFileSelect}
          selectedFile={selectedFile}
        />
      </Paper>

      <Paper p={{ base: "md", md: "lg" }} radius="md" shadow="xs" withBorder>
        <Stack gap="lg">
          <Group align="center" justify="space-between" wrap="wrap">
            <Box>
              <Title order={4}>Результат проверки</Title>
              <Text c="dimmed" mt={4} size="sm">
                Проверьте строки перед добавлением сотрудников.
              </Text>
            </Box>
            {uploadResult ? (
              <Badge color={uploadResult.is_valid ? "green" : "yellow"} size="lg" variant="light">
                {uploadResult.is_valid ? "Готово" : "Есть ошибки"}
              </Badge>
            ) : null}
          </Group>

          {uploadResult ? (
            <SimpleGrid cols={{ base: 1, sm: 3 }} spacing="md">
              <Box p="md" style={{ border: "1px solid #E2E8F0", borderRadius: 8 }}>
                <Text c="dimmed" size="sm">
                  Всего строк
                </Text>
                <Text fw={700} mt={4} size="lg">
                  {uploadResult.total_rows}
                </Text>
              </Box>
              <Box p="md" style={{ border: "1px solid #E2E8F0", borderRadius: 8 }}>
                <Text c="dimmed" size="sm">
                  Корректные строки
                </Text>
                <Text c="green" fw={700} mt={4} size="lg">
                  {uploadResult.valid_rows}
                </Text>
              </Box>
              <Box p="md" style={{ border: "1px solid #E2E8F0", borderRadius: 8 }}>
                <Text c="dimmed" size="sm">
                  Строки с ошибками
                </Text>
                <Text c={uploadResult.invalid_rows > 0 ? "red" : "green"} fw={700} mt={4} size="lg">
                  {uploadResult.invalid_rows}
                </Text>
              </Box>
            </SimpleGrid>
          ) : null}

          {importResult ? (
            <Box p="md" style={{ background: "#EBFBEE", borderRadius: 8 }}>
              <Text fw={700}>Сотрудники успешно импортированы.</Text>
              <Text c="dimmed" mt={4}>
                Импортировано сотрудников: {importResult.imported_count}
              </Text>
            </Box>
          ) : importError ? (
            <Text c="red" fw={500} style={{ wordBreak: "break-word" }}>
              {importError}
            </Text>
          ) : uploadResult ? (
            <Text c="dimmed">
              Выберите корректные строки и импортируйте их в список сотрудников.
            </Text>
          ) : (
            <Text c="dimmed">
              Проверьте файл, чтобы увидеть корректные строки и ошибки.
            </Text>
          )}

          {validRows.length > 0 ? (
            <>
              <Divider />
              <Stack gap="xs">
                <Title order={5}>Корректные сотрудники</Title>
                <Group justify="space-between" wrap="wrap">
                  <Checkbox
                    checked={allValidRowsSelected}
                    indeterminate={someValidRowsSelected}
                    label="Выбрать все"
                    onChange={(event) =>
                      handleAllRowsToggle(event.currentTarget.checked)
                    }
                  />
                  <Text c="dimmed" size="sm">
                    Выбрано: {selectedRows.length} из {validRows.length}
                  </Text>
                </Group>
              <AppTable<UploadEmployeeRow>
                columns={[
                  {
                    key: "include",
                    label: "",
                    render: (row) => (
                      <Checkbox
                        checked={selectedRows.includes(row.row_number)}
                        onChange={(event) =>
                          handleRowToggle(
                            row.row_number,
                            event.currentTarget.checked,
                          )
                        }
                      />
                    ),
                    width: 48,
                  },
                  {
                    key: "row",
                    label: "Строка",
                    render: (row) => row.row_number,
                    width: 72,
                  },
                  {
                    key: "name",
                    label: "Имя",
                    render: (row) => row.full_name,
                  },
                  {
                    key: "email",
                    label: "Почта",
                    render: (row) => row.email,
                  },
                  {
                    key: "position",
                    label: "Должность",
                    render: (row) => row.position ?? "-",
                  },
                ]}
                data={validRows}
                emptyMessage="Корректные сотрудники не найдены."
                rowKey={(row) => row.row_number}
              />
              </Stack>
            </>
          ) : null}

          {invalidRows.length > 0 ? (
            <>
              <Divider />
              <Stack gap="xs">
                <Title order={5}>Строки с ошибками</Title>
              <AppTable<UploadEmployeeRow>
                columns={[
                  {
                    key: "row",
                    label: "Строка",
                    render: (row) => row.row_number,
                    width: 72,
                  },
                  {
                    key: "name",
                    label: "Имя",
                    render: (row) => row.full_name || "-",
                  },
                  {
                    key: "email",
                    label: "Почта",
                    render: (row) => row.email || "-",
                  },
                  {
                    key: "errors",
                    label: "Ошибки",
                    render: (row) => (
                      <Stack gap={2}>
                        {row.errors.map((error) => (
                          <Text c="red" key={error} size="sm">
                            {formatEmployeeImportMessage(error)}
                          </Text>
                        ))}
                      </Stack>
                    ),
                  },
                ]}
                data={invalidRows}
                emptyMessage="Строки с ошибками не найдены."
                rowKey={(row) => row.row_number}
              />
              </Stack>
            </>
          ) : null}
        </Stack>
      </Paper>
    </Stack>
  );
}
