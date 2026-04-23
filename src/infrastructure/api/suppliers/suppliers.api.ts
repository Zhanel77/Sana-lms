import { getEncoreClient } from "@/infrastructure/api/encore/client";
import { mapSupplierDto } from "@/entities/supplier/lib/supplier.mapper";
import type { 
  Supplier, 
  CreateSupplierInput, 
  UpdateSupplierInput, 
  SupplierFilters 
} from "@/entities/supplier/model/supplier";
import type { suppliers } from "../encore/generated/client";

export const supplierApi = {
  getList: async (filters?: SupplierFilters): Promise<Supplier[]> => {
    const response = await getEncoreClient().suppliers.ListSuppliersWithBudget({
      Search: filters?.name || "",
      Type: filters?.type || "",
      IsActive: filters?.is_active !== undefined ? String(filters.is_active) : "",
    });

    return response.suppliers.map(mapSupplierDto);
  },



  create: async (data: CreateSupplierInput): Promise<Supplier> => {
    const response = await getEncoreClient().suppliers.CreateSupplier({
      name: data.name,
      type: data.type,
      bin_or_iin: data.bin_or_iin || "",
      local_content_pct: data.local_content_pct || 0,
    });
    
    return mapSupplierDto(response.supplier);
  },

  update: async (id: string, data: UpdateSupplierInput): Promise<void> => {
    await getEncoreClient().suppliers.UpdateSupplier(id, {
      name: data.name ?? "", 
      type: data.type ?? "LEGAL",
      bin_or_iin: data.bin_or_iin || "",
      local_content_pct: data.local_content_pct || 0,
      is_active: data.is_active ?? true,
    });
  },

  delete: async (id: string): Promise<void> => {
    await getEncoreClient().suppliers.DeleteSupplier(id);
  },

  uploadPreview: async (
    fileName: string, 
    base64: string
  ): Promise<suppliers.UploadSuppliersResponse> => {
    return await getEncoreClient().suppliers.UploadSuppliers({
      file_name: fileName,
      file_data: base64,
    });
  },

  importSuppliers: async (
    fileName: string, 
    base64: string, 
    selectedRows: number[]
  ): Promise<suppliers.ImportSuppliersResponse> => {
    return await getEncoreClient().suppliers.ImportSuppliers({
      file_name: fileName,
      file_data: base64,
      selected_rows: selectedRows,
    });
  },
};