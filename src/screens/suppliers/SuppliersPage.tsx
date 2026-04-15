'use client';

import { useState, useEffect, useMemo } from 'react';
import { Title, Table, Container, Button, Group, Card, Badge, Loader, Center, Text, Checkbox } from '@mantine/core';
import { IconTrash, IconPlus } from '@tabler/icons-react';
import { supplierApi } from '@/entities/supplier/api/supplier.api';
import { Supplier, supplierTypeLabels } from '@/entities/supplier/model/types';

export default function SuppliersPage() {
  const [suppliers, setSuppliers] = useState<Supplier[]>([]);
  const [loading, setLoading] = useState(true);
  
  // Состояние для выбранных чекбоксов
  const [selection, setSelection] = useState<string[]>([]);

  useEffect(() => {
    const loadData = async () => {
      try {
        const data = await supplierApi.getList();
        setSuppliers(data);
      } catch (error) {
        console.error('Ошибка:', error);
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, []);

  // Определяем, активна ли кнопка удаления
  const isAnySelected = selection.length > 0;

  const toggleRow = (id: string) =>
    setSelection((current) =>
      current.includes(id) ? current.filter((item) => item !== id) : [...current, id]
    );

  const toggleAll = () =>
    setSelection((current) => (current.length === suppliers.length ? [] : suppliers.map((item) => item.id)));

  const formatPercent = (value: number | null) => {
    if (value === null) return '0.00';
    return value.toFixed(2);
  };

  return (
    <Container size="xl" py="md">
      {/* Шапка */}
      <Group justify="space-between" align="flex-start" mb="xl">
        <div>
          <Title order={1} fw={700} lts={-0.5}>Поставщики услуг</Title>
          <Text c="dimmed" size="sm" mt={4}>
            Управление поставщиками обучающих услуг и внешними контрагентами.
          </Text>
        </div>
        <Group gap="xs">
          {/* Динамическая кнопка удаления */}
          <Button 
            variant={isAnySelected ? "filled" : "light"} 
            color="red" 
            disabled={!isAnySelected} // Можно оставить disabled или просто менять вид
            leftSection={<IconTrash size={18} />}
          >
            Удалить
          </Button>
          <Button 
            variant="filled" 
            color="indigo" 
            leftSection={<IconPlus size={18} />}
          >
            Добавить
          </Button>
        </Group>
      </Group>

      {/* Заглушка фильтров */}
      <Card withBorder p="xs" radius="md" mb="md">
        <Text size="xs" c="dimmed" ta="center">Блок фильтров (в разработке)</Text>
      </Card>

      {/* Таблица */}
      <Card withBorder shadow="xs" radius="lg" p={0}>
        <Table verticalSpacing="md" horizontalSpacing="lg" highlightOnHover withRowBorders layout="fixed">
          <Table.Thead>
            <Table.Tr>
              <Table.Th style={{ width: 40 }}>
                <Checkbox 
                  checked={selection.length === suppliers.length && suppliers.length > 0} 
                  indeterminate={selection.length > 0 && selection.length < suppliers.length} 
                  onChange={toggleAll} 
                />
              </Table.Th>

              <Table.Th c="dimmed" fw={600} w="33%">Название</Table.Th>

              <Table.Th w={88} c="dimmed" fw={600}>Тип</Table.Th>
              <Table.Th w={220} c="dimmed" fw={600}>БИН/ИИН</Table.Th>
              <Table.Th w={110} c="dimmed" fw={600}>Процент МС</Table.Th>
              <Table.Th w={120} c="dimmed" fw={600}>Статус</Table.Th>
            </Table.Tr>
          </Table.Thead>
          <Table.Tbody>
            {loading ? (
              <Table.Tr>
                <Table.Td colSpan={6}><Center py="xl"><Loader size="sm" /></Center></Table.Td>
              </Table.Tr>
            ) : (
              suppliers.map((item) => {
                const isSelected = selection.includes(item.id);
                return (
                  <Table.Tr 
                    key={item.id} 
                    bg={isSelected ? 'var(--mantine-color-blue-light)' : undefined}
                    onClick={() => console.log('Edit:', item.id)}
                    style={{ cursor: 'pointer' }}
                  >
                    <Table.Td onClick={(e) => e.stopPropagation()}>
                      <Checkbox checked={isSelected} onChange={() => toggleRow(item.id)} />
                    </Table.Td>
                    <Table.Td>
                      <Text size="sm" fw={500} truncate="end">
                        {item.name}
                      </Text>
                    </Table.Td>
                    <Table.Td>{supplierTypeLabels[item.type]}</Table.Td>
                    <Table.Td>{item.bin_or_iin || '—'}</Table.Td>
                    <Table.Td>{formatPercent(item.local_content_pct)}</Table.Td>
                    <Table.Td>
                      <Group gap={8} wrap="nowrap">
                        <Badge color={item.is_active ? 'green' : 'red'} variant="filled" size="6px" p={0} circle />
                        <Badge 
                          color={item.is_active ? 'green' : 'red'} 
                          variant="light" 
                          radius="sm"
                          styles={{ label: { fontSize: '10px', fontWeight: 700 } }}
                        >
                          {item.is_active ? 'АКТИВЕН' : 'НЕ АКТИВЕН'}
                        </Badge>
                      </Group>
                    </Table.Td>
                  </Table.Tr>
                );
              })
            )}
          </Table.Tbody>
        </Table>
      </Card>
    </Container>
  );
}