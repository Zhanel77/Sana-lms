'use client';

import { useState, useRef } from 'react';
import { 
  Title, Table, Container, Button, Group, Badge, Loader, 
  Center, Text, Checkbox, Stack, Paper, TextInput, Select, Box, Menu, MenuTarget, MenuDropdown, MenuItem, rem 
} from '@mantine/core';
import { 
  IconTrash, IconSearch, IconPointFilled, IconUser, 
  IconFile, IconChevronDown 
} from '@tabler/icons-react';
import { useSession } from "next-auth/react";
import { notifications } from "@mantine/notifications";

import type { Supplier, CreateSupplierInput, UpdateSupplierInput, SupplierFilters } from '@/entities/supplier/model/supplier';
import { supplierTypeLabels } from '@/entities/supplier/model/supplier';
import { SupplierFormModal } from '@/features/suppliers/ui/supplier-form-modal';
import { DeleteSupplierModal } from '@/features/suppliers/ui/delete-supplier-modal';
import {
  useSuppliers,
  useCreateSupplier,
  useUpdateSupplier,
  useDeleteSuppliers,
} from '@/features/suppliers/model/use-suppliers';
import { importSuppliers } from '@/infrastructure/api/suppliers/suppliers.api';
import { ACCESS_POLICY } from '@/shared/lib/access-policy';
import { hasAnyRole } from '@/shared/lib/rbac';
import { ErrorState } from '@/shared/ui/error-state';
import { semanticColors } from '@/shared/theme/tokens';

