"use client";

import {
  Badge,
  Box,
  Checkbox,
  CloseButton,
  Divider,
  Group,
  Paper,
  rem,
  SimpleGrid,
  Stack,
  Table,
  TableTbody,
  TableTd,
  TableTh,
  TableThead,
  TableTr,
  Text,
  Title,
} from "@mantine/core";
import { notifications } from "@mantine/notifications";
import { IconAlertCircle, IconCheck } from "@tabler/icons-react";
import { useRouter } from "next/navigation";
import { useState } from "react";

import { SupplierImportDropzone } from "@/features/suppliers/ui/supplier-import-dropzone";
import { supplierApi } from "@/infrastructure/api/suppliers/suppliers.api";
import { formatSupplierImportMessage } from "@/infrastructure/api/suppliers-import/supplier-import-error-message";
import { AppButton } from "@/shared/ui/app-button";
import { AppTable } from "@/shared/ui/app-table";
import { PageHeader } from "@/shared/ui/page-header";
import { supplierTypeLabels } from "@/entities/supplier/model/supplier";

type UploadSupplierRow = {
  row_number: number;
  name?: string;
  bin_or_iin?: string;
  type?: "LEGAL" | "INDIVIDUAL";
  is_valid: boolean;
  errors: string[];
  include: boolean;
};

type UploadResponse = {
  rows: UploadSupplierRow[];
  total_rows: number;
  valid_rows: number;
  invalid_rows: number;
  is_valid: boolean;
};

