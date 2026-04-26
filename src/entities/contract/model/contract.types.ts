export type ContractStatus = "ACTIVE" | "EXPIRING_SOON" | "EXPIRED";

export type ContractAmendment = {
  id: string;
  number: string;
  date: string;
  amountKzt: number;
  fileName: string | null;
};

export type ContractHistoryItem = {
  id: string;
  date: string;
  user: string;
  action: string;
  changes: string;
};

export type Contract = {
  id: string;
  supplierId: string;
  supplierName: string;

  number: string;

  vatPercent: number;

  signedDate: string;
  endDate: string | null;

  amountKzt: number;
  amountWithVatKzt: number;

  currency: string;
  balanceAtYearEnd: number;

  status: ContractStatus;

  fileUrl: string | null;
  fileName: string | null;
  ignoredExpiringSoon: boolean;

  amendments: ContractAmendment[];
  history: ContractHistoryItem[];
};

export type SupplierContractsGroup = {
  supplierId: string;
  supplierName: string;
  contracts: Contract[];
};