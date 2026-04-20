import { getEncoreClient } from "@/infrastructure/api/encore/client";
import { mapSupplierDto } from "@/entities/supplier/lib/supplier.mapper";
import type {
  Supplier,
  CreateSupplierInput,
  UpdateSupplierInput,
  SupplierFilters,
} from "@/entities/supplier/model/supplier";

export async function listSuppliers(filters?: SupplierFilters): Promise<Supplier[]> {
  const response = await getEncoreClient().suppliers.ListSuppliers({
    Search: filters?.name ?? "",
    Type: filters?.type ?? "",
    IsActive: filters?.is_active !== undefined ? String(filters.is_active) : "",
  });

  return response.suppliers.map(mapSupplierDto);
}

export async function createSupplier(data: CreateSupplierInput): Promise<Supplier> {
  const response = await getEncoreClient().suppliers.CreateSupplier({
    name: data.name,
    type: data.type,
    bin_or_iin: data.bin_or_iin ?? "",
    local_content_pct: data.local_content_pct ?? 0,
    client_id: "00000000-0000-0000-0000-000000000000", // бэк берет из токена авторизации
  });
  
  return mapSupplierDto(response.supplier);
}

export async function updateSupplier(id: string, data: UpdateSupplierInput): Promise<void> {
  await getEncoreClient().suppliers.UpdateSupplier(id, {
    name: data.name ?? "",
    type: data.type ?? "LEGAL",
    bin_or_iin: data.bin_or_iin ?? "",
    local_content_pct: data.local_content_pct ?? 0,
  });
}

export async function deleteSupplier(id: string): Promise<void> {
  await getEncoreClient().suppliers.DeleteSupplier(id);
}