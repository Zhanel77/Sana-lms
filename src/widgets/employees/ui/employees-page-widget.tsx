"use client";

import {
  Box,
  Button,
  Checkbox,
  Group,
  Loader,
  Menu,
  rem,
  Select,
  Stack,
  Table,
  TableTbody,
  TableTd,
  TableTh,
  TableThead,
  TableTr,
  Text,
  TextInput,
  useMantineTheme,
} from "@mantine/core";
import { useDebouncedValue } from "@mantine/hooks";
import { notifications } from "@mantine/notifications";
import {
  IconChevronDown,
  IconFileSpreadsheet,
  IconSearch,
  IconUserPlus,
} from "@tabler/icons-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useSession } from "next-auth/react";

import type { CreateEmployeeInput } from "@/entities/employee/model/employee";
import {
  useCreateEmployee,
  useDeleteEmployees,
  useEmployees,
} from "@/features/employees/model/use-employees";
import { useDZO } from "@/features/dzo/model/use-dzo";
import { DeleteEmployeeModal } from "@/features/employees/ui/delete-employee-modal";
import { EmployeeFormModal } from "@/features/employees/ui/employee-form-modal";
import { UploadEmployeesModal } from "@/features/employees/ui/upload-employees-modal";
import { PageHeader } from "@/shared/ui/page-header";
import { EmptyState } from "@/shared/ui/empty-state";
import { ErrorState } from "@/shared/ui/error-state";
import { semanticColors } from "@/shared/theme/tokens";

const HEADER_COLOR = semanticColors.textMuted;

function StatusBadge({ isActive }: { isActive: boolean }) {
  const color = isActive ? semanticColors.success : semanticColors.error;
  return (
    <Group
      gap={6}
      wrap="nowrap"
      style={{
        display: "inline-flex",
        alignItems: "center",
        border: `1px solid ${color}`,
        borderRadius: 20,
        padding: "3px 10px",
        background: "#fff",
      }}
    >
      <Box
        style={{
          width: 7,
          height: 7,
          borderRadius: "50%",
          background: color,
          flexShrink: 0,
        }}
      />
      <Text
        style={{
          fontSize: rem(11),
          fontWeight: 600,
          color: semanticColors.textBlack,
          letterSpacing: "0.03em",
          whiteSpace: "nowrap",
        }}
      >
        {isActive ? "АКТИВЕН" : "НЕ АКТИВЕН"}
      </Text>
    </Group>
  );
}

