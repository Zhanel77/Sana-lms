import type { Contract } from "@/entities/contract/model/contract.types";

import type { ContractStatusFilter } from "./contract-filters.types";
import { getContractStatus } from "@/entities/contract/lib/get-contract-status";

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