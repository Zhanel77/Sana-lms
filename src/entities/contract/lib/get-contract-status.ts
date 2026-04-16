import type { ContractStatus } from "@/entities/contract/model/contract-status.types";

export function getContractStatus(endDate: string): ContractStatus {
  if (!endDate) {
    return "active";
  }

  const today = new Date();
  const end = new Date(endDate);

  if (Number.isNaN(end.getTime())) {
    return "active";
  }

  today.setHours(0, 0, 0, 0);
  end.setHours(0, 0, 0, 0);

  const diffMs = end.getTime() - today.getTime();
  const diffDays = diffMs / (1000 * 60 * 60 * 24);

  if (diffDays < 0) {
    return "expired";
  }

  if (diffDays <= 30) {
    return "expiring_soon";
  }

  return "active";
}