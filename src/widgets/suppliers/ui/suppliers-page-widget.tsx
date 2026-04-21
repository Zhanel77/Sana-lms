'use client';

import { useState, useRef } from 'react';
import { 
  Title, Table, Container, Button, Group, Badge, Loader, 
  Center, Text, Checkbox, Stack, Paper, TextInput, Select, Box, Menu, MenuTarget, MenuDropdown, MenuItem 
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

function formatCurrency(value: number): string {
  return value.toLocaleString('ru-RU', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

function getBudgetIndicatorColor(used: number, total: number): string {
  if (total === 0) return 'var(--mantine-color-gray-filled)';
  const ratio = used / total;
  if (ratio <= 1/3) return 'var(--mantine-color-green-filled)';
  if (ratio <= 2/3) return 'var(--mantine-color-orange-filled)';
  return 'var(--mantine-color-red-filled)';
}

export function SupplierListWidget() {
  const { data: session, status } = useSession();
  
  // Состояния для UI
  const [selection, setSelection] = useState<string[]>([]);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [createOpened, setCreateOpened] = useState(false);
  const [editingSupplier, setEditingSupplier] = useState<Supplier | null>(null);
  const [isImporting, setIsImporting] = useState(false);
  
  // Реф для работы с файлом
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

  // Обработка импорта файла
  const handleFileChange = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    // Валидация формата
    const validExtensions = ['.xlsx', '.xls', '.csv'];
    const fileExt = file.name.slice(file.name.lastIndexOf('.')).toLowerCase();
    
    if (!validExtensions.includes(fileExt)) {
      notifications.show({ color: 'red', title: 'Ошибка формата', message: 'Пожалуйста, выберите файл Excel или CSV' });
      return;
    }

    setIsImporting(true);
    try {
      const result = await importSuppliers(file);
      notifications.show({ 
        color: 'green', 
        title: 'Импорт завершен', 
        message: `Успешно загружено: ${result.imported || 0}. Ошибок: ${result.failed || 0}` 
      });
      suppliersQuery.refetch();
    } catch (error) {
      notifications.show({ color: 'red', title: 'Ошибка импорта', message: 'Не удалось загрузить данные из таблицы' });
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
      notifications.show({ color: 'green', title: 'Успешно', message: 'Поставщик создан' });
    } catch {
      notifications.show({ color: 'red', title: 'Ошибка', message: 'Не удалось создать поставщика' });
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
      notifications.show({ color: 'green', title: 'Успешно', message: 'Поставщик обновлён' });
    } catch {
      notifications.show({ color: 'red', title: 'Ошибка', message: 'Не удалось обновить поставщика' });
    }
  };

  const handleDeleteConfirm = async () => {
    try {
      await deleteMutation.mutateAsync(selection);
      setSelection([]);
      setShowDeleteConfirm(false);
      notifications.show({ color: 'green', title: 'Успешно', message: 'Поставщик(и) удалены' });
    } catch {
      notifications.show({ color: 'red', title: 'Ошибка', message: 'Не удалось удалить поставщика(ов)' });
    }
  };

  if (status === "loading") {
    return <Container size="xl" py="md"><Center py="xl"><Loader /></Center></Container>;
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
      {/* Скрытый инпут для импорта */}
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileChange}
        accept=".xlsx, .xls, .csv"
        style={{ display: 'none' }}
      />

      <Stack gap="xl" maw={1200} mx="auto">
        <Group justify="space-between" align="flex-start">
          <Stack gap={4}>
            <Title order={1} fz={24} fw={700}>Поставщики услуг</Title>
            <Text c="dimmed" fz={16}>Управление внешними контрагентами и их статусами</Text>
          </Stack>
          
          <Group gap="xs">
            <Button 
              variant="light" color="red" radius="sm"
              disabled={selection.length === 0}
              leftSection={<IconTrash size={18} />}
              onClick={() => setShowDeleteConfirm(true)}
            >
              Удалить
            </Button>

            <Menu shadow="md" width={200} radius="sm">
              <MenuTarget>
                <Button 
                  variant="filled" 
                  color="indigo" 
                  radius="sm"
                  loading={isImporting}
                  rightSection={<IconChevronDown size={16} />}
                >
                  Добавить
                </Button>
              </MenuTarget>

              <MenuDropdown>
                <MenuItem
                  leftSection={<IconUser size={16} />}
                  onClick={() => setCreateOpened(true)}
                >
                  Одного поставщика
                </MenuItem>
                <MenuItem
                  leftSection={<IconFile size={16} />}
                  onClick={() => fileInputRef.current?.click()}
                >
                  Из таблицы поставщиков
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
            placeholder="Выберите тип" radius="sm"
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

        <Paper withBorder radius="sm" p={0}>
          <Table verticalSpacing="md" horizontalSpacing="md" highlightOnHover>
            <Table.Thead>
              <Table.Tr>
                <Table.Th style={{ width: 40 }}>
                  <Checkbox 
                    checked={selection.length === suppliers.length && suppliers.length > 0} 
                    indeterminate={selection.length > 0 && selection.length < suppliers.length} 
                    onChange={toggleAll} 
                    radius="sm"
                  />
                </Table.Th>
                <Table.Th style={{ color: '#475569' }} fw={700}>Название</Table.Th>
                <Table.Th style={{ color: '#475569' }} fw={700}>Тип</Table.Th>
                <Table.Th style={{ color: '#475569' }} fw={700}>БИН/ИИН</Table.Th>
                <Table.Th style={{ color: '#475569', width: 280 }} fw={700}>Усвоенный бюджет</Table.Th>
                <Table.Th style={{ color: '#475569' }} fw={700}>Процент МС</Table.Th>
                <Table.Th style={{ color: '#475569' }} fw={700}>Статус</Table.Th>
              </Table.Tr>
            </Table.Thead>
            <Table.Tbody>
              {suppliersQuery.isLoading ? (
                <Table.Tr><Table.Td colSpan={7}><Center py="xl"><Loader size="sm" /></Center></Table.Td></Table.Tr>
              ) : suppliers.length === 0 ? (
                <Table.Tr><Table.Td colSpan={7}><Center py="xl"><Text c="dimmed">Ничего не найдено</Text></Center></Table.Td></Table.Tr>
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
                      <Checkbox checked={selection.includes(item.id)} onChange={() => toggleRow(item.id)} radius="sm" />
                    </Table.Td>
                    <Table.Td><Text size="sm" fw={500}>{item.name}</Text></Table.Td>
                    <Table.Td><Text size="sm">{supplierTypeLabels[item.type]}</Text></Table.Td>
                    <Table.Td><Text size="sm">{item.bin_or_iin || '—'}</Text></Table.Td>
                    <Table.Td>
                      <Stack gap={4} w="100%">
                        <Group justify="space-between" wrap="nowrap">
                          <Text size="sm">{formatCurrency(item.budget_used ?? 0)}</Text>
                          <Text size="sm">{formatCurrency(item.budget_total ?? 0)}</Text>
                        </Group>
                        <Box h={3} w="100%" bg="var(--mantine-color-gray-2)" pos="relative" style={{ borderRadius: '2px', overflow: 'hidden' }}>
                          <Box 
                            h="100%" pos="absolute" left={0} top={0}
                            w={`${Math.min(((item.budget_used ?? 0) / (item.budget_total ?? 1)) * 100, 100)}%`}
                            bg={getBudgetIndicatorColor(item.budget_used ?? 0, item.budget_total ?? 0)}
                            style={{ transition: 'width 0.3s ease' }}
                          />
                        </Box>
                      </Stack>
                    </Table.Td>
                    <Table.Td><Text size="sm">{item.local_content_pct?.toFixed(2) ?? '0.00'}%</Text></Table.Td>
                    <Table.Td>
                      <Badge 
                        variant="outline" color="gray.4" radius="xl" h={32} px="md"
                        styles={{
                          root: { borderWidth: '1px', color: '#212529', textTransform: 'uppercase', fontSize: '12px', fontWeight: 600 },
                          section: { marginRight: 8 }
                        }}
                        leftSection={<IconPointFilled size={14} color={item.is_active ? 'var(--mantine-color-green-filled)' : 'var(--mantine-color-red-filled)'} />}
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

      {/* Модалки */}
      <SupplierFormModal mode="create" opened={createOpened} onClose={() => setCreateOpened(false)} onSubmit={handleCreate} />

      {editingSupplier && (
        <SupplierFormModal
          mode="edit" opened={true} initialValue={editingSupplier}
          onClose={() => setEditingSupplier(null)}
          onSubmit={handleUpdate}
          onDelete={() => { setSelection([editingSupplier.id]); setEditingSupplier(null); setShowDeleteConfirm(true); }}
        />
      )}

      <DeleteSupplierModal count={selection.length} opened={showDeleteConfirm} onClose={() => setShowDeleteConfirm(false)} onConfirm={handleDeleteConfirm} />
    </Container>
  );
}