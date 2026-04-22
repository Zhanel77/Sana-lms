import { z } from 'zod';

export const supplierTypes = ["LEGAL", "INDIVIDUAL"] as const;
export type SupplierType = (typeof supplierTypes)[number];

export const supplierTypeLabels: Record<SupplierType, string> = {
  LEGAL: "Юр. лицо",
  INDIVIDUAL: "Физ. лицо",
};

export const supplierSchema = z.object({
  id: z.string().uuid(),
  client_id: z.string().uuid().optional(), 
  type: z.enum(supplierTypes),
  name: z.string().min(1, "Название обязательно").max(300),
  bin_or_iin: z
    .union([
      z.literal(""),
      z.string().length(12, "Должно быть ровно 12 цифр").regex(/^\d+$/, "Только цифры")
    ])
    .nullable(),
  local_content_pct: z.number().min(0).max(100).nullable(),
  
  budget_total: z.number().min(0).optional().nullable(),
  budget_used: z.number().min(0).optional().nullable(),
  budget_remaining: z.number().min(0).optional().nullable(),
  
  is_active: z.boolean(),
  createdAt: z.string().optional(),
  updatedAt: z.string().optional(),
});

export type Supplier = z.infer<typeof supplierSchema>;

export type CreateSupplierInput = Omit<Supplier, 'id' | 'client_id' | 'createdAt' | 'updatedAt' | 'budget_total' | 'budget_used'>;

export type UpdateSupplierInput = Partial<CreateSupplierInput> & { is_active?: boolean };

export interface SupplierFilters {
  name?: string;
  type?: SupplierType;
  is_active?: boolean;
}
