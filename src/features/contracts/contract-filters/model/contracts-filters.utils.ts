import type { Contract } from "@/entities/contract/model/contract.types";

import type { ContractStatusFilter } from "./contract-filters.types";

export function filterContractsByStatus(
  contracts: Contract[],
  status: ContractStatusFilter,
): Contract[] {
  if (status === "ALL") {
    return contracts;
  }

  return contracts.filter((contract) => {
    return contract.status === status;
  });
}