# Custom Hooks

Collection of custom React hooks for data fetching, state management, and UI logic in the Logistics Module.

---

## 📚 Available Hooks

### Data Fetching Hooks

#### `useOrders()`
Manage orders data with full CRUD operations.

```typescript
import { useOrders } from '@/hooks/use-orders';

const { 
  orders,           // Order[]
  loading,          // boolean
  error,            // string | null
  total,            // number
  fetchOrders,      // () => Promise<void>
  getOrderById,     // (id: string) => Promise<Order | null>
  createOrder,      // (data: CreateOrderRequest) => Promise<Order | null>
  updateOrder,      // (id: string, data: Partial<Order>) => Promise<Order | null>
  deleteOrder,      // (id: string) => Promise<boolean>
} = useOrders({ page: 1, limit: 10, status: 'APPROVED' });

// Usage
useEffect(() => {
  fetchOrders();
}, []);

const newOrder = await createOrder(formData);
```

#### `useCustoms()`
Manage customs declarations.

```typescript
import { useCustoms } from '@/hooks/use-customs';

const { 
  customs,
  loading,
  error,
  total,
  fetchCustoms,
  getCustomsById,
  createCustoms,
  updateCustoms,
  deleteCustoms,
} = useCustoms();
```

#### `useProforma()`
Manage proforma invoices.

```typescript
import { useProforma } from '@/hooks/use-proforma';

const { 
  proformas,
  loading,
  error,
  total,
  fetchProformas,
  getProformaById,
  createProforma,
  updateProforma,
  deleteProforma,
} = useProforma();
```

#### `useShipments()`
Manage shipments tracking.

```typescript
import { useShipments } from '@/hooks/use-shipments';

const { 
  shipments,
  loading,
  error,
  total,
  fetchShipments,
  getShipmentById,
  createShipment,
  updateShipment,
  deleteShipment,
} = useShipments();
```

---

### State Management Hooks

#### `usePagination()`
Handle pagination state for tables and lists.

```typescript
import { usePagination } from '@/hooks/use-pagination';

const {
  page,             // Current page number
  limit,            // Items per page
  total,            // Total items
  totalPages,       // Total pages
  offset,           // Calculated offset for API
  goToPage,         // (page: number) => void
  nextPage,         // () => void
  prevPage,         // () => void
  changeLimit,      // (limit: number) => void
  setTotalRecords,  // (total: number) => void
  reset,            // () => void
} = usePagination({ initialPage: 1, initialLimit: 10 });

// Usage in useEffect
useEffect(() => {
  fetchData(page, limit);
}, [page, limit]);

// In render
<button onClick={nextPage}>Next</button>
<button onClick={() => changeLimit(25)}>Show 25</button>
```

#### `useFilters()`
Handle search and filtering logic.

```typescript
import { useFilters } from '@/hooks/use-filters';

const {
  filters,          // Record<string, any>
  searchQuery,      // string
  updateFilter,     // (key: string, value: any) => void
  removeFilter,     // (key: string) => void
  updateSearch,     // (query: string) => void
  clearFilters,     // () => void
  hasActiveFilters, // boolean
} = useFilters();

// Usage
<input onChange={(e) => updateSearch(e.target.value)} />
<button onClick={clearFilters}>Clear</button>

// Check if filtering
if (hasActiveFilters) {
  // Show reset button
}
```

---

### UI Hooks

#### `useToast()`
Show toast notifications.

```typescript
import { useToast } from '@/hooks/use-toast';

const {
  toasts,           // Toast[]
  addToast,         // (message, type, duration) => string
  removeToast,      // (id: string) => void
  success,          // (message, duration?) => string
  error,            // (message, duration?) => string
  warning,          // (message, duration?) => string
  info,             // (message, duration?) => string
} = useToast();

// Usage
success('Order created successfully');
error('Failed to save');
warning('Unsaved changes');
info('Processing...');

// Manual removal
removeToast(toastId);
```

---

## 🔧 Creating New Hooks

### Template

Use this template to create new data fetching hooks:

