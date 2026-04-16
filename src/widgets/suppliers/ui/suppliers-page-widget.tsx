'use client';

import { useState, useEffect, useCallback } from 'react';
import { 
  Title, Table, Container, Button, Group, Badge, Loader, 
  Center, Text, Checkbox, Stack, Paper, TextInput, Select 
} from '@mantine/core';
import { IconTrash, IconPlus, IconSearch, IconPointFilled } from '@tabler/icons-react';
import { useSession } from "next-auth/react";
import { notifications } from "@mantine/notifications";

import { supplierApi } from '@/infrastructure/api/suppliers/suppliers.api';
import { Supplier, supplierTypeLabels, CreateSupplierInput, SupplierFilters } from '@/entities/supplier/model/supplier';
import { SupplierFormModal } from '@/features/suppliers/ui/supplier-form-modal';
import { DeleteSupplierModal } from '@/features/suppliers/ui/delete-supplier-modal';
import { ACCESS_POLICY } from '@/shared/lib/access-policy';
import { hasAnyRole } from '@/shared/lib/rbac';
import { ErrorState } from '@/shared/ui/error-state';

export function SupplierListWidget() {
  const { data: session, status } = useSession();
  const [suppliers, setSuppliers] = useState<Supplier[]>([]);
  const [loading, setLoading] = useState(true);
  const [selection, setSelection] = useState<string[]>([]);
  const roles = session?.roles ?? [];
  const canViewSuppliers = hasAnyRole(roles, ACCESS_POLICY.pages.suppliers);
  
  const [filters, setFilters] = useState<SupplierFilters>({
    name: '',
    type: undefined,
    is_active: undefined,
  });

  const [createOpened, setCreateOpened] = useState(false);
  const [editingSupplier, setEditingSupplier] = useState<Supplier | null>(null);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  const loadData = useCallback(async () => {
    setLoading(true);
    try {
      const data = await supplierApi.getList(filters);
      setSuppliers(data);
    } catch (error) {
      notifications.show({ color: 'red', title: 'Ошибка', message: 'Не удалось загрузить данные' });
    } finally {
      setLoading(false);
    }
  }, [filters]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const toggleRow = (id: string) =>
    setSelection((current) =>
      current.includes(id) ? current.filter((item) => item !== id) : [...current, id]
    );

  const toggleAll = () =>
    setSelection((current) => (current.length === suppliers.length ? [] : suppliers.map((item) => item.id)));

  if (status === "loading") {
    return (
      <Container size="xl" py="md">
        <Center py="xl">
          <Loader />
        </Center>
      </Container>
    );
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

  return (
    <Container size="xl" py="md">
      <Stack gap="xl" maw={1200} mx="auto">
        <Group justify="space-between" align="flex-start">
          <Stack gap={4}>
            <Title order={1} fz={24} fw={700}>Поставщики услуг</Title>
            <Text c="dimmed" fz={16}>Управление внешними контрагентами и их статусами</Text>
          </Stack>
          
          <Group gap="xs">
            <Button 
              variant="light" 
              color="red" 
              radius="sm"
              disabled={selection.length === 0}
              leftSection={<IconTrash size={18} />}
              onClick={() => setShowDeleteConfirm(true)}
            >
              Удалить
            </Button>
            <Button 
              variant="filled" 
              color="indigo" 
              radius="sm"
              leftSection={<IconPlus size={18} />}
              onClick={() => setCreateOpened(true)}
            >
              Добавить
            </Button>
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
            clearable
            onChange={(val) => setFilters({ ...filters, type: val as any })}
          />
          <Select 
            placeholder="Статус" 
            radius="sm"
            data={[{ value: 'true', label: 'Активен' }, { value: 'false', label: 'Не активен' }]}
            clearable
            onChange={(val) => setFilters({ ...filters, is_active: val ? val === 'true' : undefined })}
          />
        </Group>

        <Paper withBorder radius="sm" p={0} style={{ overflow: 'hidden' }}>
          <Table verticalSpacing="md" horizontalSpacing="lg" highlightOnHover layout="fixed">
            <Table.Thead>
              <Table.Tr>
                <Table.Th style={{ width: 50 }}>
                  <Checkbox 
                    checked={selection.length === suppliers.length && suppliers.length > 0} 
                    indeterminate={selection.length > 0 && selection.length < suppliers.length} 
                    onChange={toggleAll} 
                    radius="sm"
                  />
                </Table.Th>
                <Table.Th c="dimmed" fw={600} w="33%">Название</Table.Th>
                <Table.Th w={88} c="dimmed" fw={600}>Тип</Table.Th>
                <Table.Th w={150} c="dimmed" fw={600}>БИН/ИИН</Table.Th>
                <Table.Th w={90} c="dimmed" fw={600}>Процент МС</Table.Th>
                <Table.Th w={130} c="dimmed" fw={600}>Статус</Table.Th>
              </Table.Tr>
            </Table.Thead>
            <Table.Tbody>
              {loading ? (
                <Table.Tr><Table.Td colSpan={6}><Center py="xl"><Loader size="sm" /></Center></Table.Td></Table.Tr>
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
                      <Checkbox 
                        checked={selection.includes(item.id)} 
                        onChange={() => toggleRow(item.id)} 
                        radius="sm"
                      />
                    </Table.Td>
                    <Table.Td><Text size="sm" fw={500}>{item.name}</Text></Table.Td>
                    <Table.Td><Text size="sm">{supplierTypeLabels[item.type]}</Text></Table.Td>
                    <Table.Td><Text size="sm">{item.bin_or_iin || '—'}</Text></Table.Td>
                    <Table.Td><Text size="sm">{item.local_content_pct?.toFixed(2) ?? '0.00'}</Text></Table.Td>
                    <Table.Td>
                      <Badge 
                        variant="outline" 
                        color="gray.4"
                        radius="xl"
                        h={32}
                        px="md"
                        styles={{
                          root: { 
                            //backgroundColor: '#fff', 
                            borderWidth: '1px',
                            color: '#212529',
                            textTransform: 'uppercase',
                            fontSize: '14px',
                            fontWeight: 600
                          },
                          section: { marginRight: 8 }
                        }}
                        leftSection={
                          <IconPointFilled 
                            size={11} 
                            color={item.is_active ? 'var(--mantine-color-green-filled)' : 'var(--mantine-color-red-filled)'} 
                          />
                        }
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
        mode="create" 
        opened={createOpened}
        onClose={() => setCreateOpened(false)}
        onSubmit={async (v: CreateSupplierInput) => { 
          await supplierApi.create(v); 
          setCreateOpened(false); 
          loadData(); 
        }}
      />

      {editingSupplier && (
        <SupplierFormModal
          mode="edit" 
          opened={true} 
          initialValue={editingSupplier}
          onClose={() => setEditingSupplier(null)}
          onSubmit={async (v: CreateSupplierInput) => { 
            await supplierApi.update(editingSupplier.id, v); 
            setEditingSupplier(null); 
            loadData(); 
          }}
          onDelete={() => {
            setSelection([editingSupplier.id]);
            setEditingSupplier(null);
            setShowDeleteConfirm(true);
          }}
        />
      )}

      <DeleteSupplierModal
        count={selection.length}
        opened={showDeleteConfirm}
        onClose={() => setShowDeleteConfirm(false)}
        onConfirm={async () => {
          await Promise.all(selection.map(id => supplierApi.delete(id)));
          setSelection([]);
          setShowDeleteConfirm(false);
          loadData();
        }}
      />
    </Container>
  );
}