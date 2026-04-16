"use client";

import { useEffect } from "react"; // Добавили useEffect
import { Stack, NumberInput, Group, Switch, Text, Title, Button } from "@mantine/core";
import { useForm } from "@mantine/form";
import { IconTrash } from "@tabler/icons-react";
import { AppButton } from "@/shared/ui/app-button";
import { AppInput } from "@/shared/ui/app-input";
import { AppModal } from "@/shared/ui/app-modal";
import { AppSelect } from "@/shared/ui/app-select";
import { CreateSupplierInput } from "@/entities/supplier/model/supplier";

export function SupplierFormModal({ mode, initialValue, opened, onClose, onSubmit, onDelete }: any) {
  const form = useForm({
    initialValues: {
      name: initialValue?.name ?? "",
      type: initialValue?.type ?? "LEGAL",
      bin_or_iin: initialValue?.bin_or_iin ?? "",
      local_content_pct: initialValue?.local_content_pct ?? 0,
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
            {...form.getInputProps("local_content_pct")} 
            radius="sm"
          />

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