import type { Contract } from "@/entities/contract/model/contract.types";
import { getContractStatus } from "@/entities/contract/lib/get-contract-status";
import type { ContractStatusFilter } from "./contract-filters.types";

export function filterContractsByStatus(
  contracts: Contract[],
  status: ContractStatusFilter,
): Contract[] {
  if (status === "ALL") {
    return contracts;
  }

  return contracts.filter((contract) => {
    return getContractStatus(contract.endDate) === status;
  });
}