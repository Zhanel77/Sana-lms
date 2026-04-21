"use client";

import type { ContractHistoryItem } from "@/entities/contract/model/contract.types";

interface ContractHistoryTableProps {
  items: ContractHistoryItem[];
}

export function ContractHistoryTable({ items }: ContractHistoryTableProps) {
  if (!items.length) {
    return (
      <div style={emptyStyle}>
        История изменений пока отсутствует.
      </div>
    );
  }

  return (
    <div style={wrapStyle}>
      <table style={tableStyle}>
        <thead>
          <tr>
            <th style={headCellStyle}>Дата</th>
            <th style={headCellStyle}>Пользователь</th>
            <th style={headCellStyle}>Действие</th>
            <th style={headCellStyle}>Изменения</th>
          </tr>
        </thead>

        <tbody>
          {items.map((item) => (
            <tr key={item.id}>
              <td style={cellStyle}>{formatDate(item.date)}</td>
              <td style={cellStyle}>{item.user}</td>
              <td style={cellStyle}>{getActionLabel(item.action)}</td>
              <td style={cellStyle}>{item.changes}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function getActionLabel(action: ContractHistoryItem["action"]): string {
  switch (action) {
    case "CREATED":
      return "Создание";
    case "UPDATED":
      return "Изменение";
    case "AMENDMENT_ADDED":
      return "Продление";
    case "AMENDMENT_UPDATED":
      return "Изменение доп. соглашения";
    case "AMENDMENT_DELETED":
      return "Удаление доп. соглашения";
    case "FILE_UPLOADED":
      return "Загрузка файла";
    case "IGNORE_EXPIRING_SOON":
      return "Игнорирование";
    default:
      return action;
  }
}

function formatDate(value: string): string {
  return new Intl.DateTimeFormat("ru-RU", {
    dateStyle: "short",
    timeStyle: "short",
  }).format(new Date(value));
}

const wrapStyle: React.CSSProperties = {
  marginTop: 24,
  border: "1px solid #E4E7EC",
  borderRadius: 12,
  overflow: "hidden",
};

const tableStyle: React.CSSProperties = {
  width: "100%",
  borderCollapse: "collapse",
  background: "#FFFFFF",
};

const headCellStyle: React.CSSProperties = {
  textAlign: "left",
  padding: "12px 14px",
  fontSize: 13,
  fontWeight: 600,
  color: "#344054",
  background: "#F9FAFB",
  borderBottom: "1px solid #E4E7EC",
};

const cellStyle: React.CSSProperties = {
  padding: "12px 14px",
  fontSize: 14,
  color: "#101828",
  borderBottom: "1px solid #F2F4F7",
  verticalAlign: "top",
};

const emptyStyle: React.CSSProperties = {
  marginTop: 24,
  padding: 16,
  border: "1px solid #E4E7EC",
  borderRadius: 12,
  background: "#FFFFFF",
  fontSize: 14,
  color: "#667085",
};