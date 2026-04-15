import { z } from 'zod';

export const supplierTypes = ["LEGAL", "INDIVIDUAL"] as const;
export type SupplierType = (typeof supplierTypes)[number];

export const supplierTypeLabels: Record<SupplierType, string> = {
  LEGAL: "Юридическое лицо",
  INDIVIDUAL: "Физическое лицо",
};

// validation schema
export const supplierSchema = z.object({
  id: z.string().uuid(),
  client_id: z.string().uuid(),
  type: z.enum(supplierTypes),
  name: z.string().min(1, "Название обязательно").max(300),
  bin_or_iin: z.string().length(12, "Должно быть ровно 12 цифр").regex(/^\d+$/, "Только цифры").nullable(),
  local_content_pct: z.number().min(0).max(100).nullable(),
  is_active: z.boolean(),
  createdAt: z.string().optional(),
  updatedAt: z.string().optional(),
});

export type Supplier = z.infer<typeof supplierSchema>;

export type CreateSupplierInput = Pick<Supplier, 'type' | 'name' | 'bin_or_iin' | 'local_content_pct'>;
export type UpdateSupplierInput = Partial<CreateSupplierInput> & { is_active?: boolean };

export interface SupplierFilters {
  name?: string;
  type?: SupplierType;
  is_active?: boolean;
}