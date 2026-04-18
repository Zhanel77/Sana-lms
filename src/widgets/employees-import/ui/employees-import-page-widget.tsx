"use client";

import { Paper, Stack, Text, Title } from "@mantine/core";
import { notifications } from "@mantine/notifications";
import { useState } from "react";

import { EmployeeImportDropzone } from "@/features/employees-import/ui/employee-import-dropzone";
import {
  EmployeeImportError,
  importEmployeesFile,
  type ImportEmployeesResponse,
} from "@/infrastructure/api/employees-import/employees-import.api";
import { AppButton } from "@/shared/ui/app-button";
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
  const [importResult, setImportResult] =
    useState<ImportEmployeesResponse | null>(null);
  const [importError, setImportError] = useState<string | null>(null);
  const [isImporting, setIsImporting] = useState(false);

  function handleFileSelect(file: File) {
    const validationError = validateImportFile(file);

    setSelectedFile(validationError ? null : file);
    setFileError(validationError);
    setImportError(null);
    setImportResult(null);
  }

  function handleFileReset() {
    setSelectedFile(null);
    setFileError(null);
    setImportError(null);
    setImportResult(null);
  }

  async function handleImport() {
    if (!selectedFile) {
      return;
    }

    setIsImporting(true);
    setImportResult(null);
    setImportError(null);

    try {
      const result = await importEmployeesFile(selectedFile);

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

  return (
    <Stack gap="lg" maw={1200} mx="auto">
      <PageHeader
        actions={
          <AppButton
            disabled={!selectedFile || Boolean(fileError)}
            loading={isImporting}
            onClick={handleImport}
          >
            Import employees
          </AppButton>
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
        <Stack gap={4}>
          <Title order={4}>Import result</Title>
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
          ) : (
            <Text c="dimmed">
              Import results will appear here after the file is sent.
            </Text>
          )}
        </Stack>
      </Paper>
    </Stack>
  );
}
