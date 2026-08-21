# Quick Reference Guide

Fast lookup for common tasks while developing the Logistics Module frontend.

---

## 🚀 Start Development

```bash
cd modules/logistics/web
npm install
npm run dev
```

Open http://localhost:3000

---

## 📄 Common File Paths

```
Page Component:          app/(dashboard)/[module]/page.tsx
Custom Hook:             hooks/use-[module].ts
UI Component:            components/ui/[component].tsx
Form Component:          components/forms/[form].tsx
Type Definition:         types/[domain].ts
Validation Schema:       lib/validators.ts
API Endpoint:            lib/constants.ts (API_ENDPOINTS)
Utility Function:        lib/utils.ts
```

---

## 🆕 Creating a New Page

```typescript
// 1. Create directory and file
// app/(dashboard)/orders/page.tsx

'use client';

import { useEffect } from 'react';
import { Header, Breadcrumb } from '@/components/layout/header';
import { useOrders } from '@/hooks/use-orders';
import { LoadingSpinner } from '@/components/ui/loading-spinner';

export default function OrdersPage() {
  const { orders, loading, error, fetchOrders } = useOrders();

  useEffect(() => {
    fetchOrders();
  }, []);

  return (
    <div className="space-y-6">
      <Breadcrumb items={[
        { label: 'Logistics' },
        { label: 'Orders' }
      ]} />
      
      <Header title="Orders" />

      {loading && <LoadingSpinner />}
      {error && <div className="alert alert-error">{error}</div>}
      {/* Content here */}
    </div>
  );
}
```

---

## 📝 Creating a Form

```typescript
// 1. Add validation schema
// lib/validators.ts
export const createOrderSchema = z.object({
  // fields...
});

// 2. Create form component
// components/forms/order-form.tsx
'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { createOrderSchema } from '@/lib/validators';
import { Input, Button } from '@/components/ui';
import { useToast } from '@/hooks/use-toast';
import { useOrders } from '@/hooks/use-orders';

export function OrderForm() {
  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: zodResolver(createOrderSchema),
  });
  
  const { success, error } = useToast();
  const { createOrder } = useOrders();

  const onSubmit = async (data) => {
    const result = await createOrder(data);
    if (result) {
      success('Order created successfully');
    } else {
      error('Failed to create order');
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <Input 
        label="Supplier"
        {...register('supplierId')}
        error={errors.supplierId?.message}
      />
      <Button type="submit">Create</Button>
    </form>
  );
}
```

---

## 🪝 Custom Hooks Pattern

```typescript
// hooks/use-customs.ts
import { useState, useCallback } from 'react';
import { apiClient } from '@/lib/api-client';
import { API_ENDPOINTS } from '@/lib/constants';

export function useCustoms() {
  const [customs, setCustoms] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchCustoms = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await apiClient.get(API_ENDPOINTS.CUSTOMS);
      setCustoms(response.data);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  return { customs, loading, error, fetchCustoms };
}
```

---

## 🎨 Tailwind Classes Cheat Sheet

### Layout
```html
<!-- Flexbox -->
<div className="flex gap-2 items-center justify-between">

<!-- Grid -->
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">

<!-- Spacing -->
<div className="p-4 m-2 mt-6">

<!-- Full width -->
<div className="w-full">

<!-- Max width -->
<div className="max-w-4xl">
```

### Typography
```html
<!-- Size -->
<h1 className="text-2xl font-bold">
<p className="text-sm text-gray-600">

<!-- Colors -->
<span className="text-hemin-500">
<span className="text-red-600">

<!-- Text alignment -->
<p className="text-center">
```

### Backgrounds & Borders
```html
<!-- Colors -->
<div className="bg-hemin-50">
<div className="bg-gray-100">

<!-- Borders -->
<div className="border border-gray-200">
<div className="border-b-2 border-hemin-500">

<!-- Rounded -->
<div className="rounded-md">
<div className="rounded-full">
```

