import type { Contract } from "@/entities/contract/model/contract.types";
import type { CreateContractPayload } from "@/features/contracts/create-contract/model/create-contract.types";
import { contractsMock } from "@/infrastructure/mocks/contracts.mock";

export async function createContract(
  payload: CreateContractPayload,
): Promise<Contract> {
  await new Promise((resolve) => setTimeout(resolve, 500));

  return {
    id: crypto.randomUUID(),
    supplierId: payload.supplierId,
    supplierName: getSupplierName(payload.supplierId),
    number: payload.contractNumber,
    vatPercent: payload.vatPercent,
    amountKzt: payload.amount,
    extraBudgetKzt: payload.amendmentAmount ?? null,
    spentBudgetKzt: 0,
    signedAt: payload.signedDate,
    currencyCode: payload.currency || "KZT",
    status: "active",
  };
}

export async function getContractById(id: string): Promise<Contract | null> {
  await new Promise((resolve) => setTimeout(resolve, 200));

  for (const group of contractsMock) {
    const contract = group.contracts.find((item) => item.id === id);

    if (contract) {
      return contract;
    }
  }

  return null;
}

function getSupplierName(supplierId: string): string {
  if (supplierId === "supplier-1") {
    return "АО «Растория»";
  }

  if (supplierId === "supplier-2") {
    return "ИП «Курмагазы күй»";
  }

  return "ТОО «Sana Training Group»";
}