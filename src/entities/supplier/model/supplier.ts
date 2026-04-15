export const supplierTypes = ["LEGAL", "INDIVIDUAL"] as const;

export type SupplierType = (typeof supplierTypes)[number];

export const supplierTypeLabels: Record<SupplierType, string> = {
  LEGAL: "Юридическое лицо",
  INDIVIDUAL: "Физическое лицо",
};

export type Supplier = {
  id: string;
  client_id: string;
  type: SupplierType;
  name: string;
  bin_or_iin: string | null;
  local_content_pct: number | null;
  is_active: boolean;

  createdAt?: string;
  updatedAt?: string;
};

export type CreateSupplierInput = {
  type: SupplierType;
  name: string;
  bin_or_iin?: string;
  local_content_pct?: number;
};

export type UpdateSupplierInput = Partial<CreateSupplierInput> & {
  is_active?: boolean;
};