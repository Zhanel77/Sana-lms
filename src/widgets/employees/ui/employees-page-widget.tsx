"use client";

import {
  ActionIcon,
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
} from "@mantine/core";
import { useDebouncedValue } from "@mantine/hooks";
import { notifications } from "@mantine/notifications";
import {
  IconChevronDown,
  IconChevronUp,
  IconDotsVertical,
  IconFileSpreadsheet,
  IconPencil,
  IconSearch,
  IconTrash,
  IconUserPlus,
} from "@tabler/icons-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useSession } from "next-auth/react";

import type {
  CreateEmployeeInput,
  Employee,
  UpdateEmployeeInput,
} from "@/entities/employee/model/employee";
import {
  useCreateEmployee,
  useDeleteEmployees,
  useEmployees,
  useUpdateEmployee,
} from "@/features/employees/model/use-employees";
import { useDZO, useDZOForCurrentUser } from "@/features/dzo/model/use-dzo";
import { DeleteEmployeeModal } from "@/features/employees/ui/delete-employee-modal";
import { EmployeeFormModal } from "@/features/employees/ui/employee-form-modal";
import { EmptyState } from "@/shared/ui/empty-state";
import { ErrorState } from "@/shared/ui/error-state";
import { ACCESS_POLICY } from "@/shared/lib/access-policy";
import { hasAnyRole } from "@/shared/lib/rbac";
import { semanticColors } from "@/shared/theme/tokens";

