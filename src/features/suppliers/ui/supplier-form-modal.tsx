"use client";

import { useEffect } from "react";
import { Stack, NumberInput, Group, Switch, Text, Title, Button } from "@mantine/core";
import { useForm } from "@mantine/form";
import { IconTrash } from "@tabler/icons-react";
import { AppButton } from "@/shared/ui/app-button";
import { AppInput } from "@/shared/ui/app-input";
import { AppModal } from "@/shared/ui/app-modal";
import { AppSelect } from "@/shared/ui/app-select";
import type { CreateSupplierInput, Supplier } from "@/entities/supplier/model/supplier";

interface SupplierFormModalProps {
  mode: "create" | "edit";
  initialValue?: Supplier;
  opened: boolean;
  onClose: () => void;
  onSubmit: (values: CreateSupplierInput) => Promise<void>;
  onDelete?: () => void;
}

export function SupplierFormModal({ 
  mode, 
  initialValue, 
  opened, 
  onClose, 
  onSubmit, 
  onDelete 
}: SupplierFormModalProps) {
  const form = useForm({
    initialValues: {
      name: initialValue?.name ?? "",
      type: initialValue?.type ?? "LEGAL",
      bin_or_iin: initialValue?.bin_or_iin ?? "",
      local_content_pct: initialValue?.local_content_pct ?? 0,
      budget_used: initialValue?.budget_used ?? 0,
      budget_total: initialValue?.budget_total ?? 0,
      is_active: initialValue?.is_active ?? true,
    },
    validate: {
      name: (v) => (!v.trim() ? "Обязательное поле" : null),
      bin_or_iin: (v) => {
        if (!v) return null;
        if (v.length !== 12) return "Должно быть ровно 12 цифр";
        if (!/^\d+$/.test(v)) return "Только цифры";
        return null;
      },
      local_content_pct: (value) => {
        if (value == null) return null;
        if (value < 0) return "Значение не может быть меньше 0";
        if (value > 100) return "Процент МС не может быть больше 100";
        return null;
      },
    }
  });

  useEffect(() => {
    if (opened) {
      if (mode === "edit" && initialValue) {
        form.setValues({
          name: initialValue.name,
          type: initialValue.type,
          bin_or_iin: initialValue.bin_or_iin || "",
          local_content_pct: initialValue.local_content_pct || 0,
          budget_used: initialValue.budget_used || 0,
          budget_total: initialValue.budget_total || 0,
          is_active: initialValue.is_active,
        });
      } else {
        form.reset();
      }
    }
  }, [opened, mode, initialValue]);

  const handleFormSubmit = async (values: typeof form.values) => {
    await onSubmit(values);
    form.reset();
  };

  return (
    <AppModal
      onClose={onClose}
      opened={opened}
      title={<Title order={2} fz={18} fw={700}>{mode === "create" ? "Добавить поставщика" : "Редактировать поставщика"}</Title>}
      radius="sm"
    >
      <form onSubmit={form.onSubmit(handleFormSubmit)}>
        <Stack gap="md">
          <AppInput 
            label="Название *" 
            placeholder="Наименование" 
            {...form.getInputProps("name")} 
            radius="sm" 
          />
          
          <AppSelect
            label="Тип (Юр. лицо / Физ. лицо) *"
            placeholder="Выберите тип"
            allowDeselect={false} 
            clearable={false}
            data={[
              { label: 'Юр. лицо', value: 'LEGAL' }, 
              { label: 'Физ. лицо', value: 'INDIVIDUAL' }
            ]}
            {...form.getInputProps("type")} 
            radius="sm"
          />
          
          <AppInput 
            label="ИИН/БИН" 
            placeholder="Введите 12 цифр" 
            {...form.getInputProps("bin_or_iin")} 
            radius="sm" 
          />
          
          <NumberInput
            label="Процент МС" 
            placeholder="0.00"
            hideControls
            decimalScale={2}
            min={0}
            max={100}
            {...form.getInputProps("local_content_pct")} 
            radius="sm"
          />

          <NumberInput
            label="Усвоенный бюджет"
            placeholder="0"
            hideControls
            min={0}
            {...form.getInputProps("budget_used")}
            radius="sm"
          />

          <NumberInput
            label="Общий бюджет"
            placeholder="0"
            hideControls
            min={0}
            {...form.getInputProps("budget_total")}
            radius="sm"
          />

          {/* Статус показываем ТОЛЬКО при редактировании */}
          {mode === "edit" && (
            <Group justify="space-between" p="sm" style={{ background: '#F8F9FA', borderRadius: 10 }}>
              <Text size="sm" fw={500}>Статус</Text>
              <Switch 
                color={form.values.is_active ? "green" : "red"} 
                thumbIcon={null} 
                styles={{
                  track: {
                    backgroundColor: form.values.is_active ? undefined : 'var(--mantine-color-red-filled)',
                    borderColor: form.values.is_active ? undefined : 'var(--mantine-color-red-filled)',
                  }
                }}
                checked={form.values.is_active}
                onChange={(event) => form.setFieldValue('is_active', event.currentTarget.checked)}
                radius="sm"
                size="md"
              />
            </Group>
          )}
          
          <Group justify="flex-end" mt="xl" gap="md" wrap="nowrap">
            {mode === "edit" && (
              <Button 
                variant="subtle" 
                color="red" 
                leftSection={<IconTrash size={16}/>} 
                onClick={onDelete} 
                mr="auto" 
                radius="sm"
                px="xs"
              >
                Удалить
              </Button>
            )}
            <Group gap="xs" wrap="nowrap">
              <AppButton 
                variant="subtle" 
                onClick={onClose} 
                radius="sm" 
                c="dimmed"
                px="md"
              >
                Отмена
              </AppButton>
              
              <AppButton 
                type="submit" 
                color="indigo" 
                radius="sm"
                px="md"
              >
                {mode === "create" ? "Добавить" : "Изменить"}
              </AppButton>
            </Group>
          </Group>
        </Stack>
      </form>
    </AppModal>
  );
}