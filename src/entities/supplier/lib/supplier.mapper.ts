import type { Supplier } from "@/entities/supplier/model/supplier";

/**
 * Maps backend DTO to frontend Supplier model.
 * 
 * Currently a pass-through for MOCK data.
 * When real Encore backend is integrated, this will handle
 * DTO-to-model conversion from backend API.
 * 
 * Example pattern from organizations:
 * @see src/entities/organization/lib/organization.mapper.ts
 */
export function mapSupplierDto(dto: Supplier): Supplier {
  return dto;
}
