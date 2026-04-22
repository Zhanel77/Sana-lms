# `widgets/suppliers`

Page-level composition widget for suppliers management.

## Structure

### `ui/`

- `suppliers-page-widget.tsx` - Main page composition widget that:
  - Displays list of suppliers in table
  - Handles search and filtering
  - Uses React Query for data management
  - Integrates create/edit/delete modals
  - Manages bulk selection and operations
  - Enforces role-based access control

## Usage

The widget should be used directly in route files:

```tsx
// app/(private)/suppliers/page.tsx
import { SupplierListWidget } from '@/widgets/suppliers/ui/suppliers-page-widget';

export default function SuppliersPage() {
  return <SupplierListWidget />;
}
```

## Features

- React Query integration for data management
- Bulk selection and delete
- Search and filtering by name, type, status
- Role-based access control (SA, ADM only)
- Create/edit/delete suppliers
