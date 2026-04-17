export interface EditContractAmendmentPayload {
  id: string;
  number: string;
  date: string;
  amountKzt: number;
  fileName: string | null;
}

export interface EditContractPayload {
  id: string;
  supplierId: string;
  supplierName: string;
  contractNumber: string;
  signedAt: string;
  endDate: string;
  vatPercent: number;
  amountKzt: number;
  foreignAmount: number | null;
  foreignCurrency: string;
  fileName: string | null;
  amendments: EditContractAmendmentPayload[];
}