### States
```html
<!-- Hover -->
<button className="hover:bg-hemin-600">

<!-- Focus -->
<input className="focus:ring-hemin-500">

<!-- Disabled -->
<button className="opacity-50 cursor-not-allowed">

<!-- Dark mode -->
<div className="dark:bg-gray-900">
```

---

## 📊 UI Components Quick Start

### Button
```typescript
import { Button } from '@/components/ui/button';

<Button>Default</Button>
<Button variant="secondary">Secondary</Button>
<Button variant="danger">Danger</Button>
<Button variant="outline">Outline</Button>
<Button size="sm">Small</Button>
<Button size="lg">Large</Button>
<Button isLoading>Loading</Button>
<Button fullWidth>Full Width</Button>
```

### Input
```typescript
import { Input } from '@/components/ui/input';

<Input label="Name" placeholder="Enter name" />
<Input type="email" label="Email" required />
<Input error="Field is required" />
<Input helperText="This is optional" />
```

### Select
```typescript
import { Select } from '@/components/ui/select';
import { CURRENCIES } from '@/lib/constants';

<Select
  label="Currency"
  options={CURRENCIES}
  placeholder="Choose currency"
/>
```

### Badge
```typescript
import { Badge } from '@/components/ui/badge';

<Badge status="APPROVED" />
<Badge status="PENDING" label="Pending Review" />
```

### Loading
```typescript
import { LoadingSpinner, Skeleton } from '@/components/ui/loading-spinner';

<LoadingSpinner />
<LoadingSpinner size="lg" text="Loading..." />
<Skeleton count={3} lines />
```

---

## 🔌 API Integration

### Using useOrders Hook
```typescript
const { orders, loading, error, fetchOrders, createOrder } = useOrders();

useEffect(() => {
  fetchOrders();
}, []);

// Create
const newOrder = await createOrder(formData);

// Update
await updateOrder(id, updatedData);

// Delete
await deleteOrder(id);
```

### Direct API Call
```typescript
import { apiClient } from '@/lib/api-client';
import { API_ENDPOINTS } from '@/lib/constants';

// GET
const data = await apiClient.get(API_ENDPOINTS.ORDERS);

// POST
const result = await apiClient.post(API_ENDPOINTS.ORDERS, { /* data */ });

// PUT
await apiClient.put(API_ENDPOINTS.ORDER_DETAIL(id), { /* data */ });

// DELETE
await apiClient.delete(API_ENDPOINTS.ORDER_DETAIL(id));
```

---

## 🔔 Toast Notifications

```typescript
import { useToast } from '@/hooks/use-toast';

const { success, error, warning, info } = useToast();

success('Operation completed successfully');
error('Something went wrong');
warning('Please review this');
info('Information message');

// With custom duration (ms)
success('Message', 5000);
```

---

## 📍 Status Badges

```typescript
// Available statuses (from lib/constants.ts)
DRAFT, PENDING, CONFIRMED, PROCESSING, SHIPPED, IN_TRANSIT, 
DELIVERED, CANCELLED, ON_HOLD, SUBMITTED, APPROVED, REJECTED, 
CLEARED, ISSUED, ACCEPTED, ACTIVE, INACTIVE, EXPIRED, PROCESSED, 
FAILED, LAPSED, OPENED, AMENDMENT, UTILISED, RELEASED, 
PENDING_APPROVAL, INSPECTION, ACCEPTANCE, COMPLETED, SUSPENDED, 
DELAYED, LOST, ARCHIVED

<Badge status="APPROVED" />
<Badge status="PENDING" label="Pending Review" />
```

---

## 🧮 Pagination Hook

```typescript
import { usePagination } from '@/hooks/use-pagination';

const {
  page,
  limit,
  total,
  totalPages,
  offset,
  goToPage,
  nextPage,
  prevPage,
  changeLimit,
  setTotalRecords,
  reset
} = usePagination({ initialPage: 1, initialLimit: 10 });

// Update total records
setTotalRecords(100);

// Navigate
nextPage();
prevPage();
goToPage(5);

// Change rows per page
changeLimit(25);
```

---

## 🔍 Filtering Hook

