'use client';

import { Title, Table, Container, Button, Group, Card } from '@mantine/core';

export default function SuppliersPage() {
  return (
    <Container size="xl" py="md">
      <Group justify="space-between" mb="lg">
        <Title order={2}>Поставщики</Title>
        <Button>Добавить поставщика</Button>
      </Group>

      <Card withBorder shadow="sm" radius="md">
        <Table verticalSpacing="sm">
          <Table.Thead>
            <Table.Tr>
              <Table.Th>Наименование</Table.Th>
              <Table.Th>Тип</Table.Th>
              <Table.Th>БИН/ИИН</Table.Th>
              <Table.Th>Статус</Table.Th>
              <Table.Th align="right">Действия</Table.Th>
            </Table.Tr>
          </Table.Thead>
          <Table.Tbody>
            {/* here will be the suppliers data */}
            <Table.Tr>
              <Table.Td colSpan={5} align="center" c="dimmed" py="xl">
                Список пока пуст. Данные появятся после интеграции с API.
              </Table.Td>
            </Table.Tr>
          </Table.Tbody>
        </Table>
      </Card>
    </Container>
  );
}