# `entities/supplier`

Domain model and types for suppliers (поставщики).

## Structure

- `model/supplier.ts` - Supplier type definitions, Zod schemas, and related types
  - `Supplier` - Main supplier entity type
  - `SupplierType` - Union type for supplier classification
  - `CreateSupplierInput` - Input type for creating suppliers
  - `UpdateSupplierInput` - Input type for updating suppliers
  - `SupplierFilters` - Filter options for supplier queries

## Current Implementation

Currently using MOCK data (in-memory storage) for development. 

When backend API integration is available:
- Create `lib/supplier.mapper.ts` to map backend DTOs to frontend models
- Update API wrapper in `src/infrastructure/api/suppliers/suppliers.api.ts`
