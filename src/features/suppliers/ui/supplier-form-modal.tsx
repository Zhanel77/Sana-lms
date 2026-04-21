"use client";

import { useEffect } from "react";
import { Stack, NumberInput, Group, Switch, Text, Title, Button, rem } from "@mantine/core";
import { useForm } from "@mantine/form";
import { IconTrash } from "@tabler/icons-react";
import { AppButton } from "@/shared/ui/app-button";
import { AppInput } from "@/shared/ui/app-input";
import { AppModal } from "@/shared/ui/app-modal";
import { AppSelect } from "@/shared/ui/app-select";
import { semanticColors } from "@/shared/theme/tokens";
import type { CreateSupplierInput, Supplier } from "@/entities/supplier/model/supplier";

interface SupplierFormModalProps {
  mode: "create" | "edit";
  initialValue?: Supplier;
  opened: boolean;
  onClose: () => void;
  onSubmit: (values: CreateSupplierInput) => Promise<void>;
  onDelete?: () => void;
}

export function SupplierFormModal({ mode, initialValue, opened, onClose, onSubmit, onDelete }: SupplierFormModalProps) {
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
        if (v.length !== 12) return "Должно быть 12 цифр";
        return /^\d+$/.test(v) ? null : "Только цифры";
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
      title={
        <Title order={2} fz={18} fw={700} component="span">
          {mode === "create" ? "Добавить поставщика" : "Редактировать"}
        </Title>
      }
    >
      <form onSubmit={form.onSubmit(onSubmit)}>
        <Stack gap="md">
          <AppInput label="Название *" placeholder="Наименование" {...form.getInputProps("name")} />
          <AppSelect
            label="Тип *"
            data={[{ label: 'Юр. лицо', value: 'LEGAL' }, { label: 'Физ. лицо', value: 'INDIVIDUAL' }]}
            {...form.getInputProps("type")}
          />
          <AppInput label="ИИН/БИН" placeholder="12 цифр" {...form.getInputProps("bin_or_iin")} />
          
          <Group grow>
            <NumberInput label="Процент МС" hideControls min={0} max={100} {...form.getInputProps("local_content_pct")} />
            <NumberInput label="Усвоенный бюджет" hideControls {...form.getInputProps("budget_used")} />
          </Group>

          {mode === "edit" && (
            <Group justify="space-between" p="sm" style={{ background: 'var(--mantine-color-gray-0)', borderRadius: rem(10) }}>
              <Text size="sm" fw={500}>Статус активен</Text>
              <Switch 
                checked={form.values.is_active}
                onChange={(event) => form.setFieldValue('is_active', event.currentTarget.checked)}
                color="success"
                size="md"
              />
            </Group>
          )}
          
          <Group justify="space-between" mt="xl" wrap="wrap" gap="xs">
            {mode === "edit" && (
              <Button 
                variant="subtle" 
                color="error" 
                leftSection={<IconTrash size={16}/>} 
                onClick={onDelete}
                px="xs"
              >
                Удалить
              </Button>
            )}
            
            <Group gap="xs" style={{ flexGrow: mode === "edit" ? 0 : 1 }} justify="flex-end">
              <AppButton 
                variant="subtle" 
                onClick={onClose} 
                c="dimmed"
                px="sm"
              >
                Отмена
              </AppButton>
              <AppButton 
                type="submit" 
                color="primary"
                px="md"
              >
                {mode === "create" ? "Добавить" : "Сохранить"}
              </AppButton>
            </Group>
          </Group>
        </Stack>
      </form>
    </AppModal>
  );
}