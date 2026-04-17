import type {
  Supplier,
  CreateSupplierInput,
  UpdateSupplierInput,
  SupplierFilters,
} from "@/entities/supplier/model/supplier";

// ============================================================================
// MOCK DATA CONFIGURATION
// 
// During development, suppliers data is stored in localStorage for persistence
// across page refreshes while maintaining all CRUD operations.
//
// TODO: When Encore backend is ready:
// 1. Delete the entire MOCK section below
// 2. Replace with real Encore client calls in getEncoreClient()
// 3. Map backend DTOs using mapSupplierDto() from entities/supplier/lib
// 4. Follow the pattern from src/infrastructure/api/organizations/organizations.api.ts
// ============================================================================

const STORAGE_KEY = "sana-lms-suppliers-mock"; // localStorage key for MOCK data persistence

const DEFAULT_MOCK_SUPPLIERS: Supplier[] = [
  {
    id: '550e8400-e29b-41d4-a716-446655440000',
    client_id: '660f8400-e29b-41d4-a716-446655441111',
    type: 'LEGAL',
    name: 'АО "Save city for your money"',
    bin_or_iin: '231244631432',
    local_content_pct: 0.0,
    budget_used: 6123500,
    budget_total: 16000000,
    is_active: true,
  },
  {
    id: '550e8400-e29b-41d4-a716-446655440001',
    client_id: '660f8400-e29b-41d4-a716-446655441111',
    type: 'INDIVIDUAL',
    name: 'ИП "Финские лестницы"',
    bin_or_iin: '124633241254',
    local_content_pct: 10.5,
    budget_used: 2500000,
    budget_total: 5000000,
    is_active: false,
  }
];

function loadMockSuppliers(): Supplier[] {
  if (typeof window === "undefined") return DEFAULT_MOCK_SUPPLIERS;
  
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : DEFAULT_MOCK_SUPPLIERS;
  } catch {
    console.warn("Failed to load MOCK suppliers from localStorage, using defaults");
    return DEFAULT_MOCK_SUPPLIERS;
  }
}

function saveMockSuppliers(suppliers: Supplier[]): void {
  if (typeof window === "undefined") return;
  
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(suppliers));
  } catch {
    console.warn("Failed to save MOCK suppliers to localStorage");
  }
}

// Initialize with localStorage data on first load
let MOCK_SUPPLIERS: Supplier[] = loadMockSuppliers();

export const supplierApi = {
  getList: async (filters?: SupplierFilters): Promise<Supplier[]> => {
    // Simulate network delay
    await new Promise((resolve) => setTimeout(resolve, 600));
    
    // Reload from localStorage to ensure latest data
    MOCK_SUPPLIERS = loadMockSuppliers();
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
      budget_used: data.budget_used ?? 0,
      budget_total: data.budget_total ?? 0,
    };

    MOCK_SUPPLIERS = [newSupplier, ...MOCK_SUPPLIERS];
    saveMockSuppliers(MOCK_SUPPLIERS); // Persist to localStorage
    return newSupplier;
  },

  update: async (id: string, data: UpdateSupplierInput): Promise<void> => {
    await new Promise((resolve) => setTimeout(resolve, 400));
    
    MOCK_SUPPLIERS = MOCK_SUPPLIERS.map(s => 
      s.id === id ? { ...s, ...data } : s
    );
    saveMockSuppliers(MOCK_SUPPLIERS);
  },

  delete: async (id: string): Promise<void> => {
    await new Promise((resolve) => setTimeout(resolve, 400));
    
    MOCK_SUPPLIERS = MOCK_SUPPLIERS.filter(s => s.id !== id);
    saveMockSuppliers(MOCK_SUPPLIERS); // Persist to localStorage
  }
};

export async function listSuppliers(filters?: SupplierFilters): Promise<Supplier[]> {
  return supplierApi.getList(filters);
}

export async function createSupplier(data: CreateSupplierInput): Promise<Supplier> {
  return supplierApi.create(data);
}

export async function updateSupplier(id: string, data: UpdateSupplierInput): Promise<void> {
  return supplierApi.update(id, data);
}

export async function deleteSupplier(id: string): Promise<void> {
  return supplierApi.delete(id);
}