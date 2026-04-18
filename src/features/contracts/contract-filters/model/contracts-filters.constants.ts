import type { ContractStatusFilter } from "./contract-filters.types";

export const CONTRACT_STATUS_FILTER_OPTIONS: {
  value: ContractStatusFilter;
  label: string;
}[] = [
  { value: "ALL", label: "Все" },
  { value: "EXPIRED", label: "ИСТЕК" },
  { value: "EXPIRING_SOON", label: "МЕСЯЦ" },
  { value: "ACTIVE", label: "МЕСЯЦЫ" },
];