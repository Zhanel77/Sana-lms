"use client";

import { useEffect } from "react";
import { 
  Stack, 
  NumberInput, 
  Group, 
  Switch, 
  Text, 
  rem, 
  Divider, 
  Box, 
  Title,
  useMantineTheme
} from "@mantine/core";
import { useForm } from "@mantine/form";
import { IconX, IconTrash } from "@tabler/icons-react";
import { AppButton } from "@/shared/ui/app-button";
import { AppInput } from "@/shared/ui/app-input";
import { AppModal } from "@/shared/ui/app-modal";
import { AppSelect } from "@/shared/ui/app-select";
import type { CreateSupplierInput, Supplier } from "@/entities/supplier/model/supplier";
import { primaryColors, semanticColors } from "@/shared/theme/tokens";

interface SupplierFormModalProps {
  mode: "create" | "edit";
  initialValue?: Supplier;
  opened: boolean;
  onClose: () => void;
  onSubmit: (values: CreateSupplierInput) => void;
  onDelete?: () => void;
  loading?: boolean;
}

export function SupplierFormModal({
  mode,
  initialValue,
  opened,
  onClose,
  onSubmit,
  onDelete,
  loading
}: SupplierFormModalProps) {
  const theme = useMantineTheme();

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
        if (v.length !== 12) return "Должно быть 12 цифр";
        return /^\d+$/.test(v) ? null : "Только цифры";
      },
      local_content_pct: (value) => {
        if (value == null) return null;
        if (value < 0) return "Не может быть меньше 0";
        if (value > 100) return "Не может быть больше 100";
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

  const inputStyles = {
    root: { width: '100%' },
    label: { marginBottom: 5, fontSize: rem(14), fontWeight: 600, color: semanticColors.textBlack },
    input: {
      height: 36,
      borderRadius: theme.radius.sm,
      border: `1px solid ${semanticColors.textMuted}`,
      fontSize: rem(14),
      color: semanticColors.textBlack,
      '&:focus': { borderColor: semanticColors.primary }
    }
  };

  return (
    <AppModal
      onClose={onClose}
      opened={opened}
      withCloseButton={false}
      padding={0}
      radius={theme.radius.md}
      size={450}
      centered
      styles={{ content: { overflow: 'hidden' }, body: { padding: 0 } }}
    >
      <Box pt={theme.spacing.xs} px={theme.spacing.xs} pb={theme.spacing.xs}>
        <Group justify="space-between" wrap="nowrap">
          <Title order={2}>
            {mode === "create" ? "Добавить поставщика" : "Редактировать"}
          </Title>
          <IconX 
            size={20} 
            style={{ cursor: 'pointer', color: semanticColors.textMuted }} 
            onClick={onClose} 
          />
        </Group>
      </Box>

      <Divider color={primaryColors[0]} />

      <form onSubmit={form.onSubmit(onSubmit)}>
        <Box pt={theme.spacing.xs} px={theme.spacing.xs} pb={theme.spacing.xs}> 
          <Stack gap={theme.spacing.md} mt={theme.spacing.md}>
            <AppInput label="Название *" placeholder="Введите название" styles={inputStyles} {...form.getInputProps("name")} />
            <AppSelect
              label="Тип (Юр. лицо / Физ. лицо) *"
              placeholder="Выберите тип"
              data={[{ label: 'Юр. лицо', value: 'LEGAL' }, { label: 'Физ. лицо', value: 'INDIVIDUAL' }]}
              styles={inputStyles}
              {...form.getInputProps("type")}
            />
            <AppInput label="ИИН/БИН" placeholder="Введите 12 цифр" styles={inputStyles} {...form.getInputProps("bin_or_iin")} />
            
            <NumberInput 
              label="Процент МС" 
              placeholder="0.00"
              hideControls 
              decimalScale={2}
              styles={inputStyles}
              {...form.getInputProps('local_content_pct')}
            />

            <Group 
              justify="space-between" 
              px={theme.spacing.sm}
              style={{ 
                background: semanticColors.primaryMuted, 
                borderRadius: theme.radius.sm, 
                border: `1px solid ${semanticColors.primaryMuted}`,
                height: 42,
              }}
            >
              <Text size="sm" fw={400} c={semanticColors.textBlack}>Статус</Text>
              <Switch 
                checked={form.values.is_active}
                onChange={(event) => form.setFieldValue('is_active', event.currentTarget.checked)}
                size="sm"
                color="success"
              />
            </Group>
          </Stack>

          <Group justify={mode === "edit" ? "space-between" : "flex-end"} mt={rem(40)} wrap="nowrap">
            {mode === "edit" && (
              <AppButton 
                variant="subtle" 
                color="error"
                leftSection={<IconTrash size={16} />}
                onClick={onDelete}
                p={4}
                fw={400} 
                radius="sm"
              >
                Удалить
              </AppButton>
            )}

            <Group gap={theme.spacing.sm} wrap="nowrap">
              <AppButton 
                variant="subtle"
                onClick={onClose}
                color="ink"
                fw={400} 
                px={theme.spacing.sm}
                radius="sm">
                Отмена
              </AppButton>
              <AppButton 
                type="submit" 
                loading={loading}
                radius="sm"
                color="primary"
                style={{ minWidth: mode === "edit" ? 110 : 140 }}
              >
                {mode === "create" ? "Добавить" : "Сохранить"}
              </AppButton>
            </Group>
          </Group>
        </Box>
      </form>
    </AppModal>
  );
}