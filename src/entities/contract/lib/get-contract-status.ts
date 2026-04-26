import type { ContractStatus } from "../model/contract.types";

export function getContractStatus(endDate?: string | null): ContractStatus {
  if (!endDate) return "ACTIVE";

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const end = new Date(endDate);
  end.setHours(0, 0, 0, 0);

  const diffDays = Math.ceil(
    (end.getTime() - today.getTime()) / (1000 * 60 * 60 * 24),
  );

  if (diffDays < 0) return "EXPIRED";
  if (diffDays <= 30) return "EXPIRING_SOON";

  return "ACTIVE";
}