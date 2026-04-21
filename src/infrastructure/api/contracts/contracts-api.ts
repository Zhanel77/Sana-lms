<<<<<<< HEAD
import type { Contract } from "@/entities/contract/model/contract.types";
import type { CreateContractPayload } from "@/features/contracts/create-contract/model/create-contract.types";
import { contractsMock } from "@/infrastructure/mocks/contracts.mock";
=======
import type {
  Contract,
  ContractAmendment,
  ContractHistoryItem,
} from "@/entities/contract/model/contract.types";
import type { CreateContractPayload } from "@/features/contracts/create-contract/model/create-contract.types";
import { contractsMock } from "@/infrastructure/mocks/contracts.mock";
import { httpClient } from "@/shared/api/http-client";

interface CreateAmendmentPayload {
  number: string;
  date: string;
  amountKzt: number;
  file?: File | null;
}
>>>>>>> feat/contracts-suppliers-actions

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
<<<<<<< HEAD
    extraBudgetKzt: payload.amendmentAmount ?? null,
    spentBudgetKzt: 0,
    signedAt: payload.signedDate,
    currencyCode: payload.currency || "KZT",
    status: "active",
=======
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
>>>>>>> feat/contracts-suppliers-actions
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

<<<<<<< HEAD
=======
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
  try {
    const response = await httpClient.get<unknown>(
      `/contracts-suppliers/${contractId}/history`,
    );

    return extractContractHistory(response);
  } catch {
    await new Promise((resolve) => setTimeout(resolve, 200));

    for (const group of contractsMock) {
      const contract = group.contracts.find((item) => item.id === contractId);

      if (contract) {
        return contract.history ?? [];
      }
    }

    return [];
  }
}

function extractContractHistory(payload: unknown): ContractHistoryItem[] {
  if (Array.isArray(payload)) {
    return payload.map(normalizeContractHistoryItem).filter(Boolean);
  }

  if (typeof payload === "object" && payload !== null) {
    const history = "history" in payload ? payload.history : undefined;
    const items = "items" in payload ? payload.items : undefined;

    if (Array.isArray(history)) {
      return history.map(normalizeContractHistoryItem).filter(Boolean);
    }

    if (Array.isArray(items)) {
      return items.map(normalizeContractHistoryItem).filter(Boolean);
    }
  }

  return [];
}

function normalizeContractHistoryItem(
  item: unknown,
): ContractHistoryItem | null {
  if (typeof item !== "object" || item === null) {
    return null;
  }

  const record = item as Record<string, unknown>;

  const id = getString(record.id) ?? crypto.randomUUID();
  const date =
    getString(record.date) ??
    getString(record.created_at) ??
    new Date().toISOString();
  const user =
    getString(record.user) ?? getString(record.user_name) ?? "Система";
  const action = getHistoryAction(record.action);
  const changes =
    getString(record.changes) ??
    getString(record.description) ??
    getString(record.message) ??
    "";

  return {
    id,
    date,
    user,
    action,
    changes,
  };
}

function getString(value: unknown): string | null {
  return typeof value === "string" && value.trim().length > 0 ? value : null;
}

function getHistoryAction(value: unknown): ContractHistoryItem["action"] {
  switch (value) {
    case "CREATED":
    case "UPDATED":
    case "AMENDMENT_ADDED":
    case "AMENDMENT_UPDATED":
    case "AMENDMENT_DELETED":
    case "FILE_UPLOADED":
    case "IGNORE_EXPIRING_SOON":
      return value;
    default:
      return "UPDATED";
  }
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

>>>>>>> feat/contracts-suppliers-actions
function getSupplierName(supplierId: string): string {
  if (supplierId === "supplier-1") {
    return "АО «Растория»";
  }

  if (supplierId === "supplier-2") {
    return "ИП «Курмагазы күй»";
  }

  return "ТОО «Sana Training Group»";
}