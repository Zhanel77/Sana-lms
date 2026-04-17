"use client";

import {
  Button,
  Group,
  Modal,
  Select,
  Stack,
  Switch,
  Text,
  TextInput,
} from "@mantine/core";
import { useForm } from "@mantine/form";
import React, { useEffect, useState } from "react";

import type { CreateEmployeeInput, Employee } from "@/entities/employee/model/employee";
import { MOCK_DZO_LIST } from "@/shared/lib/mock/dzo.mock";

type EmployeeFormModalProps = {
  initialValue?: Employee;
  loading: boolean;
  mode: "create" | "edit";
  onClose: () => void;
  onSubmit: (values: CreateEmployeeInput) => Promise<void>;
  opened: boolean;
};

const POSITION_OPTIONS = [
  "Главный аналитик",
  "Директор",
  "Финансист",
  "HR специалист",
  "Менеджер по обучению",
  "Юрист",
  "Бухгалтер",
  "Инженер-технолог",
  "Системный администратор",
  "Аналитик данных",
  "Менеджер по закупкам",
  "Энергетик",
  "Геолог",
  "Экономист",
  "Уборщик",
].map((p) => ({ label: p, value: p }));

const TAG_OPTIONS = [
  { label: "Аналитика", value: "analytics" },
  { label: "Разработка", value: "development" },
  { label: "Менеджмент", value: "management" },
  { label: "Финансы", value: "finance" },
  { label: "HR", value: "hr" },
];

const inputStyles = {
  input: {
    borderRadius: 10,
    border: "1.5px solid #94A3B8",
    fontSize: 14,
    color: "#1A1A1A",
    background: "#fff",
    minHeight: 36,
  },
  label: {
    fontWeight: 600,
    fontSize: 13,
    color: "#1A1A1A",
    marginBottom: 4,
  },
} as const;

