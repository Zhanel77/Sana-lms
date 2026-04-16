import { Supplier, CreateSupplierInput, UpdateSupplierInput, SupplierFilters } from '../../../entities/supplier/model/supplier';

let MOCK_SUPPLIERS: Supplier[] = [
  {
    id: '550e8400-e29b-41d4-a716-446655440000',
    client_id: '660f8400-e29b-41d4-a716-446655441111',
    type: 'LEGAL',
    name: 'АО "Save city for your money"',
    bin_or_iin: '231244631432',
    local_content_pct: 0.0,
    is_active: true,
  },
  {
    id: '550e8400-e29b-41d4-a716-446655440001',
    client_id: '660f8400-e29b-41d4-a716-446655441111',
    type: 'INDIVIDUAL',
    name: 'ИП "Финские лестницы"',
    bin_or_iin: '124633241254',
    local_content_pct: 10.5,
    is_active: false,
  }
];

export const supplierApi = {
  getList: async (filters?: SupplierFilters): Promise<Supplier[]> => {
    await new Promise((resolve) => setTimeout(resolve, 600));
    let filteredData = [...MOCK_SUPPLIERS];
    
    if (filters?.name) {
      filteredData = filteredData.filter(s => s.name.toLowerCase().includes(filters.name!.toLowerCase()));
    }
    if (filters?.type) {
      filteredData = filteredData.filter(s => s.type === filters.type);
    }
    if (typeof filters?.is_active === 'boolean') {
      filteredData = filteredData.filter(s => s.is_active === filters.is_active);
    }
    return filteredData;
  },

  create: async (data: CreateSupplierInput): Promise<Supplier> => {
    await new Promise((resolve) => setTimeout(resolve, 400));
    
    const newSupplier: Supplier = {
      ...data,
      id: crypto.randomUUID(),
      client_id: '660f8400-e29b-41d4-a716-446655441111',
      is_active: data.is_active ?? true,
      bin_or_iin: data.bin_or_iin ?? null,
      local_content_pct: data.local_content_pct ?? 0,
    };

    MOCK_SUPPLIERS = [newSupplier, ...MOCK_SUPPLIERS];
    return newSupplier;
  },

  update: async (id: string, data: UpdateSupplierInput): Promise<void> => {
    await new Promise((resolve) => setTimeout(resolve, 400));
    
    MOCK_SUPPLIERS = MOCK_SUPPLIERS.map(s => 
      s.id === id ? { ...s, ...data } : s
    );
  },

  delete: async (id: string): Promise<void> => {
    await new Promise((resolve) => setTimeout(resolve, 400));
    
    MOCK_SUPPLIERS = MOCK_SUPPLIERS.filter(s => s.id !== id);
  }
};