const COL_CHECKBOX = 48;
const COL_NAME = "22%";
const COL_EMAIL = "25%";
const COL_POSITION = "20%";
const COL_STATUS = "15%";
const COL_ACTION = "10%";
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
  const roles = session?.roles ?? [];

  // ACCESS_POLICY: только SA и ADM могут управлять сотрудниками (создавать, редактировать, удалять)
  const canManage = hasAnyRole(roles, ACCESS_POLICY.actions.employeesManage);
  const canFilterByDzo = hasAnyRole(roles, ["SA", "ADM"]);
  const isHR = !canFilterByDzo;

  const [search, setSearch] = useState("");
  const [dzoId, setDzoId] = useState<string | null>(null);
  const [statusFilter, setStatusFilter] = useState<string | null>(null);
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
  const [createOpened, setCreateOpened] = useState(false);
  const [deleteOpened, setDeleteOpened] = useState(false);
  const [editingEmployee, setEditingEmployee] = useState<Employee | null>(null);
  const [deletingEmployee, setDeletingEmployee] = useState<Employee | null>(null);
  const [createDefaultDzoId, setCreateDefaultDzoId] = useState<string | null>(null);
  // Аккордион: Set из dzoName которые свёрнуты
  const [collapsedDzo, setCollapsedDzo] = useState<Set<string>>(new Set());

  const [debouncedSearch] = useDebouncedValue(search, 400);
  const searchParam = debouncedSearch.length >= 3 ? debouncedSearch : undefined;

  const dzoQuery = useDZO();
  const dzoForUserQuery = useDZOForCurrentUser();

  const hrDzoId =
    isHR && dzoForUserQuery.data?.length === 1 ? dzoForUserQuery.data[0].id : null;
  const effectiveDzoId = isHR ? hrDzoId : (dzoId ?? undefined);

  const employeesQuery = useEmployees({
    search: searchParam,
    dzoId: effectiveDzoId ?? undefined,
  });
  const createMutation = useCreateEmployee();
  const updateMutation = useUpdateEmployee();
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

  const dzoSelectOptions = [
    { label: "Все ДЗО", value: "" },
    ...(dzoQuery.data ?? []).map((d) => ({ label: d.name, value: d.id })),
  ];
  const dzoFormOptions = (dzoForUserQuery.data ?? []).map((d) => ({
    label: d.name,
    value: d.id,
  }));

  function toggleCollapse(dzoName: string) {
    setCollapsedDzo((prev) => {
      const next = new Set(prev);
      if (next.has(dzoName)) next.delete(dzoName);
      else next.add(dzoName);
      return next;
    });
  }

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

  async function handleUpdate(values: UpdateEmployeeInput) {
    if (!editingEmployee) return;
    try {
      await updateMutation.mutateAsync({ id: editingEmployee.id, input: values });
      setEditingEmployee(null);
      notifications.show({
        color: "success",
        message: "Сотрудник обновлён.",
        title: "Обновлено",
      });
    } catch {
      notifications.show({
        color: "error",
        message: "Не удалось обновить сотрудника.",
        title: "Ошибка",
      });
    }
  }

  async function handleDeleteSingle() {
    if (!deletingEmployee) return;
    try {
      await deleteMutation.mutateAsync([deletingEmployee.id]);
      setDeletingEmployee(null);
      notifications.show({
        color: "success",
        message: "Сотрудник удалён.",
        title: "Удалено",
      });
    } catch {
      notifications.show({
        color: "error",
        message: "Не удалось удалить сотрудника.",
        title: "Ошибка",
      });
    }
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

        {/* ACCESS_POLICY.actions.employeesManage: кнопки добавления/удаления только для SA и ADM */}
        {canManage && (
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
                  onClick={() => {
                    setCreateDefaultDzoId(null);
                    setCreateOpened(true);
                  }}
                >
                  одного сотрудника
                </Menu.Item>
                <Menu.Item
                  leftSection={<IconFileSpreadsheet size={16} />}
                  onClick={() => router.push("/employees/import")}
                >
                  таблицу сотрудников
                </Menu.Item>
              </Menu.Dropdown>
            </Menu>
          </Group>
        )}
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
          {canFilterByDzo && (
            <Select
              data={dzoSelectOptions}
              onChange={(v) => setDzoId(v || null)}
              value={dzoId ?? ""}
              disabled={dzoQuery.isLoading}
              styles={filterSelectStyles}
            />
          )}
          <Select
            data={statusOptions}
            onChange={(v) => setStatusFilter(v || null)}
            value={statusFilter ?? ""}
            styles={filterSelectStyles}
          />
        </Group>
      </Box>

      {employeesQuery.isLoading && (
        <Group justify="center" py="xl">
          <Loader size="sm" />
          <Text c="dimmed">Загрузка...</Text>
        </Group>
      )}

      {employeesQuery.isError && (
        <ErrorState
          description="Не удалось загрузить список сотрудников"
          title="Ошибка загрузки"
        />
      )}

      {!employeesQuery.isLoading && !employeesQuery.isError && employees.length === 0 && (
        <EmptyState description="Сотрудники не найдены" title="Ничего не найдено" />
      )}

      {!employeesQuery.isLoading && !employeesQuery.isError && employees.length > 0 && (
        <Stack gap="md">
          {Object.entries(grouped).map(([dzoName, dzoEmployees]) => {
            const isCollapsed = collapsedDzo.has(dzoName);
            const selectedInGroup = dzoEmployees.filter((e) => selectedIds.has(e.id));
            const allSelected = selectedInGroup.length === dzoEmployees.length;
            const someSelected = selectedInGroup.length > 0 && !allSelected;

            return (
              <Box
                key={dzoName}
                style={{
                  background: "#fff",
                  borderRadius: 12,
                  boxShadow: "0 1px 4px rgba(0,0,0,0.06)",
                  overflow: "hidden",
                }}
              >
                {/* Заголовок аккордиона */}
                <Group
                  justify="space-between"
                  align="center"
                  style={{
                    padding: "14px 20px",
                    cursor: "pointer",
                    borderBottom: isCollapsed
                      ? "none"
                      : `1px solid ${semanticColors.primaryMuted}`,
                    userSelect: "none",
                  }}
                  onClick={() => toggleCollapse(dzoName)}
                >
                  <Group gap="sm" align="center">
                    <ActionIcon
                      variant="subtle"
                      color="gray"
                      size="sm"
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleCollapse(dzoName);
                      }}
                    >
                      {isCollapsed ? (
                        <IconChevronDown size={16} color="#868E96" />
                      ) : (
                        <IconChevronUp size={16} color="#868E96" />
                      )}
                    </ActionIcon>
                    <Text
                      style={{ fontSize: rem(15), fontWeight: 600, color: "#1A1A1A" }}
                    >
                      {dzoName}
                    </Text>
                    <Text style={{ fontSize: rem(13), color: semanticColors.textMuted }}>
                      {dzoEmployees.length} сотр.
                    </Text>
                  </Group>

                  {/* ACCESS_POLICY.actions.employeesManage: кнопка «Добавить» в шапке группы только для SA и ADM */}
                  {canManage && (
                    <Button
                      size="xs"
                      onClick={(e) => {
                        e.stopPropagation();
                        setCreateDefaultDzoId(dzoEmployees[0]?.dzoId ?? null);
                        setCreateOpened(true);
                      }}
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
                  )}
                </Group>

                {/* Таблица — сворачивается */}
                <Box style={{ display: isCollapsed ? "none" : "block" }}>
                  <Table style={{ tableLayout: "fixed", width: "100%" }}>
                    <TableThead>
                      <TableTr>
                        {/* ACCESS_POLICY.actions.employeesManage: чекбоксы только для SA и ADM */}
                        {canManage && (
                          <TableTh style={{ width: COL_CHECKBOX }}>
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
                        )}
                        <TableTh
                          style={{
                            width: COL_NAME,
                            color: HEADER_COLOR,
                            fontSize: rem(13),
                          }}
                        >
                          Имя
                        </TableTh>
                        <TableTh
                          style={{
                            width: COL_EMAIL,
                            color: HEADER_COLOR,
                            fontSize: rem(13),
                          }}
                        >
                          Почта
                        </TableTh>
                        <TableTh
                          style={{
                            width: COL_POSITION,
                            color: HEADER_COLOR,
                            fontSize: rem(13),
                          }}
                        >
                          Должность
                        </TableTh>
                        <TableTh
                          style={{
                            width: COL_STATUS,
                            color: HEADER_COLOR,
                            fontSize: rem(13),
                          }}
                        >
                          Статус
                        </TableTh>
                        {/* ACCESS_POLICY.actions.employeesManage: колонка «Действие» только для SA и ADM */}
                        {canManage && (
                          <TableTh
                            style={{
                              width: COL_ACTION,
                              color: HEADER_COLOR,
                              fontSize: rem(13),
                              textAlign: "right",
                              paddingRight: rem(16),
                            }}
                          >
                            Действие
                          </TableTh>
                        )}
                      </TableTr>
                    </TableThead>
                    <TableTbody>
                      {dzoEmployees.map((emp) => (
                        <TableTr
                          key={emp.id}
                          onClick={() => router.push(`/employees/${emp.id}`)}
                          style={{ cursor: "pointer" }}
                        >
                          {/* ACCESS_POLICY.actions.employeesManage: чекбокс строки только для SA и ADM */}
                          {canManage && (
                            <TableTd
                              style={{ width: COL_CHECKBOX }}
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
                          )}
                          <TableTd style={{ width: COL_NAME }}>
                            <Text
                              style={{ fontSize: rem(14), color: "#1A1A1A" }}
                              lineClamp={1}
                            >
                              {emp.fullName}
                            </Text>
                          </TableTd>
                          <TableTd style={{ width: COL_EMAIL }}>
                            <Text
                              style={{ fontSize: rem(14), color: "#1A1A1A" }}
                              lineClamp={1}
                            >
                              {emp.email}
                            </Text>
                          </TableTd>
                          <TableTd style={{ width: COL_POSITION }}>
                            <Text
                              style={{ fontSize: rem(14), color: "#1A1A1A" }}
                              lineClamp={1}
                            >
                              {emp.positionName}
                            </Text>
                          </TableTd>
                          <TableTd style={{ width: COL_STATUS }}>
                            <StatusBadge isActive={emp.isActive} />
                          </TableTd>
                          {/* ACCESS_POLICY.actions.employeesManage: меню действий только для SA и ADM */}
                          {canManage && (
                            <TableTd
                              style={{
                                width: COL_ACTION,
                                textAlign: "right",
                                paddingRight: rem(12),
                              }}
                              onClick={(e) => e.stopPropagation()}
                            >
                              <Menu position="bottom-end" shadow="sm" withinPortal>
                                <Menu.Target>
                                  <ActionIcon variant="subtle" color="gray" size="sm">
                                    <IconDotsVertical size={16} />
                                  </ActionIcon>
                                </Menu.Target>
                                <Menu.Dropdown>
                                  <Menu.Item
                                    leftSection={<IconPencil size={15} />}
                                    onClick={() => setEditingEmployee(emp)}
                                  >
                                    Изменить
                                  </Menu.Item>
                                  <Menu.Item
                                    leftSection={<IconTrash size={15} />}
                                    color="red"
                                    onClick={() => setDeletingEmployee(emp)}
                                  >
                                    Удалить
                                  </Menu.Item>
                                </Menu.Dropdown>
                              </Menu>
                            </TableTd>
                          )}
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

      {canManage && (
        <>
          <EmployeeFormModal
            dzoOptions={dzoFormOptions}
            dzoLocked={isHR}
            defaultDzoId={createDefaultDzoId ?? undefined}
            loading={createMutation.isPending}
            mode="create"
            onClose={() => setCreateOpened(false)}
            onSubmit={handleCreate}
            opened={createOpened}
            canAssignRole={canManage}
          />
          <DeleteEmployeeModal
            count={selectedIds.size}
            loading={deleteMutation.isPending}
            onClose={() => setDeleteOpened(false)}
            onConfirm={handleDelete}
            opened={deleteOpened}
          />
          {/* Редактирование одного сотрудника */}
          <EmployeeFormModal
            dzoOptions={dzoFormOptions}
            dzoLocked={isHR}
            initialValue={editingEmployee ?? undefined}
            loading={updateMutation.isPending}
            mode="edit"
            onClose={() => setEditingEmployee(null)}
            onSubmit={handleUpdate}
            opened={Boolean(editingEmployee)}
            canAssignRole={canManage}
          />
          {/* Удаление одного сотрудника */}
          <DeleteEmployeeModal
            count={1}
            loading={deleteMutation.isPending}
            onClose={() => setDeletingEmployee(null)}
            onConfirm={handleDeleteSingle}
            opened={Boolean(deletingEmployee)}
          />
        </>
      )}
    </Stack>
  );
}
