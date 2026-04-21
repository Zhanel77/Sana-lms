import {
  ScrollArea,
  Table,
  TableTbody,
  TableTd,
  TableTh,
  TableThead,
  TableTr,
  Text,
} from "@mantine/core";
import type { ReactNode } from "react";

type TableColumn<T> = {
  key: string;
  label: string;
  render?: (row: T) => ReactNode;
  width?: number | string;
};

type AppTableProps<T> = {
  columns: TableColumn<T>[];
  data: T[];
  emptyMessage: string;
  rowKey: (row: T) => React.Key;
};

<<<<<<< HEAD
export function AppTable<T>({ columns, data, emptyMessage, rowKey }: AppTableProps<T>) {
=======
export function AppTable<T>({
  columns,
  data,
  emptyMessage,
  rowKey,
}: AppTableProps<T>) {
>>>>>>> feat/contracts-suppliers-actions
  if (data.length === 0) {
    return (
      <Text c="dimmed" size="sm">
        {emptyMessage}
      </Text>
    );
  }

  return (
    <ScrollArea>
      <Table highlightOnHover horizontalSpacing="lg" verticalSpacing="md">
        <TableThead>
          <TableTr>
            {columns.map((column) => (
              <TableTh key={column.key} w={column.width}>
                {column.label}
              </TableTh>
            ))}
          </TableTr>
        </TableThead>
        <TableTbody>
          {data.map((row) => (
            <TableTr key={rowKey(row)}>
              {columns.map((column) => (
                <TableTd key={column.key}>
                  {column.render ? column.render(row) : null}
                </TableTd>
              ))}
            </TableTr>
          ))}
        </TableTbody>
      </Table>
    </ScrollArea>
  );
}
