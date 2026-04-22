'use client';

import { useState } from 'react';
import {
  Title, Table, Container, Button, Group, Badge, Loader,
  Center, Text, Checkbox, Stack, Paper, TextInput, Select, rem, Menu, Box
} from '@mantine/core';
import {
  IconTrash, IconPlus, IconSearch, IconPointFilled, IconTableImport, IconChevronDown, IconUserPlus
} from '@tabler/icons-react';
import { useSession } from "next-auth/react";
import { notifications } from "@mantine/notifications";
import { useDebouncedValue } from '@mantine/hooks';

import {
  useSuppliers,
  useCreateSupplier,
  useUpdateSupplier,
  useDeleteSuppliers
} from '@/features/suppliers/model/use-suppliers';
import { supplierTypeLabels, SupplierFilters, Supplier, CreateSupplierInput } from '@/entities/supplier/model/supplier';
import { SupplierFormModal } from '@/features/suppliers/ui/supplier-form-modal';
import { DeleteSupplierModal } from '@/features/suppliers/ui/delete-supplier-modal';
import { ImportSuppliersModal } from '@/features/suppliers/ui/import-suppliers-modal';
import { ACCESS_POLICY } from '@/shared/lib/access-policy';
import { hasAnyRole } from '@/shared/lib/rbac';
import { ErrorState } from '@/shared/ui/error-state';
import { semanticColors } from '@/shared/theme/tokens';