export function EmployeeFormModal({
  initialValue,
  loading,
  mode,
  onClose,
  onSubmit,
  opened,
}: EmployeeFormModalProps) {
  const [displayDate, setDisplayDate] = useState("");
  const displayDateRef = React.useRef("");

  const form = useForm<CreateEmployeeInput>({
    initialValues: {
      dzoId: "",
      positionId: "",
      fullName: "",
      shortName: "",
      department: "",
      direction: "",
      email: "",
      internalPhone: "",
      birthDate: "",
      isActive: true,
    },
    validate: {
      fullName: (v) => (!v.trim() ? "Введите полное имя" : null),
      dzoId: (v) => (!v ? "Выберите ДЗО" : null),
      department: (v) => (!v?.trim() ? "Введите должность" : null),
      birthDate: (v) => {
        // Если пользователь ничего не вводил — поле необязательное
        if (!displayDateRef.current) return null;
        // Если что-то ввёл но дата невалидна (birthDate пустой)
        if (displayDateRef.current.length > 0 && !v)
          return "Введите корректную дату (ДД.ММ.ГГГГ)";
        return null;
      },
      email: (v) => {
        if (!v.trim()) return "Введите email";
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) return "Некорректный формат email";
        return null;
      },
    },
  });

  useEffect(() => {
    if (opened && initialValue) {
      const bd = initialValue.birthDate ?? "";
      if (bd) {
        const [y, m, d] = bd.split("-");
        setDisplayDate(`${d}.${m}.${y}`);
      } else {
        setDisplayDate("");
      }
      form.setValues({
        dzoId: initialValue.dzoId,
        positionId: initialValue.positionId,
        fullName: initialValue.fullName,
        shortName: initialValue.shortName ?? "",
        department: initialValue.department ?? "",
        direction: initialValue.direction ?? "",
        email: initialValue.email,
        internalPhone: initialValue.internalPhone ?? "",
        birthDate: initialValue.birthDate ?? "",
        isActive: initialValue.isActive,
      });
    }
    if (opened && !initialValue) {
      form.reset();
      setDisplayDate("");
      displayDateRef.current = "";
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [opened]);

  const handleSubmit = async (values: CreateEmployeeInput) => {
    await onSubmit(values);
    form.reset();
  };

  const dzoOptions = MOCK_DZO_LIST.map((d) => ({ label: d.name, value: d.id }));

  return (
    <Modal
      centered
      onClose={onClose}
      opened={opened}
      size="md"
      title={mode === "create" ? "Добавить сотрудника" : "Редактировать сотрудника"}
      overlayProps={{ color: "#DEE1FF", backgroundOpacity: 0.55, blur: 3 }}
      styles={{
        title: { fontWeight: 700, fontSize: 17, color: "#1A1A1A" },
        overlay: { backgroundColor: "rgba(222, 225, 255, 0.55)" },
        content: { borderRadius: 20 },
        header: { paddingTop: 16, paddingBottom: 8, paddingLeft: 20, paddingRight: 20 },
        body: { paddingTop: 0, paddingBottom: 16, paddingLeft: 20, paddingRight: 20 },
      }}
    >
      <form onSubmit={form.onSubmit(handleSubmit)}>
        <Stack gap={8}>
          <Select
            data={dzoOptions}
            label="ДЗО"
            placeholder="Выбор ДЗО"
            required
            styles={inputStyles}
            {...form.getInputProps("dzoId")}
          />

          <Select
            data={POSITION_OPTIONS}
            label="Роль (HR/сотрудник)"
            placeholder="Роль"
            styles={inputStyles}
            {...form.getInputProps("positionId")}
          />

          <TextInput
            label="Полное имя"
            placeholder="Имя"
            required
            styles={inputStyles}
            {...form.getInputProps("fullName")}
          />

          <TextInput
            label="Почта"
            placeholder="Почта"
            required
            type="email"
            styles={inputStyles}
            {...form.getInputProps("email")}
          />

          <TextInput
            label="Должность"
            placeholder="Должность"
            required
            styles={inputStyles}
            {...form.getInputProps("department")}
          />

          <Select
            data={TAG_OPTIONS}
            label="Тэги"
            placeholder="Тэги"
            clearable
            styles={inputStyles}
          />

          <TextInput
            label="Внутренний номер"
            placeholder="Номер"
            styles={inputStyles}
            {...form.getInputProps("internalPhone")}
          />

          <div>
            <Text size="sm" fw={600} mb={4} style={{ color: "#1A1A1A", fontSize: 13 }}>
              Дата рождения
            </Text>
            <input
              type="text"
              inputMode="numeric"
              placeholder="ДД.ММ.ГГГГ"
              value={displayDate}
              onChange={(e) => {
                const digits = e.target.value.replace(/\D/g, "").slice(0, 8);
                let display = digits;
                if (digits.length > 2)
                  display = digits.slice(0, 2) + "." + digits.slice(2);
                if (digits.length > 4)
                  display = display.slice(0, 5) + "." + digits.slice(4);
                setDisplayDate(display);
                displayDateRef.current = display;

                if (digits.length === 8) {
                  const dd = digits.slice(0, 2);
                  const mm = digits.slice(2, 4);
                  const yyyy = digits.slice(4, 8);
                  const day = parseInt(dd, 10);
                  const month = parseInt(mm, 10);
                  const year = parseInt(yyyy, 10);
                  const currentYear = new Date().getFullYear();

                  // Сначала проверяем диапазоны
                  const inRange =
                    month >= 1 &&
                    month <= 12 &&
                    day >= 1 &&
                    day <= 31 &&
                    year >= 1900 &&
                    year <= currentYear;

                  // Затем проверяем что дата реально существует (ловит 31.02, 29.02 в невисокосный год и т.д.)
                  const date = new Date(year, month - 1, day);
                  const isRealDate =
                    date.getFullYear() === year &&
                    date.getMonth() === month - 1 &&
                    date.getDate() === day;

                  if (inRange && isRealDate) {
                    form.setFieldValue("birthDate", `${yyyy}-${mm}-${dd}`);
                  } else {
                    form.setFieldValue("birthDate", "");
                  }
                } else {
                  form.setFieldValue("birthDate", "");
                }
              }}
              style={{
                width: "100%",
                padding: "7px 12px",
                border: `1.5px solid ${form.errors.birthDate ? "#FA5252" : "#94A3B8"}`,
                borderRadius: 10,
                fontSize: 14,
                color: "#1A1A1A",
                background: "#fff",
                cursor: "text",
                outline: "none",
                boxSizing: "border-box",
                fontFamily: "inherit",
              }}
            />
            {form.errors.birthDate && (
              <Text style={{ fontSize: 12, color: "#FA5252", marginTop: 4 }}>
                {form.errors.birthDate}
              </Text>
            )}
          </div>

          <Group
            justify="space-between"
            align="center"
            style={{
              background: "#EEF0FF",
              borderRadius: 10,
              padding: "10px 14px",
            }}
          >
            <Text size="sm" fw={500} c="#1A1A1A">
              Статус
            </Text>
            <Switch
              checked={form.values.isActive}
              onChange={(e) => form.setFieldValue("isActive", e.currentTarget.checked)}
              color="teal"
              size="md"
            />
          </Group>

          <Group justify="flex-end" mt={4} gap="xs">
            <Button
              onClick={onClose}
              variant="subtle"
              color="gray"
              style={{ textDecoration: "underline", fontWeight: 500 }}
            >
              Отмена
            </Button>
            <Button
              loading={loading}
              type="submit"
              style={{
                background: "#364FC7",
                borderRadius: 10,
                fontWeight: 600,
                fontSize: 15,
                paddingLeft: 28,
                paddingRight: 28,
              }}
            >
              {mode === "create" ? "Добавить" : "Сохранить"}
            </Button>
          </Group>
        </Stack>
      </form>
    </Modal>
  );
}
