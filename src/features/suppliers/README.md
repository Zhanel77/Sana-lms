# `features/suppliers`

User interaction flows and React Query hooks for suppliers management.

## Structure

### `model/`

- `suppliers-query-keys.ts` - React Query key factory for cache management
- `use-suppliers.ts` - Custom hooks for suppliers data operations:
  - `useSuppliers(filters?)` - Query hook for listing suppliers
  - `useCreateSupplier()` - Mutation hook for creating suppliers
  - `useUpdateSupplier()` - Mutation hook for updating suppliers
  - `useDeleteSupplier()` - Mutation hook for deleting single supplier
  - `useDeleteSuppliers()` - Mutation hook for bulk delete

### `ui/`

- `supplier-form-modal.tsx` - Create/edit supplier form modal
- `delete-supplier-modal.tsx` - Bulk delete confirmation modal

## Usage

Widgets and pages should use hooks from `model/use-suppliers.ts`:

```tsx
const suppliersQuery = useSuppliers(filters);
const createMutation = useCreateSupplier();

// Use in component...
const suppliers = suppliersQuery.data ?? [];
```