export function EmployeesPageWidget() {
  const router = useRouter();
  const { data: session } = useSession();

  const [search, setSearch] = useState("");
  const [dzoId, setDzoId] = useState<string | null>(null);
  const [statusFilter, setStatusFilter] = useState<string | null>(null);
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
  const [createOpened, setCreateOpened] = useState(false);
  const [uploadOpened, setUploadOpened] = useState(false);
  const [deleteOpened, setDeleteOpened] = useState(false);

  const [debouncedSearch] = useDebouncedValue(search, 400);
  const searchParam = debouncedSearch.length >= 3 ? debouncedSearch : undefined;

  const employeesQuery = useEmployees({ search: searchParam, dzoId: dzoId ?? undefined });
  const dzoQuery = useDZO();
  const createMutation = useCreateEmployee();
  const deleteMutation = useDeleteEmployees();

  const allEmployees = employeesQuery.data ?? [];
  const employees = statusFilter
    ? allEmployees.filter((e) => (statusFilter === "active" ? e.isActive : !e.isActive))
    : allEmployees;

  const grouped = employees.reduce<Record<string, typeof employees>>((acc, emp) => {
    if (!acc[emp.dzoName]) acc[emp.dzoName] = [];
    acc[emp.dzoName].push(emp);
    return acc;
  }, {});

  const showSearchHint = search.length > 0 && search.length < 3;
  const hasSelection = selectedIds.size > 0;

  // Реальные ДЗО из API — для фильтра и формы
  const dzoSelectOptions = [
    { label: "Все ДЗО", value: "" },
    ...(dzoQuery.data ?? []).map((d) => ({ label: d.name, value: d.id })),
  ];

  // Для формы добавления — без "Все ДЗО"
  const dzoFormOptions = (dzoQuery.data ?? []).map((d) => ({
    label: d.name,
    value: d.id,
  }));

  async function handleCreate(values: CreateEmployeeInput) {
    try {
      await createMutation.mutateAsync(values);
      setCreateOpened(false);
      notifications.show({
        color: "success",
        message: "Сотрудник успешно добавлен.",
        title: "Добавлен",
      });
    } catch (e) {
      const msg = e instanceof Error ? e.message : "";
      notifications.show({
        color: "error",
        message:
          msg === "EMAIL_ALREADY_EXISTS"
            ? "Email уже используется."
            : "Не удалось добавить сотрудника.",
        title: "Ошибка",
      });
    }
  }

  async function handleDelete() {
    await deleteMutation.mutateAsync([...selectedIds]);
    setSelectedIds(new Set());
    setDeleteOpened(false);
    notifications.show({
      color: "success",
      message: "Сотрудники удалены.",
      title: "Удалено",
    });
  }

  const statusOptions = [
    { label: "Все статусы", value: "" },
    { label: "Активен", value: "active" },
    { label: "Не активен", value: "inactive" },
  ];

  const filterSelectStyles = {
    input: {
      height: 36,
      border: "1.5px solid #94A3B8",
      borderRadius: 8,
      fontSize: rem(14),
      minWidth: 160,
      background: "#fff",
    },
  };

  return (
    <Stack gap={0} style={{ padding: rem(32), background: "#F8FAFC", minHeight: "100%" }}>
      {/* Header */}
      <Group justify="space-between" align="flex-start" mb={rem(4)}>
        <Box>
          <Text
            style={{
              fontSize: rem(26),
              fontWeight: 700,
              color: "#1A1A1A",
              lineHeight: 1.2,
            }}
          >
            Сотрудники
          </Text>
          <Text
            style={{ fontSize: rem(14), color: semanticColors.textMuted, marginTop: 4 }}
          >
            Управление сотрудниками клиента и их организационной принадлежностью.
          </Text>
        </Box>
        <Group gap="sm" align="center" mt={rem(4)}>
          <Button
            onClick={() => hasSelection && setDeleteOpened(true)}
            style={{
              background: hasSelection ? semanticColors.error : "#FFF5F5",
              border: "none",
              color: hasSelection ? "#fff" : semanticColors.error,
              fontWeight: 600,
              cursor: hasSelection ? "pointer" : "default",
              borderRadius: 8,
              height: 38,
            }}
          >
            Удалить
          </Button>
          <Menu position="bottom-end" shadow="sm">
            <Menu.Target>
              <Button
                rightSection={<IconChevronDown size={16} />}
                style={{
                  background: semanticColors.primary,
                  borderRadius: 8,
                  height: 38,
                  fontWeight: 600,
                }}
              >
                Добавить
              </Button>
            </Menu.Target>
            <Menu.Dropdown>
              <Menu.Item
                leftSection={<IconUserPlus size={16} />}
                onClick={() => setCreateOpened(true)}
              >
                одного сотрудника
              </Menu.Item>
              <Menu.Item
                leftSection={<IconFileSpreadsheet size={16} />}
                onClick={() => setUploadOpened(true)}
              >
                таблицу сотрудников
              </Menu.Item>
            </Menu.Dropdown>
          </Menu>
        </Group>
      </Group>

      {/* Filters */}
      <Box
        style={{
          background: "#fff",
          borderRadius: 12,
          padding: "16px 20px",
          marginTop: rem(24),
          marginBottom: rem(16),
          boxShadow: "0 1px 4px rgba(0,0,0,0.06)",
        }}
      >
        <Group gap="sm" align="flex-start">
          <Box style={{ flex: 1, maxWidth: 360 }}>
            <TextInput
              leftSection={<IconSearch size={16} color="#94A3B8" />}
              onChange={(e) => setSearch(e.currentTarget.value)}
              placeholder="Поиск"
              value={search}
              styles={{
                input: {
                  height: 36,
                  border: "1.5px solid #94A3B8",
                  borderRadius: 8,
                  fontSize: rem(14),
                  background: "#fff",
                },
              }}
            />
            {showSearchHint && (
              <Text
                style={{ fontSize: rem(12), color: semanticColors.error, marginTop: 4 }}
              >
                Введите не менее 3 символов
              </Text>
            )}
          </Box>
          <Select
            data={dzoSelectOptions}
            onChange={(v) => setDzoId(v || null)}
            value={dzoId ?? ""}
            disabled={dzoQuery.isLoading}
            styles={filterSelectStyles}
          />
          <Select
            data={statusOptions}
            onChange={(v) => setStatusFilter(v || null)}
            value={statusFilter ?? ""}
            styles={filterSelectStyles}
          />
        </Group>
      </Box>

      {/* Loading */}
      {employeesQuery.isLoading && (
        <Group justify="center" py="xl">
          <Loader size="sm" />
          <Text c="dimmed">Загрузка...</Text>
        </Group>
      )}

      {/* Error */}
      {employeesQuery.isError && (
        <ErrorState
          description="Не удалось загрузить список сотрудников"
          title="Ошибка загрузки"
        />
      )}

      {/* Empty */}
      {!employeesQuery.isLoading && !employeesQuery.isError && employees.length === 0 && (
        <EmptyState description="Сотрудники не найдены" title="Ничего не найдено" />
      )}

      {/* Tables grouped by DZO */}
      {!employeesQuery.isLoading && !employeesQuery.isError && employees.length > 0 && (
        <Stack gap="xl">
          {Object.entries(grouped).map(([dzoName, dzoEmployees]) => {
            const selectedInGroup = dzoEmployees.filter((e) => selectedIds.has(e.id));
            const allSelected = selectedInGroup.length === dzoEmployees.length;
            const someSelected = selectedInGroup.length > 0 && !allSelected;

            return (
              <Box key={dzoName}>
                <Box
                  style={{
                    background: "#fff",
                    borderRadius: 12,
                    boxShadow: "0 1px 4px rgba(0,0,0,0.06)",
                    overflow: "hidden",
                  }}
                >
                  <Group
                    justify="space-between"
                    align="center"
                    style={{ padding: "16px 20px 12px" }}
                  >
                    <Text
                      style={{ fontSize: rem(15), fontWeight: 600, color: "#1A1A1A" }}
                    >
                      {dzoName}
                    </Text>
                    <Button
                      onClick={() => setCreateOpened(true)}
                      size="xs"
                      style={{
                        background: semanticColors.primary,
                        borderRadius: 8,
                        fontWeight: 600,
                        fontSize: rem(13),
                        height: 32,
                        paddingLeft: 14,
                        paddingRight: 14,
                      }}
                    >
                      Добавить
                    </Button>
                  </Group>

                  <Table>
                    <TableThead>
                      <TableTr>
                        <TableTh style={{ width: 48 }}>
                          <Checkbox
                            checked={allSelected}
                            indeterminate={someSelected}
                            onChange={() => {
                              setSelectedIds((prev) => {
                                const next = new Set(prev);
                                if (allSelected)
                                  dzoEmployees.forEach((e) => next.delete(e.id));
                                else dzoEmployees.forEach((e) => next.add(e.id));
                                return next;
                              });
                            }}
                            radius="sm"
                            styles={{ input: { cursor: "pointer", borderRadius: 4 } }}
                          />
                        </TableTh>
                        <TableTh style={{ color: HEADER_COLOR, fontSize: rem(13) }}>
                          Имя
                        </TableTh>
                        <TableTh style={{ color: HEADER_COLOR, fontSize: rem(13) }}>
                          Почта
                        </TableTh>
                        <TableTh style={{ color: HEADER_COLOR, fontSize: rem(13) }}>
                          Позиция
                        </TableTh>
                        <TableTh style={{ color: HEADER_COLOR, fontSize: rem(13) }}>
                          Статус
                        </TableTh>
                      </TableTr>
                    </TableThead>
                    <TableTbody>
                      {dzoEmployees.map((emp) => (
                        <TableTr
                          key={emp.id}
                          onClick={() => router.push(`/employees/${emp.id}`)}
                          style={{ cursor: "pointer" }}
                        >
                          <TableTd
                            style={{ width: 48 }}
                            onClick={(e) => e.stopPropagation()}
                          >
                            <Checkbox
                              checked={selectedIds.has(emp.id)}
                              onChange={() =>
                                setSelectedIds((prev) => {
                                  const next = new Set(prev);
                                  if (next.has(emp.id)) next.delete(emp.id);
                                  else next.add(emp.id);
                                  return next;
                                })
                              }
                              radius="sm"
                              styles={{
                                input: {
                                  cursor: "pointer",
                                  borderRadius: 4,
                                  backgroundColor: selectedIds.has(emp.id)
                                    ? semanticColors.primary
                                    : undefined,
                                  borderColor: selectedIds.has(emp.id)
                                    ? semanticColors.primary
                                    : undefined,
                                },
                              }}
                            />
                          </TableTd>
                          <TableTd>
                            <Text style={{ fontSize: rem(14), color: "#1A1A1A" }}>
                              {emp.fullName}
                            </Text>
                          </TableTd>
                          <TableTd>
                            <Text style={{ fontSize: rem(14), color: "#1A1A1A" }}>
                              {emp.email}
                            </Text>
                          </TableTd>
                          <TableTd>
                            <Text style={{ fontSize: rem(14), color: "#1A1A1A" }}>
                              {emp.positionName}
                            </Text>
                          </TableTd>
                          <TableTd>
                            <StatusBadge isActive={emp.isActive} />
                          </TableTd>
                        </TableTr>
                      ))}
                    </TableTbody>
                  </Table>
                </Box>
              </Box>
            );
          })}
        </Stack>
      )}

      <EmployeeFormModal
        dzoOptions={dzoFormOptions}
        loading={createMutation.isPending}
        mode="create"
        onClose={() => setCreateOpened(false)}
        onSubmit={handleCreate}
        opened={createOpened}
      />
      <UploadEmployeesModal
        onClose={() => setUploadOpened(false)}
        opened={uploadOpened}
      />
      <DeleteEmployeeModal
        count={selectedIds.size}
        loading={deleteMutation.isPending}
        onClose={() => setDeleteOpened(false)}
        onConfirm={handleDelete}
        opened={deleteOpened}
      />
    </Stack>
  );
}
