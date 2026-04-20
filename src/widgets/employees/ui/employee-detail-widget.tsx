"use client";

import { Box, Button, Divider, Group, Loader, rem, Stack, Text } from "@mantine/core";
import { notifications } from "@mantine/notifications";
import { IconArrowLeft, IconPencil } from "@tabler/icons-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useSession } from "next-auth/react";

import type { UpdateEmployeeInput } from "@/entities/employee/model/employee";
import { useEmployee, useUpdateEmployee } from "@/features/employees/model/use-employees";
import { useDZO } from "@/features/dzo/model/use-dzo";
import { EmployeeFormModal } from "@/features/employees/ui/employee-form-modal";
import { ErrorState } from "@/shared/ui/error-state";
import { ACCESS_POLICY } from "@/shared/lib/access-policy";
import { hasAnyRole } from "@/shared/lib/rbac";
import { semanticColors } from "@/shared/theme/tokens";

function InfoRow({ label, value }: { label: string; value: string | null }) {
  return (
    <Group justify="space-between" py={rem(10)}>
      <Text
        style={{ fontSize: rem(14), color: semanticColors.textMuted, fontWeight: 500 }}
      >
        {label}
      </Text>
      <Text style={{ fontSize: rem(14), color: "#1A1A1A" }}>{value ?? "—"}</Text>
    </Group>
  );
}

export function EmployeeDetailWidget({ id }: { id: string }) {
  const router = useRouter();
  const employeeQuery = useEmployee(id);
  const updateMutation = useUpdateEmployee();
  const dzoQuery = useDZO();
  const { data: session } = useSession();
  const roles = session?.roles ?? [];

  // ACCESS_POLICY.actions.employeesManage: редактирование доступно только SA и ADM
  const canManage = hasAnyRole(roles, ACCESS_POLICY.actions.employeesManage);
  const canAssignRole = canManage;

  const [editOpened, setEditOpened] = useState(false);

  const dzoFormOptions = (dzoQuery.data ?? []).map((d) => ({
    label: d.name,
    value: d.id,
  }));

  const employee = employeeQuery.data;

  async function handleUpdate(values: UpdateEmployeeInput) {
    try {
      await updateMutation.mutateAsync({ id, input: values });
      setEditOpened(false);
      notifications.show({
        color: "success",
        message: "Изменения сохранены.",
        title: "Обновлено",
      });
    } catch (e) {
      const msg = e instanceof Error ? e.message : "";
      notifications.show({
        color: "error",
        message:
          msg === "EMAIL_ALREADY_EXISTS"
            ? "Email уже используется."
            : "Некорректный формат email.",
        title: "Ошибка",
      });
    }
  }

  if (employeeQuery.isLoading) {
    return (
      <Group justify="center" py="xl">
        <Loader size="sm" />
        <Text c="dimmed">Загрузка...</Text>
      </Group>
    );
  }

  if (employeeQuery.isError || !employee) {
    return (
      <ErrorState description="Не удалось загрузить данные сотрудника" title="Ошибка" />
    );
  }

  const isActive = employee.isActive;
  const statusColor = isActive ? semanticColors.success : semanticColors.error;
  const statusBg = isActive ? "#EBFBEE" : "#FFF5F5";

  return (
    <Box style={{ padding: rem(32), maxWidth: 800 }}>
      <Group justify="space-between" mb={rem(24)}>
        <Button
          leftSection={<IconArrowLeft size={16} />}
          onClick={() => router.push("/employees")}
          variant="subtle"
          color="gray"
          style={{
            background: "transparent",
            color: semanticColors.textMuted,
            border: "none",
            padding: 0,
          }}
        >
          Назад
        </Button>

        {/* ACCESS_POLICY.actions.employeesManage: кнопка «Редактировать» только для SA и ADM */}
        {canManage && (
          <Button
            leftSection={<IconPencil size={16} />}
            onClick={() => setEditOpened(true)}
            style={{ background: semanticColors.primary }}
          >
            Редактировать
          </Button>
        )}
      </Group>

      <Group justify="space-between" mb={rem(8)}>
        <Text style={{ fontSize: rem(22), fontWeight: 700, color: "#1A1A1A" }}>
          {employee.fullName}
        </Text>
        <Box
          style={{
            display: "flex",
            alignItems: "center",
            gap: 6,
            background: statusBg,
            borderRadius: 20,
            padding: "4px 14px",
          }}
        >
          <Box
            style={{ width: 8, height: 8, borderRadius: "50%", background: statusColor }}
          />
          <Text style={{ fontSize: rem(12), fontWeight: 600, color: statusColor }}>
            {isActive ? "АКТИВЕН" : "НЕ АКТИВЕН"}
          </Text>
        </Box>
      </Group>

      <Text
        style={{
          fontSize: rem(14),
          color: semanticColors.textMuted,
          marginBottom: rem(24),
        }}
      >
        {employee.positionName}
      </Text>

      <Divider color={semanticColors.primaryMuted} mb={rem(8)} />

      <Stack gap={0}>
        <InfoRow label="ДЗО" value={employee.dzoName} />
        <Divider color="#F1F5F9" />
        <InfoRow label="Email" value={employee.email} />
        <Divider color="#F1F5F9" />
        <InfoRow label="Позиция" value={employee.positionName} />
        <Divider color="#F1F5F9" />
        <InfoRow label="Департамент" value={employee.department} />
        <Divider color="#F1F5F9" />
        <InfoRow label="Направление" value={employee.direction} />
        <Divider color="#F1F5F9" />
        <InfoRow label="Внутренний номер" value={employee.internalPhone} />
        <Divider color="#F1F5F9" />
        <InfoRow label="Дата рождения" value={employee.birthDate} />
        <Divider color="#F1F5F9" />
        <InfoRow label="Краткое имя" value={employee.shortName} />
      </Stack>

      {/* ACCESS_POLICY.actions.employeesManage: модалка редактирования только для SA и ADM */}
      {canManage && editOpened && (
        <EmployeeFormModal
          canAssignRole={canAssignRole}
          dzoOptions={dzoFormOptions}
          initialValue={employee}
          loading={updateMutation.isPending}
          mode="edit"
          onClose={() => setEditOpened(false)}
          onSubmit={handleUpdate}
          opened
        />
      )}
    </Box>
  );
}
