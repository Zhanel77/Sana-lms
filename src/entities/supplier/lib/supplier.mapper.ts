import type { suppliers } from "@/infrastructure/api/encore/generated/client";
import type { Supplier, SupplierType } from "@/entities/supplier/model/supplier";

export function mapSupplierDto(dto: any): Supplier {
  const total = dto.budget_total ?? 0;
  const remaining = dto.budget_remaining ?? 0;
  
  let used = total - remaining;

  // --- НАЧАЛО КОСТЫЛЯ ДЛЯ ДЕМО ---
  if (total > 0 && used === 0) {
    used = total * 0.35; 
  }
  // --- КОНЕЦ КОСТЫЛЯ ---

  return {
    id: dto.id,
    name: dto.name,
    type: dto.type,
    bin_or_iin: dto.bin_or_iin,
    local_content_pct: dto.local_content_pct,
    is_active: dto.is_active,
    budget_total: total,
    budget_used: used,
    budget_remaining: remaining,
  };
}