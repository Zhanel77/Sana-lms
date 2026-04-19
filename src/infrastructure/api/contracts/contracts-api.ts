import type {
  Contract,
  ContractAmendment,
  ContractHistoryItem,
} from "@/entities/contract/model/contract.types";
import type { CreateContractPayload } from "@/features/contracts/create-contract/model/create-contract.types";
import { contractsMock } from "@/infrastructure/mocks/contracts.mock";

interface CreateAmendmentPayload {
  number: string;
  date: string;
  amountKzt: number;
  file?: File | null;
}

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
    foreignAmount: payload.foreignAmount ?? null,
    currencyCode: payload.currency || "KZT",
    extraBudgetKzt: payload.amendmentAmount ?? null,
    spentBudgetKzt: 0,
    signedAt: payload.signedDate,
    endDate: payload.endDate,
    fileName: null,
    amendments: [],
    history: [
      {
        id: crypto.randomUUID(),
        date: new Date().toISOString(),
        user: "Администратор",
        action: "CREATED",
        changes: `Создан договор ${payload.contractNumber}`,
      },
    ],
    ignoredExpiringSoon: false,
    status: "ACTIVE",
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

export async function createContractAmendment(
  contractId: string,
  payload: CreateAmendmentPayload,
): Promise<ContractAmendment> {
  await new Promise((resolve) => setTimeout(resolve, 300));

  return {
    id: crypto.randomUUID(),
    number: payload.number,
    date: payload.date,
    amountKzt: payload.amountKzt,
    fileName: payload.file?.name ?? null,
  };
}

export async function getContractHistory(
  contractId: string,
): Promise<ContractHistoryItem[]> {
  await new Promise((resolve) => setTimeout(resolve, 200));

  for (const group of contractsMock) {
    const contract = group.contracts.find((item) => item.id === contractId);

    if (contract) {
      return contract.history ?? [];
    }
  }

  return [];
}

export async function uploadContractFile(
  contractId: string,
  file: File,
): Promise<{ fileName: string }> {
  await new Promise((resolve) => setTimeout(resolve, 300));

  return {
    fileName: file.name,
  };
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