function formatCurrency(value: number): string {
  return value.toLocaleString('ru-RU', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

function getBudgetIndicatorColor(used: number, total: number): string {
  if (total === 0) return 'var(--mantine-color-gray-3)';
  const ratio = used / total;
  if (ratio <= 0.33) return 'var(--mantine-color-success-filled)';
  if (ratio <= 0.66) return 'var(--mantine-color-warning-filled)';
  return 'var(--mantine-color-error-filled)';
}

export function SupplierListWidget() {
  const { data: session, status } = useSession();
  
  const [selection, setSelection] = useState<string[]>([]);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [createOpened, setCreateOpened] = useState(false);
  const [editingSupplier, setEditingSupplier] = useState<Supplier | null>(null);
  const [isImporting, setIsImporting] = useState(false);
  
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [filters, setFilters] = useState<SupplierFilters>({
    name: '',
    type: undefined,
    is_active: undefined,
  });

  const roles = session?.roles ?? [];
  const canViewSuppliers = hasAnyRole(roles, ACCESS_POLICY.pages.suppliers);

  // API Hooks
  const suppliersQuery = useSuppliers(filters);
  const createMutation = useCreateSupplier();
  const updateMutation = useUpdateSupplier();
  const deleteMutation = useDeleteSuppliers();

  const suppliers = suppliersQuery.data ?? [];

  const handleFileChange = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const fileExt = file.name.slice(file.name.lastIndexOf('.')).toLowerCase();
    if (!['.xlsx', '.xls', '.csv'].includes(fileExt)) {
      notifications.show({ color: 'error', title: 'Ошибка формата', message: 'Выберите Excel или CSV' });
      return;
    }

    setIsImporting(true);
    try {
      const result = await importSuppliers(file);
      notifications.show({ 
        color: 'success', 
        title: 'Импорт завершен', 
        message: `Успешно: ${result.imported}. Ошибок: ${result.failed}` 
      });
      suppliersQuery.refetch();
    } catch {
      notifications.show({ color: 'error', title: 'Ошибка импорта', message: 'Не удалось загрузить таблицу' });
    } finally {
      setIsImporting(false);
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  const toggleRow = (id: string) =>
    setSelection((current) =>
      current.includes(id) ? current.filter((item) => item !== id) : [...current, id]
    );

  const toggleAll = () =>
    setSelection((current) => (current.length === suppliers.length ? [] : suppliers.map((item) => item.id)));

  const handleCreate = async (values: CreateSupplierInput) => {
    try {
      await createMutation.mutateAsync(values);
      setCreateOpened(false);
      notifications.show({ color: 'success', title: 'Успешно', message: 'Поставщик создан' });
    } catch {
      notifications.show({ color: 'error', title: 'Ошибка', message: 'Не удалось создать поставщика' });
    }
  };

  const handleUpdate = async (values: CreateSupplierInput) => {
    if (!editingSupplier) return;
    try {
      await updateMutation.mutateAsync({
        id: editingSupplier.id,
        input: values as UpdateSupplierInput,
      });
      setEditingSupplier(null);
      notifications.show({ color: 'success', title: 'Успешно', message: 'Данные обновлены' });
    } catch {
      notifications.show({ color: 'error', title: 'Ошибка', message: 'Не удалось обновить данные' });
    }
  };

  const handleDeleteConfirm = async () => {
    try {
      await deleteMutation.mutateAsync(selection);
      setSelection([]);
      setShowDeleteConfirm(false);
      notifications.show({ color: 'success', title: 'Успешно', message: 'Удаление завершено' });
    } catch {
      notifications.show({ color: 'error', title: 'Ошибка', message: 'Не удалось удалить выбранные элементы' });
    }
  };

  if (status === "loading") {
    return <Container size="xl" py="md"><Center py="xl"><Loader color="primary" /></Center></Container>;
  }

  if (!canViewSuppliers) {
    return (
      <Container size="xl" py="md">
        <ErrorState title="Доступ запрещён" description="У вас нет прав для просмотра страницы поставщиков." />
      </Container>
    );
  }

  return (
    <Container size="xl" py="md">
      <input type="file" ref={fileInputRef} onChange={handleFileChange} accept=".xlsx, .xls, .csv" style={{ display: 'none' }} />

      <Stack gap="xl" maw={1200} mx="auto">
        <Group justify="space-between" align="flex-end">
          <Stack gap={4}>
            <Title order={1} fz={28} fw={700}>Поставщики услуг</Title>
            <Text c="dimmed" fz={16} style={{ color: semanticColors.textMuted }}>Управление внешними контрагентами и их бюджетами</Text>
          </Stack>
          
          <Group gap="xs">
            <Button 
              variant="light" color="error" radius="sm"
              disabled={selection.length === 0}
              leftSection={<IconTrash size={18} />}
              onClick={() => setShowDeleteConfirm(true)}
            >
              Удалить ({selection.length})
            </Button>

            <Menu shadow="md" width={220} radius="sm">
              <MenuTarget>
                <Button 
                  color="primary" 
                  radius="sm"
                  loading={isImporting}
                  rightSection={<IconChevronDown size={16} />}
                >
                  Добавить
                </Button>
              </MenuTarget>

              <MenuDropdown>
                <MenuItem leftSection={<IconUser size={16} />} onClick={() => setCreateOpened(true)}>
                  Одного поставщика
                </MenuItem>
                <MenuItem leftSection={<IconFile size={16} />} onClick={() => fileInputRef.current?.click()}>
                  Несколько поставщиков
                </MenuItem>
              </MenuDropdown>
            </Menu>
          </Group>
        </Group>

        <Group grow align="flex-end" gap="md">
          <TextInput 
            placeholder="Поиск по названию" radius="sm"
            leftSection={<IconSearch size={16} />} 
            value={filters.name}
            onChange={(e) => setFilters({ ...filters, name: e.currentTarget.value })}
          />
          <Select 
            placeholder="Тип компании" radius="sm"
            data={[{ value: 'LEGAL', label: 'Юр. лицо' }, { value: 'INDIVIDUAL', label: 'Физ. лицо' }]}
            clearable
            onChange={(val) => setFilters({ ...filters, type: val as any })}
          />
          <Select 
            placeholder="Статус" radius="sm"
            data={[{ value: 'true', label: 'Активен' }, { value: 'false', label: 'Не активен' }]}
            clearable
            onChange={(val) => setFilters({ ...filters, is_active: val ? val === 'true' : undefined })}
          />
        </Group>

        <Paper withBorder radius="lg" p={0} style={{ overflow: 'hidden' }}>
          <Table verticalSpacing="md" horizontalSpacing="md" highlightOnHover>
            <Table.Thead bg="var(--mantine-color-gray-0)">
              <Table.Tr>
                <Table.Th style={{ width: 40 }}>
                  <Checkbox 
                    checked={selection.length === suppliers.length && suppliers.length > 0} 
                    indeterminate={selection.length > 0 && selection.length < suppliers.length} 
                    onChange={toggleAll} 
                  />
                </Table.Th>
                <Table.Th fw={700} style={{ color: semanticColors.textMuted }}>Название</Table.Th>
                <Table.Th fw={700} style={{ color: semanticColors.textMuted }}>Тип</Table.Th>
                <Table.Th fw={700} style={{ color: semanticColors.textMuted }}>БИН/ИИН</Table.Th>
                <Table.Th fw={700} style={{ color: semanticColors.textMuted }}>Усвоенный бюджет</Table.Th>
                <Table.Th fw={700} style={{ color: semanticColors.textMuted }}>Процент МС</Table.Th>
                <Table.Th fw={700} style={{ color: semanticColors.textMuted }}>Статус</Table.Th>
              </Table.Tr>
            </Table.Thead>
            <Table.Tbody>
              {suppliersQuery.isLoading ? (
                <Table.Tr><Table.Td colSpan={6}><Center py="xl"><Loader size="sm" /></Center></Table.Td></Table.Tr>
              ) : suppliers.length === 0 ? (
                <Table.Tr><Table.Td colSpan={6}><Center py="xl"><Text c="dimmed">Нет данных для отображения</Text></Center></Table.Td></Table.Tr>
              ) : (
                suppliers.map((item) => (
                  <Table.Tr 
                    key={item.id} 
                    style={{ cursor: 'pointer' }}
                    onClick={(e) => {
                      if ((e.target as HTMLElement).tagName !== 'INPUT') setEditingSupplier(item);
                    }}
                  >
                    <Table.Td onClick={(e) => e.stopPropagation()}>
                      <Checkbox checked={selection.includes(item.id)} onChange={() => toggleRow(item.id)} radius="xs" />
                    </Table.Td>
                    <Table.Td><Text size="sm" fw={600}>{item.name}</Text></Table.Td>
                    <Table.Td>
                      <Text size="sm">
                        {item.type === 'LEGAL' ? 'Юр. лицо' : 'Физ. лицо'}
                      </Text>
                    </Table.Td>
                    <Table.Td><Text size="sm" c="dimmed">{item.bin_or_iin || '—'}</Text></Table.Td>
                    <Table.Td>
                      <Stack gap={4} w={220}>
                        <Group justify="space-between" wrap="nowrap">
                          <Text size="xs" fw={700}>{formatCurrency(item.budget_used ?? 0)} ₸</Text>
                          <Text size="xs" c="dimmed">{formatCurrency(item.budget_total ?? 0)}</Text>
                        </Group>
                        <Box h={6} w="100%" bg="var(--mantine-color-gray-2)" pos="relative" style={{ borderRadius: 3, overflow: 'hidden' }}>
                          <Box 
                            h="100%" pos="absolute" left={0} top={0}
                            w={`${Math.min(((item.budget_used ?? 0) / (item.budget_total ?? 1)) * 100, 100)}%`}
                            bg={getBudgetIndicatorColor(item.budget_used ?? 0, item.budget_total ?? 0)}
                            style={{ transition: 'width 0.4s ease' }}
                          />
                        </Box>
                      </Stack>
                    </Table.Td>
                    <Table.Td><Text size="sm" fw={500}>{item.local_content_pct?.toFixed(2) ?? '0.00'}%</Text></Table.Td>
                    <Table.Td>
                      <Badge 
                        variant="dot" 
                        color={item.is_active ? "success" : "error"} 
                        size="lg"
                        radius="sm"
                        styles={{ root: { textTransform: 'none', fontWeight: 600 } }}
                      >
                        {item.is_active ? 'Активен' : 'Не активен'}
                      </Badge>
                    </Table.Td>
                  </Table.Tr>
                ))
              )}
            </Table.Tbody>
          </Table>
        </Paper>
      </Stack>

      <SupplierFormModal mode="create" opened={createOpened} onClose={() => setCreateOpened(false)} onSubmit={handleCreate} />

      {editingSupplier && (
        <SupplierFormModal
          mode="edit" opened={true} initialValue={editingSupplier}
          onClose={() => setEditingSupplier(null)}
          onSubmit={handleUpdate}
          onDelete={() => { setSelection([editingSupplier.id]); setEditingSupplier(null); setShowDeleteConfirm(true); }}
        />
      )}

      <DeleteSupplierModal 
        count={selection.length} 
        opened={showDeleteConfirm} 
        onClose={() => setShowDeleteConfirm(false)} 
        onConfirm={handleDeleteConfirm} 
      />
    </Container>
  );
}