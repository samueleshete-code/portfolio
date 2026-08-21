# Implementation Guide - Building Pages & Features

Complete guide for implementing new pages and features in the Logistics Module frontend.

---

## 🎯 Overview

This guide shows you:
- How pages are structured
- How to build similar pages for other modules
- Common patterns to follow
- Step-by-step examples

---

## 📋 Example Pages Provided

### 1. Dashboard (`app/(dashboard)/page.tsx`)
- Simple KPI cards
- No data fetching complexity
- Great starting point

### 2. Orders List (`app/(dashboard)/orders/page.tsx`)
- Full table with sorting
- Filtering and search
- Pagination
- CRUD operations
- Confirmation modals

### 3. Create Order (`app/(dashboard)/orders/new/page.tsx`)
- Complex form with validation
- Dynamic item arrays
- Real-time calculations
- Error handling

---

## 🏗️ Building a New Page - Step by Step

### Step 1: Plan Your Page

Ask yourself:
- Is this a list/table page?
- Is this a create/edit form?
- Is this a detail view?
- What data do I need?
- What actions are needed?

### Step 2: Create Custom Hook (if needed)

Copy pattern from `hooks/use-orders.ts`:

```typescript
// hooks/use-[resource].ts
import { useState, useCallback } from 'react';
import { apiClient } from '@/lib/api-client';
import { API_ENDPOINTS } from '@/lib/constants';

export function use[Resource]() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetch = useCallback(async () => {
    setLoading(true);
    try {
      const response = await apiClient.get(API_ENDPOINTS.[RESOURCE]);
      setData(response.data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  return { data, loading, error, fetch };
}
```

### Step 3: Create Directory & File

```bash
# For list page
mkdir -p app/(dashboard)/[resource]
touch app/(dashboard)/[resource]/page.tsx

# For create page
mkdir -p app/(dashboard)/[resource]/new
touch app/(dashboard)/[resource]/new/page.tsx

# For detail page
mkdir -p app/(dashboard)/[resource]/[id]
touch app/(dashboard)/[resource]/[id]/page.tsx
```

### Step 4: Scaffold the Page

**List Page Template:**
```typescript
'use client';

import { useEffect } from 'react';
import { Header, Breadcrumb } from '@/components/layout/header';
import { use[Resource] } from '@/hooks/use-[resource]';
import { BaseTable, TablePagination } from '@/components/tables/base-table';
import { TableFilters } from '@/components/tables/table-filters';
import { Button } from '@/components/ui/button';

export default function [Resource]ListPage() {
  const { data, loading, error, fetch } = use[Resource]();
  
  useEffect(() => {
    fetch();
  }, []);

  return (
    <div className="space-y-6">
      <Breadcrumb items={[
        { label: 'Logistics' },
        { label: '[Resource]' }
      ]} />
      
      <Header 
        title="[Resource]"
        actions={<Button>Create</Button>}
      />

      <div className="px-6 space-y-4">
        <TableFilters /* ... */ />
        <BaseTable data={data} loading={loading} error={error} />
        <TablePagination /* ... */ />
      </div>
    </div>
  );
}
```

---

## 📊 Page Structure Patterns

### Pattern 1: Simple List

```
├── page.tsx          # Main list with table
├── [id]/
│   └── page.tsx      # Detail view
└── new/
    └── page.tsx      # Create form
```

### Pattern 2: With Sub-Categories

```
├── page.tsx              # Main dashboard
├── orders/
│   ├── page.tsx          # Orders list
│   ├── [id]/page.tsx
│   └── new/page.tsx
├── proforma/
│   ├── page.tsx
│   ├── [id]/page.tsx
│   └── new/page.tsx
└── customs/
    ├── page.tsx
    ├── [id]/page.tsx
    └── new/page.tsx
```

### Pattern 3: Non-Commercial Workflow

```
├── non-commercial/
│   ├── page.tsx              # Dashboard
│   ├── orders/page.tsx
│   ├── agreements/page.tsx
│   ├── inspection/page.tsx
│   ├── acceptance/page.tsx
│   └── donors/page.tsx
```

---

## 🔧 Common Components & How to Use

### Table with Data

