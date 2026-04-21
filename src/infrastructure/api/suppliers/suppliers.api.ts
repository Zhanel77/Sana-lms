import { getEncoreClient } from "@/infrastructure/api/encore/client";
import { mapSupplierDto } from "@/entities/supplier/lib/supplier.mapper";
import { notifications } from "@mantine/notifications";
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
    // "is_active":: data.is_active,
  });
}

export async function deleteSupplier(id: string): Promise<void> {
  await getEncoreClient().suppliers.DeleteSupplier(id);
}

export async function importSuppliers(file: File): Promise<{ imported: number; failed: number }> {
  const formData = new FormData();
  formData.append('file', file);

  // базовый клиент, тк типизированный клиент Encore 
  // часто требует JSON, а для файлов нужен multipart/form-data.
  const response = await fetch('/api/suppliers/import', { // заменишь на правильный путь, когда Даниял даст эндпоинт
    method: 'POST',
    body: formData,
  });

  if (!response.ok) {
    throw new Error('Ошибка при импорте файла');
  }

  return response.json();
}