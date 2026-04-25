import type { suppliers } from "@/infrastructure/api/encore/generated/client";
import type { Supplier, SupplierType } from "@/entities/supplier/model/supplier";

export function mapSupplierDto(dto: any): Supplier {
  console.log("Raw DTO from server:", dto);

  const total = dto.budget_total ?? dto.BudgetTotal ?? 0;
  const remaining = dto.budget_remaining ?? dto.BudgetRemaining ?? 0;
  
  const used = dto.budget_used ?? dto.BudgetUsed ?? (total - remaining);

  return {
    id: dto.id,
    name: dto.name,
    type: dto.type as SupplierType,
    bin_or_iin: dto.bin_or_iin || dto.BinOrIin,
    local_content_pct: dto.local_content_pct ?? dto.LocalContentPct ?? 0,
    is_active: dto.is_active ?? dto.IsActive ?? true,
    budget_total: dto.budget_total ?? 0,
    budget_used: dto.budget_used ?? 0,
    budget_remaining: dto.budget_remaining ?? 0,
  };
}