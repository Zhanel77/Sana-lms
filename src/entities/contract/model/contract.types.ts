export type ContractStatus = "ACTIVE" | "EXPIRING_SOON" | "EXPIRED";

export interface ContractAmendment {
  id: string;
  number: string;
  date: string;
  amountKzt: number;
  fileName: string | null;
}

export type ContractHistoryAction =
  | "CREATED"
  | "UPDATED"
  | "AMENDMENT_ADDED"
  | "AMENDMENT_UPDATED"
  | "AMENDMENT_DELETED"
  | "FILE_UPLOADED"
  | "IGNORE_EXPIRING_SOON";

export interface ContractHistoryItem {
  id: string;
  date: string;
  user: string;
  action: ContractHistoryAction;
  changes: string;
}

export interface Contract {
  id: string;
  supplierId: string;
  supplierName: string;

  number: string;

  vatPercent: number;
  amountKzt: number;
  foreignAmount: number | null;
  currencyCode: string;

  extraBudgetKzt: number | null;
  spentBudgetKzt: number;

  signedAt: string;
  endDate: string;

  fileName: string | null;
  amendments: ContractAmendment[];
  history: ContractHistoryItem[];

  ignoredExpiringSoon?: boolean;

  status: ContractStatus;
}

export interface SupplierContractsGroup {
  supplierId: string;
  supplierName: string;
  contracts: Contract[];
}