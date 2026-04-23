export interface CreateContractAmendmentFormValues {
  amendmentNumber: string;
  amendmentDate: string;
  amendmentAmount: string;
}

export interface CreateContractFormValues {
  supplierId: string;
  contractNumber: string;
  signedDate: string;
  endDate: string;
  vatPercent: string;
  amount: string;
  amountCurrency: string;
  currency: string;
  file: File | null;
  amendment?: CreateContractAmendmentFormValues | null;
}

export interface CreateContractPayload {
  supplierId: string;
  contractNumber: string;
  signedDate: string;
  endDate: string;
  vatFlag: boolean;
  vatPercent: number;
  amount: number;
  foreignAmount?: number | null; 
  amountCurrency?: number | null;
  currency?: string | null;
  file?: File | null;
  amendmentNumber?: string | null;
  amendmentDate?: string | null;
  amendmentAmount?: number | null;
}