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
import { semanticColors } from '@/shared/theme/tokens';

function formatCurrency(value: number): string {
  return value.toLocaleString('ru-RU', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

function getBudgetIndicatorColor(used: number, total: number): string {
  if (!total || total === 0) return '#E9ECEF';
  
  const ratio = used / total;

  if (ratio > 0.7) return semanticColors.error;   // >2/3 — красный
  if (ratio > 0.4) return semanticColors.warning; // 1/3-2/3 — желтый
  return semanticColors.success;                  // <1/3 — зеленый
}

export function SuppliersPageWidget() {
  const theme = useMantineTheme();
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
  const [importOpened, setImportOpened] = useState(false);
  const [editingSupplier, setEditingSupplier] = useState<Supplier | null>(null);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  const toggleRow = (id: string) => setSelection((curr) => curr.includes(id) ? curr.filter((i) => i !== id) : [...curr, id]);
  const toggleAll = () => setSelection((curr) => curr.length === suppliers.length ? [] : suppliers.map((s) => s.id));

  const handleFormSubmit = (values: CreateSupplierInput) => {
    const mutation = editingSupplier ? updateMutation : createMutation;
    const payload = editingSupplier ? { id: editingSupplier.id, input: values } : values;

    mutation.mutate(payload as any, {
      onSuccess: () => {
        notifications.show({ color: 'green', message: editingSupplier ? 'Данные обновлены' : 'Поставщик добавлен' });
        setEditingSupplier(null);
        setCreateOpened(false);
      },
      onError: (error: any) => {
        if (error.code === 'already_exists' || error.message?.includes('already exists')) {
          notifications.show({
            title: 'Ошибка',
            message: 'Поставщик с таким БИН/ИИН уже зарегистрирован в системе',
            color: 'red',
          });
        } else {
          notifications.show({
            title: 'Ошибка',
            message: 'Не удалось сохранить данные. Попробуйте позже.',
            color: 'red',
          });
        }
      }
    });
  };

  const handleDelete = async () => {
    const idsToDelete = selection; 
    if (idsToDelete.length === 0) return;

    try {
      await Promise.all(
        idsToDelete.map((id) => 
          deleteMutation.mutateAsync([id] as any) 
        )
      );

      notifications.show({ 
        color: 'green', 
        message: idsToDelete.length === 1 ? 'Поставщик удален' : 'Поставщики удалены' 
      });
      setSelection([]);
      setShowDeleteConfirm(false);
    } catch (error) {
      notifications.show({ color: 'red', message: 'Ошибка при удалении' });
    }
  };

  if (status === "loading") return <Center py="xl"><Loader color="indigo" /></Center>;

  const inputStyles = {
    input: { 
      height: 30, 
      fontSize: rem(14), 
      background: "#FFFFFF",
      color: semanticColors.textMuted,
      borderRadius: theme.radius.sm,
    },
  };

  const checkboxStyles = {
    input: { 
      width: 20, 
      height: 20, 
      borderRadius: 2, 
      border: "1px solid #DEE2E6" 
    },
  };

  const handleDeleteFromForm = () => {
    if (editingSupplier) {
      setSelection([editingSupplier.id]); 
      setEditingSupplier(null);
      setShowDeleteConfirm(true);
    }
  };

  return (
    <Box style={{ background: "#F8FAFC", minHeight: "100vh", padding: `54px 64px`, width: '100%' }}>
      
      {/* HEADER SECTION */}
      <Group justify="space-between" align="flex-start" mb={32}>
        <Stack gap={4}>
          <Text style={{ fontSize: rem(24), fontWeight: 600, color: "#1A1A1A", lineHeight: "24px", fontFamily: theme.fontFamily }}>
            Поставщики услуг
          </Text>
          <Text style={{ fontSize: rem(16), color: semanticColors.textMuted, lineHeight: "24px", fontFamily: theme.fontFamily }}>
            Управление поставщиками обучающих услуг и внешними контрагентами.
          </Text>
        </Stack>

        <Group gap={12}>
          <Button
            onClick={() => selection.length > 0 && setShowDeleteConfirm(true)}
            style={{
              width: 109, height: 42,
              background: selection.length > 0 ? semanticColors.error : "#FFF5F5",
              color: selection.length > 0 ? "#FFFFFF" : semanticColors.error,
              fontWeight: 600, border: 'none',
              borderRadius: theme.radius.sm // 10px по теме
            }}
          >
            Удалить
          </Button>

          <Menu position="bottom-end" shadow="sm">
            <Menu.Target>
              <Button
                rightSection={<IconChevronDown size={16} />}
                style={{ 
                  width: 138, height: 42, 
                  background: semanticColors.primary, 
                  fontWeight: 600,
                  borderRadius: theme.radius.sm 
                }}
              >
                Добавить
              </Button>
            </Menu.Target>
            <Menu.Dropdown>
              <Menu.Item leftSection={<IconUserPlus size={16} />} onClick={() => setCreateOpened(true)}>одного поставщика</Menu.Item>
              <Menu.Item leftSection={<IconFileSpreadsheet size={16} />} onClick={() => setImportOpened(true)}>таблицу поставщиков</Menu.Item>
            </Menu.Dropdown>
          </Menu>
        </Group>
      </Group>

      {/* ОСНОВНОЙ БЛОК: Paper radius md (16px) по Figma */}
      <Paper withBorder radius="md" p={0} style={{ overflow: "hidden", background: "#FFFFFF" }}>
        
        {/* ФИЛЬТРЫ */}
        <Group gap={12} p="20px 24px">
          <TextInput
            rightSection={<IconSearch size={12} color={semanticColors.textMuted} />}
            placeholder="Поиск"
            value={filters.name}
            onChange={(e) => setFilters({ ...filters, name: e.currentTarget.value })}
            style={{ width: 372 }}
            styles={inputStyles}
          />
          <Select
            data={[{ value: 'ALL', label: 'Все типы' }, { value: 'LEGAL', label: 'Юр. лицо' }, { value: 'INDIVIDUAL', label: 'Физ. лицо' }]}
            value={filters.type || 'ALL'}
            onChange={(v) => setFilters({ ...filters, type: v === 'ALL' ? undefined : (v as any) })}
            style={{ width: 200 }}
            styles={inputStyles}
          />
          <Select
            data={[{ value: 'ALL', label: 'Все статусы' }, { value: 'true', label: 'Активен' }, { value: 'false', label: 'Не активен' }]}
            value={filters.is_active === undefined ? 'ALL' : String(filters.is_active)}
            onChange={(v) => setFilters({ ...filters, is_active: v === 'ALL' ? undefined : v === 'true' })}
            style={{ width: 200 }}
            styles={inputStyles}
          />
        </Group>

        {/* ТАБЛИЦА */}
        <Box style={{ overflowX: 'auto' }}>
          <Table horizontalSpacing="lg" highlightOnHover style={{ width: '100%', minWidth: 1050 }}>
            <Table.Thead style={{ borderBottom: `1.5px solid #F1F5F9` }}>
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
                    color: semanticColors.textMuted, 
                    fontFamily: 'Inter, sans-serif',
                    fontSize: rem(14), 
                    fontWeight: 700 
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
                  style={{ cursor: 'pointer', height: item.name.length > 30 ? 59 : 37 }}
                >
                  <Table.Td onClick={(e) => e.stopPropagation()}>
                    <Checkbox checked={selection.includes(item.id)} onChange={() => toggleRow(item.id)} styles={checkboxStyles} />
                  </Table.Td>
                  <Table.Td 
                    style={{ 
                      fontFamily: theme.fontFamily, 
                      fontSize: rem(14), 
                      color: "#000",
                      maxWidth: rem(300),
                      lineHeight: "1.2",
                      paddingTop: rem(8),
                      paddingBottom: rem(8)
                    }}
                  >
                    <Text size="sm" style={{ wordWrap: 'break-word', whiteSpace: 'normal' }}>
                      {item.name}
                    </Text>
                  </Table.Td>
                  <Table.Td style={{ fontFamily: theme.fontFamily, fontSize: rem(14), color: "#000" }}>{supplierTypeLabels[item.type] || item.type}</Table.Td>
                  <Table.Td style={{ fontFamily: theme.fontFamily, fontSize: rem(14), color: "#000" }}>{item.bin_or_iin || "—"}</Table.Td>
                  
                  <Table.Td>
                    <Stack gap={4}>
                      <Group justify="space-between" wrap="nowrap">
                        <Text style={{ fontFamily: theme.fontFamily, fontSize: rem(14), color: "#000" }}>
                          {formatCurrency(item.budget_used ?? 0)}
                        </Text>
                        <Text style={{ fontFamily: theme.fontFamily, fontSize: rem(14), color: "#000" }}>
                          {formatCurrency(item.budget_total ?? 0)}
                        </Text>
                      </Group>

                      <Box h={3} bg="#E9ECEF" style={{ borderRadius: 4, overflow: 'hidden' }}>
                        <Box 
                          h="100%" 
                          w={`${(item.budget_total && item.budget_total > 0) 
                            ? Math.min(((item.budget_used ?? 0) / item.budget_total) * 100, 100) 
                            : 0}%`}
                          
                          bg={getBudgetIndicatorColor(item.budget_used ?? 0, item.budget_total ?? 0)} 
                          
                          style={{ transition: 'width 0.3s ease' }}
                        />
                      </Box>
                    </Stack>
                  </Table.Td>

                  <Table.Td style={{ fontFamily: theme.fontFamily, fontSize: rem(14), color: "#000" }}>{Number(item.local_content_pct || 0).toFixed(2)}</Table.Td>
                  <Table.Td>
                    <Box
                      style={{
                        width: item.is_active ? 86 : 104,
                        height: 20,
                        borderRadius: 8,
                        border: `1px solid #CBD5E1`,
                        background: "#FFF",
                        display: 'flex',
                        alignItems: 'center',
                        padding: '0 8px',
                      }}
                    >
                      <Box
                        style={{
                          width: 6,
                          height: 6,
                          borderRadius: "50%",
                          background: item.is_active ? semanticColors.success : semanticColors.error,
                          marginRight: 6,
                          flexShrink: 0,
                        }}
                      />

                      <Text
                        style={{
                          fontSize: rem(11),
                          fontWeight: 700,
                          color: "#1A1A1A",
                          fontFamily: theme.fontFamily,
                          lineHeight: "18px",
                          height: "100%",
                          display: 'flex',
                          alignItems: 'center', 
                          whiteSpace: 'nowrap',
                          marginTop: rem(-0.5), 
                        }}
                      >
                        {item.is_active ? 'АКТИВЕН' : 'НЕ АКТИВЕН'}
                      </Text>
                    </Box>
                  </Table.Td>
                </Table.Tr>
              ))}
            </Table.Tbody>
          </Table>
        </Box>
      </Paper>

      {/* Модалки */}
      <SupplierFormModal 
        mode={editingSupplier ? "edit" : "create"} 
        opened={createOpened || !!editingSupplier} 
        initialValue={editingSupplier ?? undefined} 
        onClose={() => { 
          setCreateOpened(false); 
          setEditingSupplier(null); 
        }} 
        onSubmit={handleFormSubmit} 
        onDelete={handleDeleteFromForm}
        loading={createMutation.isPending || updateMutation.isPending} 
      />
      <DeleteSupplierModal count={selection.length} opened={showDeleteConfirm} onClose={() => setShowDeleteConfirm(false)} onConfirm={handleDelete} loading={deleteMutation.isPending} />
      <ImportSuppliersModal opened={importOpened} onClose={() => setImportOpened(false)} onRefresh={() => refetch()} />
    </Box>
  );
}