'use client';

import { useState } from 'react';
import {
  Table, Button, Group, Loader, Center, Text, Checkbox, 
  Stack, TextInput, Select, rem, Menu, Box, Paper, useMantineTheme
} from '@mantine/core';
import {
  IconChevronDown,
  IconFileSpreadsheet,
  IconSearch,
  IconUserPlus,
} from "@tabler/icons-react";
import { useSession } from "next-auth/react";
import { notifications } from "@mantine/notifications";
import { useDebouncedValue } from '@mantine/hooks';
import { useRouter } from "next/navigation";

import {
  useSuppliers,
  useCreateSupplier,
  useUpdateSupplier,
  useDeleteSuppliers
} from '@/features/suppliers/model/use-suppliers';
import { supplierTypeLabels, SupplierFilters, Supplier, CreateSupplierInput } from '@/entities/supplier/model/supplier';
import { SupplierFormModal } from '@/features/suppliers/ui/supplier-form-modal';
import { DeleteSupplierModal } from '@/features/suppliers/ui/delete-supplier-modal';
import { semanticColors } from '@/shared/theme/tokens';

function formatCurrency(value: number): string {
  return value.toLocaleString('ru-RU', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

export function SuppliersPageWidget() {
  const theme = useMantineTheme();
  const router = useRouter();
  const { status } = useSession();
  const [selection, setSelection] = useState<string[]>([]);
  const [filters, setFilters] = useState<SupplierFilters>({ name: '', type: undefined, is_active: undefined });
  const [debouncedSearch] = useDebouncedValue(filters.name, 300);

  const { data: suppliers = [], isLoading, isError, refetch } = useSuppliers({ 
    ...filters, 
    name: debouncedSearch,
  });

  const createMutation = useCreateSupplier();
  const updateMutation = useUpdateSupplier();
  const deleteMutation = useDeleteSuppliers();

  const [createOpened, setCreateOpened] = useState(false);
  const [editingSupplier, setEditingSupplier] = useState<Supplier | null>(null);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  function getBudgetIndicatorColor(used: number, total: number): string {
    if (!total || total === 0) return theme.colors.ink[1];
    const ratio = used / total;
    if (ratio > 0.7) return theme.colors.error[6];
    if (ratio > 0.4) return theme.colors.warning[6];
    return theme.colors.success[6];
  }

  const toggleRow = (id: string) => setSelection((curr) => curr.includes(id) ? curr.filter((i) => i !== id) : [...curr, id]);
  const toggleAll = () => setSelection((curr) => curr.length === suppliers.length ? [] : suppliers.map((s) => s.id));

  const handleFormSubmit = (values: CreateSupplierInput) => {
    const mutation = editingSupplier ? updateMutation : createMutation;
    const payload = editingSupplier ? { id: editingSupplier.id, input: values } : values;

    mutation.mutate(payload as any, {
      onSuccess: () => {
        notifications.show({ color: 'success', message: editingSupplier ? 'Данные обновлены' : 'Поставщик добавлен' });
        setEditingSupplier(null);
        setCreateOpened(false);
      },
      onError: (error: any) => {
        const isDuplicate = error.code === 'already_exists' || error.message?.includes('already exists');
        notifications.show({
          title: 'Ошибка',
          message: isDuplicate ? 'Поставщик с таким БИН/ИИН уже зарегистрирован' : 'Не удалось сохранить данные',
          color: 'error',
        });
      }
    });
  };

  const handleDelete = async () => {
    try {
      await Promise.all(selection.map((id) => deleteMutation.mutateAsync([id] as any)));
      notifications.show({ color: 'success', message: selection.length === 1 ? 'Поставщик удален' : 'Поставщики удалены' });
      setSelection([]);
      setShowDeleteConfirm(false);
    } catch (error) {
      notifications.show({ color: 'error', message: 'Ошибка при удалении' });
    }
  };

  if (status === "loading") return <Center py="xl"><Loader color="primary" /></Center>;

  const inputStyles = {
    input: { 
      height: rem(36), 
      fontSize: rem(14), 
      background: theme.white,
      color: theme.colors.ink[9],
      borderRadius: theme.radius.sm,
      borderColor: theme.colors.ink[2],
    },
  };

  const checkboxStyles = {
    input: { 
      cursor: 'pointer',
      borderRadius: theme.radius.sm === rem(10) ? rem(4) : theme.radius.sm,
    },
  };

  return (
    <Box style={{ background: "#F8FAFC", minHeight: "100vh", padding: `${theme.spacing.xl} ${rem(64)}`, width: '100%'}}>
      <Group justify="space-between" align="flex-start" mb={theme.spacing.xl}>
        <Stack gap={4}>
          <Text style={{ fontSize: theme.headings.sizes.h1.fontSize, fontWeight: 700, color: theme.black, fontFamily: theme.fontFamily }}>
            Поставщики услуг
          </Text>
          <Text style={{ fontSize: rem(16), color: theme.colors.ink[6], fontFamily: theme.fontFamily }}>
            Управление поставщиками обучающих услуг и внешними контрагентами.
          </Text>
        </Stack>

        <Group gap={theme.spacing.sm}>
          <Button
            onClick={() => selection.length > 0 && setShowDeleteConfirm(true)}
            style={{ 
              backgroundColor: selection.length > 0 ? semanticColors.error : "#FFF5F5",
              color: selection.length > 0 ? "#FFFFFF" : semanticColors.error,
              fontWeight: 400, 
              height: rem(42), 
              borderRadius: theme.radius.sm 
            }}
          >
            Удалить
          </Button>

          <Menu position="bottom-end" shadow="sm">
            <Menu.Target>
              <Button
                color="primary"
                rightSection={<IconChevronDown size={16} />}
                style={{ height: rem(42), fontWeight: 400, borderRadius: theme.radius.sm }}
              >
                Добавить
              </Button>
            </Menu.Target>
            <Menu.Dropdown>
              <Menu.Item leftSection={<IconUserPlus size={16} />} onClick={() => setCreateOpened(true)}>одного поставщика</Menu.Item>
              <Menu.Item leftSection={<IconFileSpreadsheet size={16} />} onClick={() => router.push('/suppliers/import')}>таблицу поставщиков</Menu.Item>
            </Menu.Dropdown>
          </Menu>
        </Group>
      </Group>

      <Paper withBorder radius="lg" p={0} style={{ overflow: "hidden", background: theme.white }}>
        <Group gap={theme.spacing.sm} p={`${theme.spacing.md} ${theme.spacing.lg}`}>
          <TextInput
            rightSection={<IconSearch size={16} color={theme.colors.ink[4]} />}
            placeholder="Поиск"
            value={filters.name}
            onChange={(e) => setFilters({ ...filters, name: e.currentTarget.value })}
            style={{ width: rem(372) }}
            styles={inputStyles}
          />
          <Select
            data={[{ value: 'ALL', label: 'Все типы' }, { value: 'LEGAL', label: 'Юр. лицо' }, { value: 'INDIVIDUAL', label: 'Физ. лицо' }]}
            value={filters.type || 'ALL'}
            onChange={(v) => setFilters({ ...filters, type: v === 'ALL' ? undefined : (v as any) })}
            style={{ width: rem(200) }}
            styles={inputStyles}
          />
          <Select
            data={[{ value: 'ALL', label: 'Все статусы' }, { value: 'true', label: 'Активен' }, { value: 'false', label: 'Не активен' }]}
            value={filters.is_active === undefined ? 'ALL' : String(filters.is_active)}
            onChange={(v) => setFilters({ ...filters, is_active: v === 'ALL' ? undefined : v === 'true' })}
            style={{ width: rem(200) }}
            styles={inputStyles}
          />
        </Group>

        <Box style={{ overflowX: 'auto' }}>
          <Table horizontalSpacing="lg" verticalSpacing="sm" highlightOnHover style={{ width: '100%', minWidth: 1050 }}>
            <Table.Thead style={{ borderBottom: `1.5px solid ${theme.colors.ink[1]}` }}>
              <Table.Tr>
                <Table.Th style={{ width: 60 }}>
                  <Checkbox 
                    checked={selection.length === suppliers.length && suppliers.length > 0} 
                    onChange={toggleAll}
                    styles={checkboxStyles}
                  />
                </Table.Th>
                {['Название', 'Тип', 'БИН/ИИН', 'Усвоенный бюджет', 'Процент МС', 'Статус'].map((head) => (
                  <Table.Th key={head} style={{ 
                    color: theme.colors.ink[7], 
                    fontSize: rem(14), 
                    fontWeight: 700,
                    textTransform: 'uppercase',
                    letterSpacing: rem(0.5)
                  }}>
                    {head}
                  </Table.Th>
                ))}
              </Table.Tr>
            </Table.Thead>
            <Table.Tbody>
              {suppliers.map((item) => (
                <Table.Tr 
                  key={item.id} 
                  onClick={() => setEditingSupplier(item)} 
                  style={{ cursor: 'pointer' }}
                >
                  <Table.Td onClick={(e) => e.stopPropagation()}>
                    <Checkbox checked={selection.includes(item.id)} onChange={() => toggleRow(item.id)} styles={checkboxStyles} />
                  </Table.Td>
                  <Table.Td style={{ maxWidth: rem(300) }}>
                    <Text size="sm" fw={400} style={{ wordWrap: 'break-word', whiteSpace: 'normal', color: theme.black }}>
                      {item.name}
                    </Text>
                  </Table.Td>
                  <Table.Td><Text size="sm">{supplierTypeLabels[item.type] || item.type}</Text></Table.Td>
                  <Table.Td><Text size="sm">{item.bin_or_iin || "—"}</Text></Table.Td>
                  
                  <Table.Td style={{ minWidth: rem(200) }}>
                    <Stack gap={4}>
                      <Group justify="space-between" wrap="nowrap">
                        <Text size="sm">{formatCurrency(item.budget_used ?? 0)}</Text>
                        <Text size="sm">{formatCurrency(item.budget_total ?? 0)}</Text>
                      </Group>
                      <Box h={6} bg={theme.colors.ink[1]} style={{ borderRadius: theme.radius.xl, overflow: 'hidden' }}>
                        <Box 
                          h="100%" 
                          w={`${(item.budget_total && item.budget_total > 0) ? Math.min(((item.budget_used ?? 0) / item.budget_total) * 100, 100) : 0}%`}
                          bg={getBudgetIndicatorColor(item.budget_used ?? 0, item.budget_total ?? 0)} 
                          style={{ transition: 'width 0.3s ease' }}
                        />
                      </Box>
                    </Stack>
                  </Table.Td>

                  <Table.Td><Text size="sm" fw={400}>{Number(item.local_content_pct || 0).toFixed(2)}</Text></Table.Td>
                  <Table.Td>
                    <Group 
                      gap={6} 
                      px={8} 
                      h={24} 
                      style={{ 
                        border: `1px solid ${theme.colors.ink[2]}`, 
                        borderRadius: theme.radius.sm,
                        display: 'inline-flex',
                        background: theme.white
                      }}
                    >
                      <Box
                        style={{
                          width: 6, height: 6, borderRadius: "50%",
                          background: item.is_active ? theme.colors.success[6] : theme.colors.error[6],
                        }}
                      />
                      <Text style={{ fontSize: rem(11), fontWeight: 700, color: "#495057", letterSpacing: rem(0.3) }}>
                        {item.is_active ? 'АКТИВЕН' : 'НЕ АКТИВЕН'}
                      </Text>
                    </Group>
                  </Table.Td>
                </Table.Tr>
              ))}
            </Table.Tbody>
          </Table>
        </Box>
      </Paper>

      <SupplierFormModal 
        mode={editingSupplier ? "edit" : "create"} 
        opened={createOpened || !!editingSupplier} 
        initialValue={editingSupplier ?? undefined} 
        onClose={() => { setCreateOpened(false); setEditingSupplier(null); }} 
        onSubmit={handleFormSubmit} 
        onDelete={() => {
          if (editingSupplier) {
            setSelection([editingSupplier.id]);
            setEditingSupplier(null);
            setShowDeleteConfirm(true);
          }
        }}
        loading={createMutation.isPending || updateMutation.isPending} 
      />
      <DeleteSupplierModal count={selection.length} opened={showDeleteConfirm} onClose={() => setShowDeleteConfirm(false)} onConfirm={handleDelete} loading={deleteMutation.isPending} />
    </Box>
  );
}