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

  number: string;

  vat: boolean;

  signedDate: string;
  endDate: string | null;

  amountKzt: number;
  amountWithVatKzt: number;

  currency: string;
  balanceAtYearEnd: number;

  fileName: string | null;

  amendments: EditContractAmendmentPayload[];
}