export type ContractStatus = "active" | "expiring_soon" | "expired";

export interface ContractAmendment {
  id: string;
  number: string;
  date: string;
  amountKzt: number;
  fileName: string | null;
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

  status: ContractStatus;
}

export interface SupplierContractsGroup {
  supplierId: string;
  supplierName: string;
  contracts: Contract[];
}