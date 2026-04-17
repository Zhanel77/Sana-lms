import { z } from 'zod';

export const supplierTypes = ["LEGAL", "INDIVIDUAL"] as const;
export type SupplierType = (typeof supplierTypes)[number];

export const supplierTypeLabels: Record<SupplierType, string> = {
  LEGAL: "Юр. лицо",
  INDIVIDUAL: "Физ. лицо",
};

export const supplierSchema = z.object({
  id: z.string().uuid(),
  client_id: z.string().uuid(),
  type: z.enum(supplierTypes),
  name: z.string().min(1, "Название обязательно").max(300),
  bin_or_iin: z
    .union([
      z.literal(""),
      z.string().length(12, "Должно быть ровно 12 цифр").regex(/^\d+$/, "Только цифры")
    ])
    .nullable(),
  local_content_pct: z.number().min(0).max(100).nullable(),
  budget_used: z.number().min(0).nullable(),
  budget_total: z.number().min(0).nullable(),
  is_active: z.boolean(),
  createdAt: z.string().optional(),
  updatedAt: z.string().optional(),
});

export type Supplier = z.infer<typeof supplierSchema>;
export type CreateSupplierInput = Pick<Supplier, 'type' | 'name' | 'bin_or_iin' | 'local_content_pct' | 'budget_used' | 'budget_total' | 'is_active'>;
export type UpdateSupplierInput = Partial<CreateSupplierInput> & { is_active?: boolean };

export interface SupplierFilters {
  name?: string;
  type?: SupplierType;
  is_active?: boolean;
}