```typescript
import { BaseTable } from '@/components/tables/base-table';
import { TableColumn } from '@/types/common';

const columns: TableColumn<Order>[] = [
  {
    key: 'orderNumber',
    label: 'Order #',
    sortable: true,
    width: '120px',
  },
  {
    key: 'totalAmount',
    label: 'Amount',
    render: (value, row) => `$${value}`
  },
];

<BaseTable<Order>
  columns={columns}
  data={orders}
  loading={loading}
  error={error}
  rowActions={(row) => (
    <>
      <Button onClick={() => view(row.id)}>View</Button>
      <Button onClick={() => edit(row.id)}>Edit</Button>
    </>
  )}
/>
```

### Filtering

```typescript
import { TableFilters } from '@/components/tables/table-filters';

<TableFilters
  fields={[
    { key: 'status', label: 'Status', type: 'select', options: [...] },
    { key: 'date', label: 'Date', type: 'date' },
  ]}
  onFilter={updateFilter}
  onSearchChange={updateSearch}
  onClearFilters={clearFilters}
  hasActiveFilters={hasActiveFilters}
/>
```

### Forms with Validation

```typescript
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { createOrderSchema } from '@/lib/validators';
import { Input, Select, Button } from '@/components/ui';

const { register, handleSubmit, formState: { errors } } = useForm({
  resolver: zodResolver(createOrderSchema),
});

<form onSubmit={handleSubmit(onSubmit)}>
  <Input
    label="Supplier"
    {...register('supplierId')}
    error={errors.supplierId?.message}
  />
  <Button type="submit">Save</Button>
</form>
```

### Modals

```typescript
import { BaseModal, ConfirmModal } from '@/components/modals/base-modal';

// Simple modal
<BaseModal
  isOpen={isOpen}
  onClose={onClose}
  title="Add Item"
  footer={
    <>
      <Button onClick={onClose}>Cancel</Button>
      <Button onClick={onSave}>Save</Button>
    </>
  }
>
  {/* Modal content */}
</BaseModal>

// Confirmation modal
<ConfirmModal
  isOpen={isOpen}
  onClose={onClose}
  onConfirm={onConfirm}
  title="Delete Item?"
  message="This cannot be undone"
  isDangerous
/>
```

### Form Sections

```typescript
import { FormSection, FormGrid } from '@/components/forms/form-section';

<FormSection 
  title="Order Details"
  description="Enter the order information"
>
  <FormGrid columns={2}>
    <Input label="Name" />
    <Input label="Email" />
  </FormGrid>
</FormSection>
```

---

## 🎨 Styling Examples

### Cards
```html
<div className="card p-6">
  <div className="card-header">
    <h3 className="card-title">Title</h3>
  </div>
  <div className="card-body">Content</div>
</div>
```

### Alerts
```html
<div className="alert alert-success">Success message</div>
<div className="alert alert-error">Error message</div>
<div className="alert alert-warning">Warning message</div>
```

### Badges
```html
<Badge status="APPROVED" />
<Badge status="PENDING" label="Pending Review" />
```

### Buttons
```html
<Button>Primary</Button>
<Button variant="secondary">Secondary</Button>
<Button variant="danger">Delete</Button>
<Button variant="outline">Outline</Button>
<Button size="sm">Small</Button>
<Button size="lg">Large</Button>
<Button isLoading>Loading...</Button>
```

---

## 📝 Full Example: Building Customs Page

### 1. Create Hook

```typescript
// hooks/use-customs.ts
// (Already created in the repo)
```

### 2. Create Directory

```bash
mkdir -p app/(dashboard)/customs/new
mkdir app/(dashboard)/customs/[id]
touch app/(dashboard)/customs/page.tsx
touch app/(dashboard)/customs/new/page.tsx
touch app/(dashboard)/customs/[id]/page.tsx
```

### 3. Build List Page

