"use client";

import {
  Box,
  Button,
  Divider,
  Group,
  Loader,
  rem,
  Stack,
  Text,
} from "@mantine/core";
import { notifications } from "@mantine/notifications";
import { IconArrowLeft, IconPencil } from "@tabler/icons-react";
import { useRouter } from "next/navigation";
import { useState } from "react";

import type { UpdateEmployeeInput } from "@/entities/employee/model/employee";
import {
  useEmployee,
  useUpdateEmployee,
} from "@/features/employees/model/use-employees";
import { EmployeeFormModal } from "@/features/employees/ui/employee-form-modal";
import { ErrorState } from "@/shared/ui/error-state";

const ACTIVE_COLOR = "#40C057";
const INACTIVE_COLOR = "#FA5252";
const ACTIVE_BG = "#EBFBEE";
const INACTIVE_BG = "#FFF5F5";
const LABEL_COLOR = "#475569";

function InfoRow({ label, value }: { label: string; value: string | null }) {
  return (
    <Group justify="space-between" py={rem(10)}>
      <Text style={{ fontSize: rem(14), color: LABEL_COLOR, fontWeight: 500 }}>
        {label}
      </Text>
      <Text style={{ fontSize: rem(14), color: "#1A1A1A" }}>
        {value ?? "—"}
      </Text>
    </Group>
  );
}

type EmployeeDetailWidgetProps = {
  id: string;
};

export function EmployeeDetailWidget({ id }: EmployeeDetailWidgetProps) {
  const router = useRouter();
  const employeeQuery = useEmployee(id);
  const updateMutation = useUpdateEmployee();
  const [editOpened, setEditOpened] = useState(false);

  const employee = employeeQuery.data;

  async function handleUpdate(values: UpdateEmployeeInput) {
    try {
      await updateMutation.mutateAsync({ id, input: values });
      setEditOpened(false);
      notifications.show({
        color: "green",
        message: "Изменения сохранены.",
        title: "Обновлено",
      });
    } catch (e) {
      const msg = e instanceof Error ? e.message : "";
      notifications.show({
        color: "red",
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
      <ErrorState
        description="Не удалось загрузить данные сотрудника"
        title="Ошибка"
      />
    );
  }

  return (
    <Box style={{ padding: rem(32), maxWidth: 800 }}>
      {/* Back + Edit */}
      <Group justify="space-between" mb={rem(24)}>
        <Button
          leftSection={<IconArrowLeft size={16} />}
          onClick={() => router.push("/employees")}
          style={{
            background: "transparent",
            color: "#475569",
            border: "none",
            padding: 0,
          }}
          variant="subtle"
        >
          Назад
        </Button>
        <Button
          leftSection={<IconPencil size={16} />}
          onClick={() => setEditOpened(true)}
          style={{ background: "#364FC7" }}
        >
          Редактировать
        </Button>
      </Group>

      {/* Name & status */}
      <Group justify="space-between" mb={rem(8)}>
        <Text style={{ fontSize: rem(22), fontWeight: 700, color: "#1A1A1A" }}>
          {employee.fullName}
        </Text>
        <Box
          style={{
            display: "flex",
            alignItems: "center",
            gap: 6,
            background: employee.isActive ? ACTIVE_BG : INACTIVE_BG,
            borderRadius: 20,
            padding: "4px 14px",
          }}
        >
          <Box
            style={{
              width: 8,
              height: 8,
              borderRadius: "50%",
              background: employee.isActive ? ACTIVE_COLOR : INACTIVE_COLOR,
            }}
          />
          <Text
            style={{
              fontSize: rem(12),
              fontWeight: 600,
              color: employee.isActive ? ACTIVE_COLOR : INACTIVE_COLOR,
            }}
          >
            {employee.isActive ? "АКТИВЕН" : "НЕ АКТИВЕН"}
          </Text>
        </Box>
      </Group>

      <Text style={{ fontSize: rem(14), color: LABEL_COLOR, marginBottom: rem(24) }}>
        {employee.positionName}
      </Text>

      <Divider color="#DEE1FF" mb={rem(8)} />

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

      {editOpened && (
        <EmployeeFormModal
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