"use client";

import { Paper, Stack, Text, Title } from "@mantine/core";
import { notifications } from "@mantine/notifications";
import { useState } from "react";

import { EmployeeImportDropzone } from "@/features/employees-import/ui/employee-import-dropzone";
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

  function handleFileSelect(file: File) {
    const validationError = validateImportFile(file);

    setSelectedFile(validationError ? null : file);
    setFileError(validationError);
  }

  function handleFileReset() {
    setSelectedFile(null);
    setFileError(null);
  }

  function handleImport() {
    notifications.show({
      color: "blue",
      message: "The import endpoint is not connected yet.",
      title: "Import is paused",
    });
  }

  return (
    <Stack gap="lg" maw={1200} mx="auto">
      <PageHeader
        actions={
          <AppButton disabled={!selectedFile || Boolean(fileError)} onClick={handleImport}>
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
          <Text c="dimmed">
            Import results will appear here after the backend endpoint is connected.
          </Text>
        </Stack>
      </Paper>
    </Stack>
  );
}
