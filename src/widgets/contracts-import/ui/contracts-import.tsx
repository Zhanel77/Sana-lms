"use client";

import { useRef, useState } from "react";
import {
  Badge,
  Button,
  CloseButton,
  Divider,
  Group,
  Paper,
  Stack,
  Table,
  Text,
  Title,
} from "@mantine/core";
import { notifications } from "@mantine/notifications";
import { useRouter } from "next/navigation";
import { IconAlertCircle, IconCheck, IconUpload } from "@tabler/icons-react";
import { formatContractImportMessage } from "@/infrastructure/api/contracts-import/contracts-import-error";

import styles from "./contracts-import.module.scss";

interface ContractsImportProps {
  onClose?: () => void;
  onImported?: () => void | Promise<void>;
}

export function ContractsImport({ onClose, onImported }: ContractsImportProps) {
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const router = useRouter();

  const [isImporting, setIsImporting] = useState(false);
  const [errors, setErrors] = useState<string[]>([]);
  const [uploadedFileName, setUploadedFileName] = useState("");

  function handleChooseFile() {
    fileInputRef.current?.click();
  }

  async function handleFileChange(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];

    if (!file) return;

    setUploadedFileName(file.name);
    setErrors([]);

    try {
      setIsImporting(true);

      const clientModule = await import(
        "@/infrastructure/api/encore/generated/client"
      );

      const { default: Client, Local } = clientModule;
      const client = new Client(Local);

      const result = await client.contractssuppliers.ImportContracts();

      if (result.failed > 0) {
        setErrors(result.errors.map(formatContractImportMessage));

        notifications.show({
          message: "Импорт завершён с ошибками",
          color: "red",
          icon: <IconAlertCircle size={16} />,
        });

        return;
      }

      notifications.show({
        message: `Импортировано договоров: ${result.imported}`,
        color: "green",
        icon: <IconCheck size={16} />,
      });

      await onImported?.();
    } catch (error) {
      console.error(error);

      notifications.show({
        message: "Не удалось импортировать договоры",
        color: "red",
        icon: <IconAlertCircle size={16} />,
      });
    } finally {
      setIsImporting(false);
      event.target.value = "";
    }
  }

  return (
    <div className={styles.page}>
      <Group justify="space-between" align="flex-start" className={styles.header}>
        <div>
          <Title order={2}>Импорт договоров</Title>
          <Text c="dimmed" mt={4}>
            Загрузите .xlsx или .csv файл, проверьте данные и импортируйте договоры в базу.
          </Text>
        </div>

        <Group>
          <Button disabled color="gray" size="md">
            Импортировать выбранные (0)
          </Button>

          <CloseButton size="xl" onClick={() => router.push("/contracts")} />
        </Group>
      </Group>

      <Paper className={styles.card}>
        <div className={styles.dropzone} onClick={handleChooseFile}>
          <div className={styles.uploadIcon}>
            <IconUpload size={34} />
          </div>

          <Title order={3}>Загрузите таблицу договоров</Title>

          <Text c="dimmed" ta="center">
            Перетащите .xlsx или .csv файл сюда или выберите на компьютере
          </Text>

          <Button
            type="button"
            className={styles.chooseButton}
            onClick={(event) => {
              event.stopPropagation();
              handleChooseFile();
            }}
            loading={isImporting}
          >
            Выбрать файл
          </Button>

          {uploadedFileName ? (
            <Badge size="lg" variant="light">
              {uploadedFileName}
            </Badge>
          ) : null}

          <input
            ref={fileInputRef}
            type="file"
            accept=".xlsx,.csv"
            className={styles.hiddenInput}
            onChange={handleFileChange}
          />
        </div>

        <Text c="dimmed" mt="xl">
          Таблица должна иметь следующие поля: Поставщик, Номер договора,
          Дата подписания, Дата истечения, Процент НДС, Сумма договора,
          Сумма договора в иностранной валюте, Тип иностранной валюты.
        </Text>

        <Text fw={700} mt="lg" mb="sm">
          Пример:
        </Text>

        <div className={styles.exampleTableWrap}>
          <Table>
            <Table.Thead>
              <Table.Tr>
                <Table.Th>Поставщик</Table.Th>
                <Table.Th>Номер договора</Table.Th>
                <Table.Th>Дата подписания</Table.Th>
                <Table.Th>Дата истечения</Table.Th>
                <Table.Th>Процент НДС</Table.Th>
                <Table.Th>Сумма договора</Table.Th>
                <Table.Th>Сумма в валюте</Table.Th>
                <Table.Th>Валюта</Table.Th>
              </Table.Tr>
            </Table.Thead>

            <Table.Tbody>
              <Table.Tr>
                <Table.Td>ТОО "Поставщик Казахстан"</Table.Td>
                <Table.Td>№001-ОПРС/2026</Table.Td>
                <Table.Td>2026-01-15</Table.Td>
                <Table.Td>2027-01-15</Table.Td>
                <Table.Td>12</Table.Td>
                <Table.Td>1200000</Table.Td>
                <Table.Td>2500</Table.Td>
                <Table.Td>USD</Table.Td>
              </Table.Tr>
            </Table.Tbody>
          </Table>
        </div>
      </Paper>

      <Paper className={styles.resultCard}>
        <Title order={3}>Результат проверки</Title>
        <Text c="dimmed" mt={4}>
          Проверьте строки перед добавлением в базу.
        </Text>

        <Divider my="lg" />

        {errors.length > 0 ? (
          <Stack gap="xs">
            {errors.map((error, index) => (
              <Text key={`${error}-${index}`} c="red">
                • {error}
              </Text>
            ))}
          </Stack>
        ) : (
          <Text ta="center" c="dimmed" className={styles.emptyResult}>
            Загрузите файл для проверки данных
          </Text>
        )}
      </Paper>
    </div>
  );
}