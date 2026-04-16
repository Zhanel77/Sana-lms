export type ContractStatus = "active" | "expiring_soon" | "expired";

export interface Contract {
  id: string;
  supplierId: string;
  supplierName: string;
  number: string;
  vatPercent: number;
  amountKzt: number;
  extraBudgetKzt: number | null;
  spentBudgetKzt: number;
  signedAt: string;
  endDate: string;
  currencyCode: string;
  status: ContractStatus;
}

export interface SupplierContractsGroup {
  supplierId: string;
  supplierName: string;
  contracts: Contract[];
}