```typescript
// app/(dashboard)/customs/page.tsx
'use client';

import { useEffect } from 'react';
import { Header, Breadcrumb } from '@/components/layout/header';
import { useCustoms } from '@/hooks/use-customs';
import { usePagination } from '@/hooks/use-pagination';
import { BaseTable, TablePagination } from '@/components/tables/base-table';
import { TableFilters } from '@/components/tables/table-filters';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

export default function CustomsListPage() {
  const { customs, loading, error, total, fetchCustoms } = useCustoms();
  const { page, limit, goToPage, changeLimit } = usePagination();

  useEffect(() => {
    fetchCustoms();
  }, [page, limit]);

  const columns = [
    { key: 'declarationNumber', label: 'Declaration #' },
    { key: 'orderId', label: 'Order' },
    { 
      key: 'status', 
      label: 'Status',
      render: (value) => <Badge status={value} />
    },
    { 
      key: 'declarationDate', 
      label: 'Date',
      render: (value) => new Date(value).toLocaleDateString()
    },
  ];

  return (
    <div className="space-y-6">
      <Breadcrumb items={[
        { label: 'Logistics' },
        { label: 'Customs' }
      ]} />
      
      <Header 
        title="Customs Declarations"
        actions={<Button href="/dashboard/customs/new">Create</Button>}
      />

      <div className="px-6 space-y-4">
        <TableFilters
          fields={[
            { key: 'status', label: 'Status', type: 'select', options: [...] }
          ]}
          onFilter={() => {}}
          onSearchChange={() => {}}
          onClearFilters={() => {}}
        />
        <BaseTable columns={columns} data={customs} />
        <TablePagination page={page} totalPages={10} limit={limit} total={total} />
      </div>
    </div>
  );
}
```

### 4. Build Create Page

Follow the Orders create page pattern.

---

## 🚀 Workflow for Building All Pages

### Week 1: Core Pages
```
Monday:   Orders (list, detail, create)
Tuesday:  Proforma Invoices
Wednesday: Customs Declarations
Thursday: Permits
Friday:   Insurance
```

### Week 2: Additional Pages
```
Monday:   Shipments
Tuesday:  Payments
Wednesday: Documents
Thursday: Bank Documents (LC, CAD, etc.)
Friday:   Suppliers
```

### Week 3: Advanced Features
```
Monday:   Reporting
Tuesday:  Audit Logs
Wednesday: Settings
Thursday: Roles & Permissions
Friday:   Non-Commercial Workflow
```

---

## ✅ Checklist for Each Page

- [ ] Create hook for data fetching
- [ ] Add validation schema (if form)
- [ ] Create directory structure
- [ ] Build list/table page
- [ ] Build detail page
- [ ] Build create form
- [ ] Add error handling
- [ ] Add loading states
- [ ] Add empty states
- [ ] Test with real data
- [ ] Add breadcrumb navigation
- [ ] Add page title and description
- [ ] Verify responsive design
- [ ] Test all CRUD operations
- [ ] Test form validation
- [ ] Test error scenarios

---

## 🐛 Common Issues & Solutions

### Issue: Hook not updating after create
**Solution**: Call refetch after successful create
```typescript
const result = await createOrder(data);
if (result) {
  await fetchOrders(); // Refetch list
}
```

### Issue: Form not submitting
**Solution**: Check that all required fields are filled
```typescript
// Use isValid from formState
disabled={!isValid || isSubmitting}
```

### Issue: Table not sorting
**Solution**: Make sure column has `sortable: true`
```typescript
columns: [
  { key: 'name', label: 'Name', sortable: true },
  { key: 'date', label: 'Date', sortable: false }, // Won't sort
]
```

### Issue: Filters not working
**Solution**: Pass filters to API call
```typescript
const params = {
  page,
  limit,
  ...filters,  // Include filters in params
};
```

### Issue: Pagination numbers wrong
**Solution**: Call `setTotalRecords()` after fetch
```typescript
const response = await apiClient.get(endpoint);
setTotalRecords(response.total);
```

---

## 📚 Reference Files

- **Hook template**: `hooks/use-orders.ts`
- **List page example**: `app/(dashboard)/orders/page.tsx`
- **Create page example**: `app/(dashboard)/orders/new/page.tsx`
- **Table component**: `components/tables/base-table.tsx`
- **Filters component**: `components/tables/table-filters.tsx`
- **Modal component**: `components/modals/base-modal.tsx`
- **Form components**: `components/forms/form-section.tsx`
- **Validation schemas**: `lib/validators.ts`

---

## 🎯 Next Steps

1. Review the example pages
2. Copy patterns to new pages
3. Update hooks/types/validations as needed
4. Test thoroughly
5. Move to next module

Happy building! 🚀
