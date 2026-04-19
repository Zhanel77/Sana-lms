import type { ContractStatusFilter } from "@/features/contracts/contract-filters/model/contract-filters.types";

export function getContractStatus(
  endDate: string,
): Exclude<ContractStatusFilter, "ALL"> {
  const today = new Date();
  const contractEndDate = new Date(endDate);

  const diffTime = contractEndDate.getTime() - today.getTime();
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

  if (diffDays < 0) {
    return "EXPIRED";
  }

  if (diffDays <= 30) {
    return "EXPIRING_SOON";
  }

  return "ACTIVE";
}