function formatCurrency(value: number): string {
  return value.toLocaleString('ru-RU', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

function getBudgetIndicatorColor(used: number, total: number): string {
  if (total === 0) return 'var(--mantine-color-gray-2)';
  const ratio = used / total;
  if (ratio <= 1 / 3) return semanticColors.success;
  if (ratio <= 2 / 3) return semanticColors.warning;
  return semanticColors.error;
}

export function SuppliersPageWidget() {
  const { data: session, status } = useSession();
  const [selection, setSelection] = useState<string[]>([]);

  const [filters, setFilters] = useState<SupplierFilters>({
    name: '',
    type: undefined,
    is_active: undefined,
  });

  const [debouncedSearch] = useDebouncedValue(filters.name, 300);

  const roles = session?.roles ?? [];
  const canViewSuppliers = hasAnyRole(roles, ACCESS_POLICY.pages.suppliers);

  const {
    data: suppliers = [],
    isLoading,
    isError,
    refetch
  } = useSuppliers({ ...filters, name: debouncedSearch });

  const createMutation = useCreateSupplier();
  const updateMutation = useUpdateSupplier();
  const deleteMutation = useDeleteSuppliers();

  const [createOpened, setCreateOpened] = useState(false);
  const [importOpened, setImportOpened] = useState(false);
  const [editingSupplier, setEditingSupplier] = useState<Supplier | null>(null);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  const handleFormSubmit = (values: CreateSupplierInput) => {
    if (editingSupplier) {
      updateMutation.mutate(
        { id: editingSupplier.id, input: values },
        {
          onSuccess: () => {
            notifications.show({ color: 'green', message: 'Данные обновлены' });
            setEditingSupplier(null);
          },
        }
      );
    } else {
      createMutation.mutate(values, {
        onSuccess: () => {
          notifications.show({ color: 'green', message: 'Поставщик успешно добавлен' });
          setCreateOpened(false);
        },
      });
    }
  };

  const handleDelete = () => {
    const activeIdsToDelete = suppliers
      .filter((s) => selection.includes(s.id) && s.is_active)
      .map((s) => s.id);

    if (activeIdsToDelete.length === 0) return;

    deleteMutation.mutate(activeIdsToDelete, {
      onSuccess: () => {
        notifications.show({ color: 'green', message: 'Удаление выполнено' });
        setSelection([]);
        setShowDeleteConfirm(false);
      }
    });
  };

  const toggleRow = (id: string) =>
    setSelection((current) =>
      current.includes(id) ? current.filter((item) => item !== id) : [...current, id]
    );

  const toggleAll = () =>
    setSelection((current) => (current.length === suppliers.length ? [] : suppliers.map((item) => item.id)));

  if (status === "loading") {
    return <Center py="xl"><Loader color="indigo" /></Center>;
  }

  if (!canViewSuppliers) {
    return (
      <Container size="xl" py="md">
        <ErrorState
          title="Доступ запрещён"
          description="У вас нет прав для просмотра страницы поставщиков."
        />
      </Container>
    );
  }

  const hasActiveSelected = suppliers
    .filter((s) => selection.includes(s.id))
    .some((s) => s.is_active);

  return (
    <Container size="xl" py="md">
      <Stack gap="xl" maw={1200} mx="auto">
        <Group justify="space-between" align="flex-start">
          <Stack gap={4}>
            <Title order={1} fz={24} fw={700} style={{ letterSpacing: rem(-0.5) }}>
              Поставщики услуг
            </Title>
            <Text c="dimmed" fz={16}>Управление внешними контрагентами и их статусами</Text>
          </Stack>

          <Group gap="xs">
            <Button
              variant="light"
              color="red"
              radius="sm"
              disabled={selection.length === 0 || !hasActiveSelected || deleteMutation.isPending}
              leftSection={<IconTrash size={18} />}
              onClick={() => setShowDeleteConfirm(true)}
            >
              Удалить
            </Button>

            <Menu shadow="md" width={240} position="bottom-end">
              <Menu.Target>
                <Button variant="filled" color="indigo" radius="sm" leftSection={<IconPlus size={18} />} rightSection={<IconChevronDown size={14} />}>
                  Добавить
                </Button>
              </Menu.Target>
              <Menu.Dropdown>
                <Menu.Item leftSection={<IconUserPlus size={16} />} onClick={() => setCreateOpened(true)}>
                  Одного поставщика
                </Menu.Item>
                <Menu.Item leftSection={<IconTableImport size={16} />} onClick={() => setImportOpened(true)}>
                  Импорт (Excel)
                </Menu.Item>
              </Menu.Dropdown>
            </Menu>
          </Group>
        </Group>

        <Group grow align="flex-end" gap="md">
          <TextInput
            placeholder="Поиск по названию"
            radius="sm"
            leftSection={<IconSearch size={16} />}
            value={filters.name}
            onChange={(e) => setFilters({ ...filters, name: e.currentTarget.value })}
          />
          <Select
            placeholder="Выберите тип"
            radius="sm"
            data={[{ value: 'LEGAL', label: 'Юр. лицо' }, { value: 'INDIVIDUAL', label: 'Физ. лицо' }]}
            value={filters.type}
            onChange={(val) => setFilters({ ...filters, type: val as any })}
            clearable
          />
          <Select
            placeholder="Статус"
            radius="sm"
            data={[{ value: 'true', label: 'Активен' }, { value: 'false', label: 'Не активен' }]}
            value={filters.is_active === undefined ? null : String(filters.is_active)}
            onChange={(val) => setFilters({ ...filters, is_active: val ? val === 'true' : undefined })}
            clearable
          />
        </Group>

        <Paper withBorder radius="sm" p={0}>
          <Table verticalSpacing="md" horizontalSpacing="lg" highlightOnHover>
            <Table.Thead>
              <Table.Tr>
                <Table.Th style={{ width: 50 }}><Checkbox checked={selection.length === suppliers.length && suppliers.length > 0} onChange={toggleAll} /></Table.Th>
                <Table.Th>Название</Table.Th>
                <Table.Th>Тип</Table.Th>
                <Table.Th>БИН/ИИН</Table.Th>
                <Table.Th w={250}>Усвоенный бюджет</Table.Th>
                <Table.Th>Процент МС</Table.Th>
                <Table.Th>Статус</Table.Th>
              </Table.Tr>
            </Table.Thead>
            <Table.Tbody>
              {isLoading ? (
                <Table.Tr><Table.Td colSpan={7}><Center py="xl"><Loader size="sm" /></Center></Table.Td></Table.Tr>
              ) : isError ? (
                <Table.Tr><Table.Td colSpan={7}><Text ta="center" py="xl" c="red">Ошибка загрузки данных</Text></Table.Td></Table.Tr>
              ) : (
                suppliers.map((item) => (
                  <Table.Tr key={item.id} onClick={() => setEditingSupplier(item)} style={{ cursor: 'pointer' }}>
                    <Table.Td onClick={(e) => e.stopPropagation()}>
                      <Checkbox checked={selection.includes(item.id)} onChange={() => toggleRow(item.id)} />
                    </Table.Td>
                    <Table.Td fw={500}>{item.name}</Table.Td>
                    <Table.Td>{supplierTypeLabels[item.type] || item.type}</Table.Td>
                    <Table.Td>{item.bin_or_iin || "—"}</Table.Td>
                    <Table.Td>
                      <Stack gap={4} w="100%">
                        <Group justify="space-between" wrap="nowrap">
                          <Text size="xs" fw={500}>{formatCurrency(item.budget_used ?? 0)}</Text>
                          <Text size="xs" fw={500}>{formatCurrency(item.budget_total ?? 0)}</Text>
                        </Group>
                        <Box h={6} w="100%" bg="var(--mantine-color-gray-1)" pos="relative" style={{ borderRadius: '4px', overflow: 'hidden' }}>
                          <Box
                            h="100%" pos="absolute" left={0} top={0}
                            w={`${Math.min(((item.budget_used ?? 0) / (item.budget_total ?? 1)) * 100, 100)}%`}
                            bg={getBudgetIndicatorColor(item.budget_used ?? 0, item.budget_total ?? 0)}
                            style={{ transition: 'width 0.3s ease' }}
                          />
                        </Box>
                      </Stack>
                    </Table.Td>
                    <Table.Td>{item.local_content_pct}%</Table.Td>
                    <Table.Td>
                      <Badge
                        variant="outline"
                        color="gray.4"
                        radius="xl"
                        h={32}
                        px="md"
                        styles={{
                          root: { borderWidth: '1px', color: '#212529', fontSize: '11px', fontWeight: 700 },
                          section: { marginRight: 8 }
                        }}
                        leftSection={<IconPointFilled size={14} color={item.is_active ? semanticColors.success : semanticColors.error} />}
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

      <SupplierFormModal
        mode={editingSupplier ? "edit" : "create"}
        opened={createOpened || !!editingSupplier}
        initialValue={editingSupplier ?? undefined}
        onClose={() => { setCreateOpened(false); setEditingSupplier(null); }}
        onSubmit={handleFormSubmit}
        loading={createMutation.isPending || updateMutation.isPending}
        onDelete={editingSupplier?.is_active ? () => {
          const id = editingSupplier.id;
          setEditingSupplier(null);
          setSelection([id]);
          setShowDeleteConfirm(true);
        } : undefined}
      />

      <DeleteSupplierModal
        count={selection.length}
        opened={showDeleteConfirm}
        onClose={() => setShowDeleteConfirm(false)}
        onConfirm={handleDelete}
        loading={deleteMutation.isPending}
      />

      <ImportSuppliersModal
        opened={importOpened}
        onClose={() => setImportOpened(false)}
        onRefresh={() => refetch()}
      />
    </Container>
  );
}