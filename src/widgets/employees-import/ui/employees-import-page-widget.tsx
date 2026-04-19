"use client";

import {
  Badge,
  Checkbox,
  Group,
  Paper,
  SimpleGrid,
  Stack,
  Text,
  Title,
} from "@mantine/core";
import { notifications } from "@mantine/notifications";
import { useState } from "react";

import { EmployeeImportDropzone } from "@/features/employees-import/ui/employee-import-dropzone";
import {
  EmployeeImportError,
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
    return "Only .xlsx files are supported.";
  }

  if (file.size === 0) {
    return "The selected file is empty.";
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
        message: `${result.valid_rows} valid, ${result.invalid_rows} invalid`,
        title: "File checked",
      });
    } catch (error) {
      const message =
        error instanceof Error ? error.message : "File check failed.";

      setImportError(message);
      notifications.show({
        color: "red",
        message,
        title: "File check failed",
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
        message: result.message,
        title: "Import completed",
      });
    } catch (error) {
      const message =
        error instanceof Error ? error.message : "Employee import failed.";
      const statusPrefix =
        error instanceof EmployeeImportError ? `Status ${error.status}: ` : "";

      setImportError(`${statusPrefix}${message}`);
      notifications.show({
        color: "red",
        message,
        title: "Import failed",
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

  return (
    <Stack gap="lg" maw={1200} mx="auto">
      <PageHeader
        actions={
          <Group gap="sm">
            <AppButton
              disabled={!selectedFile || Boolean(fileError)}
              loading={isUploading}
              onClick={handleUpload}
              variant="light"
            >
              Check file
            </AppButton>
            <AppButton
              disabled={!uploadResult || selectedRows.length === 0}
              loading={isImporting}
              onClick={handleImport}
            >
              Import selected
            </AppButton>
          </Group>
        }
        description="Upload an .xlsx file to import employees into the LMS."
        documentTitle="Employee import"
        title="Employee import"
      />

      <Paper p="md">
        <EmployeeImportDropzone
          error={fileError}
          onFileReset={handleFileReset}
          onFileSelect={handleFileSelect}
          selectedFile={selectedFile}
        />
      </Paper>

      <Paper p="md">
        <Stack gap="md">
          <Group justify="space-between">
            <Title order={4}>Import result</Title>
            {uploadResult ? (
              <Badge color={uploadResult.is_valid ? "green" : "yellow"} variant="light">
                {uploadResult.is_valid ? "Ready" : "Has errors"}
              </Badge>
            ) : null}
          </Group>

          {uploadResult ? (
            <SimpleGrid cols={{ base: 1, sm: 3 }} spacing="sm">
              <Paper p="sm" withBorder>
                <Text c="dimmed" size="sm">
                  Total rows
                </Text>
                <Text fw={700}>{uploadResult.total_rows}</Text>
              </Paper>
              <Paper p="sm" withBorder>
                <Text c="dimmed" size="sm">
                  Valid rows
                </Text>
                <Text c="green" fw={700}>
                  {uploadResult.valid_rows}
                </Text>
              </Paper>
              <Paper p="sm" withBorder>
                <Text c="dimmed" size="sm">
                  Invalid rows
                </Text>
                <Text c={uploadResult.invalid_rows > 0 ? "red" : "green"} fw={700}>
                  {uploadResult.invalid_rows}
                </Text>
              </Paper>
            </SimpleGrid>
          ) : null}

          {importResult ? (
            <>
              <Text fw={700}>{importResult.message}</Text>
              <Text c="dimmed">
                Imported employees: {importResult.imported_count}
              </Text>
            </>
          ) : importError ? (
            <Text c="red" fw={500}>
              {importError}
            </Text>
          ) : uploadResult ? (
            <Text c="dimmed">
              Select valid rows and import them into employees.
            </Text>
          ) : (
            <Text c="dimmed">
              Check a file to see valid rows and row-level errors.
            </Text>
          )}

          {validRows.length > 0 ? (
            <Stack gap="xs">
              <Title order={5}>Valid employees</Title>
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
                    label: "Row",
                    render: (row) => row.row_number,
                    width: 72,
                  },
                  {
                    key: "name",
                    label: "Name",
                    render: (row) => row.full_name,
                  },
                  {
                    key: "email",
                    label: "Email",
                    render: (row) => row.email,
                  },
                  {
                    key: "position",
                    label: "Position",
                    render: (row) => row.position ?? "-",
                  },
                ]}
                data={validRows}
                emptyMessage="No valid employees found."
                rowKey={(row) => row.row_number}
              />
            </Stack>
          ) : null}

          {invalidRows.length > 0 ? (
            <Stack gap="xs">
              <Title order={5}>Rows with errors</Title>
              <AppTable<UploadEmployeeRow>
                columns={[
                  {
                    key: "row",
                    label: "Row",
                    render: (row) => row.row_number,
                    width: 72,
                  },
                  {
                    key: "name",
                    label: "Name",
                    render: (row) => row.full_name || "-",
                  },
                  {
                    key: "email",
                    label: "Email",
                    render: (row) => row.email || "-",
                  },
                  {
                    key: "errors",
                    label: "Errors",
                    render: (row) => (
                      <Stack gap={2}>
                        {row.errors.map((error) => (
                          <Text c="red" key={error} size="sm">
                            {error}
                          </Text>
                        ))}
                      </Stack>
                    ),
                  },
                ]}
                data={invalidRows}
                emptyMessage="No invalid rows found."
                rowKey={(row) => row.row_number}
              />
            </Stack>
          ) : null}
        </Stack>
      </Paper>
    </Stack>
  );
}