export function SuppliersImportPageWidget() {
  const router = useRouter();
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [fileError, setFileError] = useState<string | null>(null);
  const [uploadResult, setUploadResult] = useState<UploadResponse | null>(null);
  const [selectedRows, setSelectedRows] = useState<number[]>([]);
  const [isUploading, setIsUploading] = useState(false);
  const [isImporting, setIsImporting] = useState(false);

  const validRows = uploadResult?.rows.filter((row) => row.is_valid) ?? [];
  const invalidRows = uploadResult?.rows.filter((row) => !row.is_valid) ?? [];
  const validRowNumbers = validRows.map((row) => row.row_number);

  const allValidRowsSelected =
    validRowNumbers.length > 0 &&
    validRowNumbers.every((num) => selectedRows.includes(num));
  const someValidRowsSelected =
    selectedRows.length > 0 && selectedRows.length < validRowNumbers.length;

  const handleFileSelect = async (file: File) => {
    if (!file.name.toLowerCase().endsWith(".xlsx")) {
      setFileError("Поддерживаются только файлы .xlsx");
      return;
    }

    setSelectedFile(file);
    setFileError(null);
    setIsUploading(true);

    try {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = async () => {
        const base64 = (reader.result as string).split(",")[1];
        const result = (await supplierApi.uploadPreview(file.name, base64)) as UploadResponse;

        setUploadResult(result);
        setSelectedRows(
          result.rows.filter((r) => r.is_valid && r.include).map((r) => r.row_number)
        );

        notifications.show({
          color: result.invalid_rows > 0 ? "warning" : "success",
          icon: result.invalid_rows > 0 ? <IconAlertCircle size={18} /> : <IconCheck size={18} />,
          message: `Корректных строк: ${result.valid_rows}, с ошибками: ${result.invalid_rows}`,
          title: result.invalid_rows > 0 ? "Файл проверен с ошибками" : "Файл проверен",
        });
      };
    } catch (e: any) {
      setFileError("Не удалось прочитать файл");
      notifications.show({ title: "Ошибка", message: "Ошибка при чтении файла", color: "error" });
    } finally {
      setIsUploading(false);
    }
  };

  const handleImport = async () => {
    if (!selectedFile || selectedRows.length === 0) return;
    setIsImporting(true);
    try {
      const reader = new FileReader();
      reader.readAsDataURL(selectedFile);
      reader.onload = async () => {
        const base64 = (reader.result as string).split(",")[1];
        const res = await supplierApi.importSuppliers(selectedFile.name, base64, selectedRows);
        notifications.show({
          title: "Импорт завершен",
          message: `Успешно добавлено: ${res.imported_count} поставщиков`,
          color: "success",
        });
        router.push("/suppliers");
      };
    } catch (e: any) {
      notifications.show({ title: "Ошибка импорта", message: "Не удалось импортировать данные", color: "error" });
    } finally {
      setIsImporting(false);
    }
  };

  return (
    <Stack gap="xl" maw={1280} mx="auto" p={{ base: "md", md: "xl" }} style={{ width: "100%" }}>
      <PageHeader
        title="Импорт поставщиков"
        description="Загрузите .xlsx файл, проверьте данные и импортируйте поставщиков в базу."
        actions={
          <Group gap="sm" justify="flex-end">
            <AppButton
              color="primary"
              disabled={isUploading || !uploadResult || selectedRows.length === 0}
              loading={isImporting}
              onClick={handleImport}
              radius="sm"
            >
              Импортировать выбранные ({selectedRows.length})
            </AppButton>
            <CloseButton onClick={() => router.push("/suppliers")} size="lg" />
          </Group>
        }
      />

      <Paper shadow="xs">
        <Stack gap="md">
          <SupplierImportDropzone
            selectedFile={selectedFile}
            onFileSelect={handleFileSelect}
            onFileReset={() => {
              setSelectedFile(null);
              setUploadResult(null);
              setSelectedRows([]);
              setFileError(null);
            }}
            error={fileError}
          />
          <Text c="dimmed" size="sm">
            Таблица должна иметь следующие поля: Наименование, Тип (Юр. лицо / Физ. лицо), БИН/ИИН, Процент местного содержания.
          </Text>
          <Stack gap="xs">
            <Text fw={600} size="sm" c="ink.9">Пример:</Text>
            <Box style={{ border: `1px solid var(--mantine-color-ink-2)`, borderRadius: "var(--mantine-radius-md)", overflow: "hidden" }}>
              <Box style={{ overflowX: "auto" }}>
                <Table verticalSpacing="sm" style={{ minWidth: 600 }}>
                  <TableThead>
                    <TableTr style={{ background: "var(--mantine-color-ink-0)" }}>
                      <TableTh style={{ fontWeight: 700 }}>Наименование</TableTh>                      
                      <TableTh style={{ fontWeight: 700 }}>Тип</TableTh>
                      <TableTh style={{ fontWeight: 700 }}>БИН/ИИН</TableTh>
                      <TableTh style={{ fontWeight: 700 }}>Процент МС</TableTh>
                    </TableTr>
                  </TableThead>
                  <TableTbody>
                    <TableTr>
                      <TableTd>ТОО "Поставщик Казахстан"</TableTd>
                      <TableTd>123456789012</TableTd>  
                      <TableTd>Юридическое лицо</TableTd>
                      <TableTd>15.50</TableTd>
                    </TableTr>
                  </TableTbody>
                </Table>
              </Box>
            </Box>
          </Stack>
        </Stack>
      </Paper>

      <Paper shadow="xs">
        <Stack gap="lg">
          <Group align="center" justify="space-between">
            <Box>
              <Title order={4}>Результат проверки</Title>
              <Text c="dimmed" mt={4} size="sm">Проверьте строки перед добавлением в базу.</Text>
            </Box>
            {uploadResult && (
              <Badge color={uploadResult.is_valid ? "success" : "warning"} size="lg" variant="light">
                {uploadResult.is_valid ? "Готово к импорту" : "Требует внимания"}
              </Badge>
            )}
          </Group>

          {uploadResult && (
            <SimpleGrid cols={{ base: 1, sm: 3 }} spacing="md">
              <Box p="md" style={{ border: `1px solid var(--mantine-color-ink-2)`, borderRadius: "var(--mantine-radius-md)" }}>
                <Text c="dimmed" size="sm">Всего строк</Text>
                <Text fw={700} size="lg">{uploadResult.total_rows}</Text>
              </Box>
              <Box p="md" style={{ border: `1px solid var(--mantine-color-ink-2)`, borderRadius: "var(--mantine-radius-md)" }}>
                <Text c="dimmed" size="sm">Корректные</Text>
                <Text c="success.6" fw={700} size="lg">{uploadResult.valid_rows}</Text>
              </Box>
              <Box p="md" style={{ border: `1px solid var(--mantine-color-ink-2)`, borderRadius: "var(--mantine-radius-md)" }}>
                <Text c="dimmed" size="sm">С ошибками</Text>
                <Text c={uploadResult.invalid_rows > 0 ? "error.6" : "success.6"} fw={700} size="lg">
                  {uploadResult.invalid_rows}
                </Text>
              </Box>
            </SimpleGrid>
          )}

          {!uploadResult && (
            <Text c="dimmed" py="xl" ta="center">Загрузите файл для проверки данных</Text>
          )}

          {validRows.length > 0 && (
            <Stack gap="xs">
              <Divider my="sm" label="Корректные поставщики" labelPosition="center" />
              <Group justify="space-between">
                <Checkbox
                  label="Выбрать все"
                  checked={allValidRowsSelected}
                  indeterminate={someValidRowsSelected}
                  onChange={(e) => setSelectedRows(e.currentTarget.checked ? validRowNumbers : [])}
                  radius="xs"
                />
                <Text size="sm" c="dimmed">Выбрано: {selectedRows.length}</Text>
              </Group>
              <AppTable<UploadSupplierRow>
                data={validRows}
                rowKey={(r) => r.row_number}
                emptyMessage="Корректные строки не найдены"
                columns={[
                  {
                    key: "include",
                    label: "",
                    width: 50,
                    render: (r) => (
                      <Checkbox
                        checked={selectedRows.includes(r.row_number)}
                        onChange={(e) => {
                          const checked = e.currentTarget.checked;
                          setSelectedRows(prev => checked ? [...prev, r.row_number] : prev.filter(id => id !== r.row_number));
                        }}
                        radius="xs"
                      />
                    ),
                  },
                  { key: "row", label: "Стр.", width: 60, render: (r) => r.row_number },
                  { key: "name", label: "Наименование", render: (r) => r.name || "—" },
                  { key: "bin", label: "БИН/ИИН", render: (r) => <Text ff="monospace" size="sm">{r.bin_or_iin || "—"}</Text> },
                  { key: "type", label: "Тип", render: (r) => r.type ? supplierTypeLabels[r.type] : "—" },
                ]}
              />
            </Stack>
          )}

          {invalidRows.length > 0 && (
            <Stack gap="xs">
              <Divider my="sm" label="Строки с ошибками" labelPosition="center" color="error" />
              <AppTable<UploadSupplierRow>
                data={invalidRows}
                rowKey={(r) => r.row_number}
                emptyMessage="Ошибки не обнаружены"
                columns={[
                  { key: "row", label: "Стр.", width: 60, render: (r) => r.row_number },
                  { key: "bin", label: "БИН/ИИН", render: (r) => <Text ff="monospace" size="sm">{r.bin_or_iin || "—"}</Text> },
                  {
                    key: "errors",
                    label: "Ошибки",
                    render: (r) => (
                      <Stack gap={2}>
                        {r.errors.map((err, i) => (
                          <Text key={i} c="error.6" size="sm" fw={500}>
                            • {formatSupplierImportMessage(err)}
                          </Text>
                        ))}
                      </Stack>
                    ),
                  },
                ]}
              />
            </Stack>
          )}
        </Stack>
      </Paper>
    </Stack>
  );
}