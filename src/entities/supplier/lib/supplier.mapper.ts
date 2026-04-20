import type { suppliers } from "@/infrastructure/api/encore/generated/client";
import type { Supplier } from "@/entities/supplier/model/supplier";

/**
 * Маппит DTO из Encore бэкенда в модель Supplier для фронтенда.
 * Используем явную типизацию 'suppliers.Supplier', чтобы видеть структуру бэкенда.
 */
export function mapSupplierDto(dto: suppliers.Supplier): Supplier {
  return {
    id: dto.id,
    name: dto.name,
    type: (dto.type as any),
    
    client_id: dto.client_id,
    bin_or_iin: dto.bin_or_iin || null,
    local_content_pct: dto.local_content_pct ?? 0,
    
    // в бэке полей таких пока нет, поэтому заглушки 0, чтобы фронтенд не падал.
    budget_used: (dto as any).budget_used ?? 0,
    budget_total: (dto as any).budget_total ?? 0,
    
    is_active: dto.is_active,

    createdAt: (dto as any).created_at,
    updatedAt: (dto as any).updated_at,
  };
}