```typescript
import { useFilters } from '@/hooks/use-filters';

const {
  filters,
  searchQuery,
  updateFilter,
  removeFilter,
  updateSearch,
  clearFilters,
  hasActiveFilters
} = useFilters();

// Update filters
updateFilter('status', 'APPROVED');

// Search
updateSearch('order-123');

// Check if filtering
if (hasActiveFilters) {
  // Show reset button
}
```

---

## ✅ Validation Patterns

```typescript
import { z } from 'zod';

// String
name: z.string().min(2, 'At least 2 characters')

// Email
email: z.string().email('Valid email required')

// Number
quantity: z.number().min(1, 'Must be at least 1')

// Date
date: z.string().min(1, 'Date required')

// Optional
notes: z.string().optional()

// Enum
status: z.enum(['DRAFT', 'APPROVED'])

// Array
items: z.array(z.object({...})).min(1, 'At least one item')

// Conditional
z.object({...}).refine((data) => {
  if (data.type === 'A') return data.value > 0;
  return true;
})
```

---

## 🎯 Styling Classes Cheat Sheet

```html
<!-- Cards -->
<div className="card">
  <div className="card-header">
  <div className="card-body">
  <div className="card-footer">

<!-- Alerts -->
<div className="alert alert-success">
<div className="alert alert-error">
<div className="alert alert-warning">
<div className="alert alert-info">

<!-- Text utilities -->
<span className="text-truncate">
<span className="text-muted">
<span className="text-error">
<span className="text-success">

<!-- Forms -->
<input className="form-input">
<textarea className="form-textarea">
<select className="form-select">
<label className="form-label form-label-required">

<!-- Loading -->
<div className="spinner">
<div className="loading-skeleton">

<!-- Animations -->
<div className="animate-fade-in">
<div className="animate-slide-up">
<div className="animate-slide-down">
```

---

## 🐛 Debugging

```typescript
// Console logging
console.log('Value:', value);

// Type checking
const value: Order = data;

// Error details
try {
  // code
} catch (error: any) {
  console.error('Error:', error.message);
  console.error('Status:', error.status);
  console.error('Fields:', error.errors);
}

// Network requests - check browser DevTools Network tab
```

---

## 📦 Project Structure Quick Reference

```
types/              ← Add new domain types here
lib/
  ├── constants.ts ← Add API endpoints & enums
  ├── validators.ts ← Add form validation schemas
  └── utils.ts      ← Add helper functions
hooks/              ← Add custom hooks here
components/
  ├── ui/           ← Reusable UI components
  ├── forms/        ← Form components
  ├── tables/       ← Table components
  ├── cards/        ← Card components
  └── layout/       ← Layout components
app/(dashboard)/    ← Add new pages here
styles/globals.css  ← Add global styles here
```

---

## 📚 File Templates

### New Page Template
See "Creating a New Page" section above

### New Hook Template
See "Custom Hooks Pattern" section above

### New Form Template
See "Creating a Form" section above

### New Type Definition
```typescript
// types/logistics.ts
export interface NewEntity {
  id: string;
  name: string;
  createdAt: Date;
  updatedAt: Date;
}
```

### New Validation Schema
```typescript
// lib/validators.ts
export const createEntitySchema = z.object({
  name: z.string().min(1, 'Name is required'),
});
export type CreateEntityInput = z.infer<typeof createEntitySchema>;
```

---

## 🚨 Common Errors & Solutions

| Error | Solution |
|-------|----------|
| "Hydration mismatch" | Add `suppressHydrationWarning` to layout body |
| "Cannot find module" | Check import path in tsconfig.json paths |
| "Type 'any' is not allowed" | Define proper TypeScript types |
| "undefined is not an object" | Use optional chaining: `obj?.prop` |
| "API call not working" | Check NEXT_PUBLIC_API_BASE_URL environment variable |
| "Form not submitting" | Check validation schema matches form fields |
| "Styles not applying" | Check Tailwind build in next.config.js |

---

**Last Updated**: August 2026
**Version**: 1.0.0