```typescript
// hooks/use-my-resource.ts
import { useState, useCallback } from 'react';
import { apiClient } from '@/lib/api-client';
import { MyResource } from '@/types/logistics';
import { API_ENDPOINTS } from '@/lib/constants';

export interface UseMyResourceParams {
  page?: number;
  limit?: number;
  status?: string;
}

export function useMyResource({ page = 1, limit = 10, status }: UseMyResourceParams = {}) {
  const [data, setData] = useState<MyResource[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [total, setTotal] = useState(0);

  const fetch = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      const params = { page, limit };
      if (status) params.status = status;

      const response = await apiClient.get(API_ENDPOINTS.MY_RESOURCE, { params });
      setData(response.data);
      setTotal(response.total);
    } catch (err: any) {
      setError(err.message || 'Failed to fetch');
    } finally {
      setLoading(false);
    }
  }, [page, limit, status]);

  const create = useCallback(async (payload: any) => {
    setLoading(true);
    try {
      const response = await apiClient.post(API_ENDPOINTS.MY_RESOURCE, payload);
      setData(prev => [response, ...prev]);
      return response;
    } catch (err: any) {
      setError(err.message);
      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  return { data, loading, error, total, fetch, create };
}
```

---

## 📋 Hook Usage Patterns

### In a Component

```typescript
'use client';

import { useEffect } from 'react';
import { useOrders } from '@/hooks/use-orders';
import { usePagination } from '@/hooks/use-pagination';
import { useFilters } from '@/hooks/use-filters';
import { useToast } from '@/hooks/use-toast';

export default function MyComponent() {
  const { orders, loading, error, fetchOrders } = useOrders();
  const { page, limit, goToPage } = usePagination();
  const { filters, updateFilter } = useFilters();
  const { success, error: showError } = useToast();

  useEffect(() => {
    fetchOrders();
  }, [page, limit, filters]);

  const handleCreate = async (data) => {
    const result = await createOrder(data);
    if (result) {
      success('Created successfully');
      fetchOrders(); // Refresh list
    } else {
      showError('Failed to create');
    }
  };

  return (
    // Component JSX
  );
}
```

---

## ⚙️ Configuration

### API Endpoints

Add endpoints to `lib/constants.ts`:

```typescript
export const API_ENDPOINTS = {
  MY_RESOURCE: '/logistics/my-resource',
  MY_RESOURCE_DETAIL: (id: string) => `/logistics/my-resource/${id}`,
};
```

### Types

Define types in `types/logistics.ts`:

```typescript
export interface MyResource {
  id: string;
  name: string;
  status: string;
  createdAt: Date;
}
```

### Validation

Add schemas to `lib/validators.ts`:

```typescript
export const createMyResourceSchema = z.object({
  name: z.string().min(1, 'Name is required'),
  status: z.string(),
});
```

---

## 🚀 Best Practices

### 1. Always use hooks in client components

```typescript
'use client';  // Required
import { useOrders } from '@/hooks/use-orders';
```

### 2. Handle loading and error states

```typescript
if (loading) return <LoadingSpinner />;
if (error) return <div className="alert alert-error">{error}</div>;
```

### 3. Refetch after mutations

```typescript
const result = await createOrder(data);
if (result) {
  await fetchOrders(); // Refresh list
}
```

### 4. Combine hooks for complex pages

```typescript
const { orders, fetchOrders } = useOrders();
const { page, limit, goToPage } = usePagination();
const { filters, updateFilter } = useFilters();

useEffect(() => {
  fetchOrders();
}, [page, limit, filters]);
```

### 5. Memoize callbacks

```typescript
const handleDelete = useCallback(async (id) => {
  await deleteOrder(id);
  await fetchOrders();
}, []);  // Only recreated when dependencies change
```

---

## 🔗 Related Files

- **API Client**: `lib/api-client.ts`
- **Constants**: `lib/constants.ts`
- **Types**: `types/logistics.ts`, `types/api.ts`
- **Validation**: `lib/validators.ts`
- **UI Components**: `components/ui/`

---

## 📝 Common Patterns

### Fetch on Mount

```typescript
useEffect(() => {
  fetchOrders();
}, []);  // Empty dependency = once on mount
```

### Fetch with Dependencies

```typescript
useEffect(() => {
  fetchOrders();
}, [page, limit, filters]);  // Refetch when these change
```

### Loading State

```typescript
{loading ? (
  <LoadingSpinner />
) : error ? (
  <div className="alert alert-error">{error}</div>
) : (
  <div>{/* Content */}</div>
)}
```

### CRUD Operations

```typescript
// Create
const newItem = await createOrder(data);

// Read
const item = await getOrderById(id);

// Update
await updateOrder(id, updatedData);

// Delete
await deleteOrder(id);

// List
await fetchOrders();
```

---

## 🎯 Next Steps

1. Review existing hooks in `hooks/` directory
2. Copy patterns for new resources
3. Add to constants and types as needed
4. Use in components and pages
5. Test CRUD operations

---

**Hook System Status**: ✅ Complete and Ready
**Available Hooks**: 7
**Patterns Established**: Yes
**Documentation**: Complete
