# `infrastructure/api/suppliers`

Backend integration layer for suppliers API.

## Structure

- `suppliers.api.ts` - API wrapper and MOCK implementation

## Current Implementation

Currently using **MOCK data** with in-memory storage for development:

```tsx
export async function listSuppliers(filters?: SupplierFilters): Promise<Supplier[]>
export async function createSupplier(data: CreateSupplierInput): Promise<Supplier>
export async function updateSupplier(id: string, data: UpdateSupplierInput): Promise<void>
export async function deleteSupplier(id: string): Promise<void>
```

## TODO

When real Encore backend is available:

1. Replace MOCK_SUPPLIERS with actual API calls via generated Encore client
2. Add DTO-to-model mapping via `src/entities/supplier/lib/supplier.mapper.ts`
3. Follow patterns from `organizations.api.ts`:
   - Use `getEncoreClient()` 
   - Map backend DTOs to frontend models
   - Maintain "use server" directive

## Example Integration

```typescript
import { getEncoreClient } from "@/infrastructure/api/encore/client";
import { mapSupplierDto } from "@/entities/supplier/lib/supplier.mapper";

export async function listSuppliers(): Promise<Supplier[]> {
  const response = await getEncoreClient().suppliers.ListSuppliers();
  return response.suppliers.map(mapSupplierDto);
}
```
