# Hemin Logistics Module - Web Frontend

Production-ready Next.js frontend for the Hemin Logistics Module with React, TypeScript, Tailwind CSS, and integrated API client.

## 🏗️ Project Structure

```
web/
├── app/                        # Next.js App Router
│   ├── (dashboard)/           # Dashboard grouped layout
│   ├── layout.tsx             # Root layout
│   └── page.tsx               # Root redirect
│
├── components/                 # Reusable React components
│   ├── ui/                    # Base UI components (Button, Input, Select, etc.)
│   ├── tables/                # Table components (BaseTable, Filters, Pagination)
│   ├── forms/                 # Form components (OrderForm, CustomsForm, etc.)
│   ├── modals/                # Modal components
│   ├── cards/                 # Card components (KPI, Status, Info)
│   └── layout/                # Layout components (Header, Sidebar, etc.)
│
├── lib/                        # Utility functions and configurations
│   ├── api-client.ts          # Axios instance with interceptors
│   ├── constants.ts           # Enums, statuses, defaults
│   ├── utils.ts               # Helper functions
│   ├── validators.ts          # Zod validation schemas
│   └── formats.ts             # Formatting utilities
│
├── hooks/                      # Custom React hooks
│   ├── use-orders.ts          # Orders data fetching
│   ├── use-pagination.ts      # Pagination logic
│   ├── use-filters.ts         # Filtering logic
│   └── use-toast.ts           # Toast notifications
│
├── types/                      # TypeScript definitions
│   ├── common.ts              # Common types
│   ├── logistics.ts           # Logistics-specific types
│   └── api.ts                 # API request/response types
│
├── styles/                     # Global styles
│   └── globals.css            # Tailwind + custom styles
│
├── public/                     # Static assets
│
├── next.config.js             # Next.js configuration
├── tailwind.config.ts         # Tailwind CSS configuration
├── tsconfig.json              # TypeScript configuration
├── postcss.config.js          # PostCSS configuration
├── .eslintrc.json             # ESLint configuration
└── package.json               # Dependencies
```

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Set up environment variables
cp .env.example .env.local

# Start development server
npm run dev

# Open http://localhost:3000
```

### Build for Production

```bash
# Build
npm run build

# Start production server
npm start

# Type checking
npm run type-check

# Format code
npm run format
```

## 📋 Features

### ✅ Core Components

- **UI Components**: Button, Input, Select, Textarea, Badge, LoadingSpinner
- **Tables**: Reusable base table with sorting, filtering, pagination
- **Forms**: Modal forms with React Hook Form + Zod validation
- **Cards**: KPI cards, status cards, info cards
- **Layout**: Header, breadcrumb, sidebar (scaffolded)

### ✅ Hooks

- `useOrders()` - Fetch and manage orders
- `usePagination()` - Handle pagination state
- `useFilters()` - Handle search and filtering
- `useToast()` - Show toast notifications

### ✅ API Integration

- Axios client with interceptors
- Auto token injection from localStorage
- Error handling and formatting
- Type-safe request/response handling

### ✅ Validation

- Zod schemas for all forms
- React Hook Form integration
- Client and server validation

## 🔌 API Integration

### Base URL
Default: `http://localhost:3001/api`
Override via: `NEXT_PUBLIC_API_BASE_URL` environment variable

### Key Endpoints

```typescript
// Orders
GET    /logistics/orders
POST   /logistics/orders
GET    /logistics/orders/:id
PUT    /logistics/orders/:id
DELETE /logistics/orders/:id

// Proforma Invoices
GET    /logistics/proforma-invoices
POST   /logistics/proforma-invoices
// ... similar pattern for other resources
```

## 📝 Usage Examples

### Using useOrders Hook

```typescript
'use client';

import { useOrders } from '@/hooks/use-orders';

export default function OrdersPage() {
  const { orders, loading, error, fetchOrders, createOrder } = useOrders();

  React.useEffect(() => {
    fetchOrders();
  }, []);

  return (
    <div>
      {loading && <LoadingSpinner />}
      {error && <div className="alert-error">{error}</div>}
      {orders.map(order => (
        <div key={order.id}>{order.orderNumber}</div>
      ))}
    </div>
  );
}
```

### Creating a Form

```typescript
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { createOrderSchema } from '@/lib/validators';
import { Input, Button } from '@/components/ui';

export default function CreateOrderForm() {
  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: zodResolver(createOrderSchema),
  });

  const onSubmit = async (data) => {
    // Handle form submission
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <Input
        label="Supplier"
        {...register('supplierId')}
        error={errors.supplierId?.message}
      />
      <Button type="submit">Create Order</Button>
    </form>
  );
}
```

## 🎨 Design System

### Colors
- **Primary**: Hemin Blue (#3159d9)
- **Success**: #10b981
- **Warning**: #f59e0b
- **Danger**: #ef4444
- **Info**: #3b82f6

### Spacing
- Uses Tailwind's default spacing scale
- Custom: 128px, 144px
- Modal max-height: 70vh

### Typography
- Headings: Bold, dark gray
- Body: Regular, medium gray
- Labels: Small, medium gray
- Required fields: Marked with red asterisk

## 🔐 Security

- CSRF protection via headers
- XSS protection via content-type headers
- CORS configuration ready
- Environment variables for sensitive data
- Auth token auto-injection on requests

## 📦 Dependencies

### Core
- `next` ^14.0.0
- `react` ^18.2.0
- `typescript` ^5.2.0

### Forms & Validation
- `react-hook-form` ^7.48.0
- `zod` ^3.22.0
- `@hookform/resolvers` ^3.3.0

### API & State
- `axios` ^1.6.0

### Styling
- `tailwindcss` ^3.3.0
- `autoprefixer` ^10.4.0
- `postcss` ^8.4.0

### UI
- `lucide-react` ^0.294.0
- `clsx` ^2.0.0

## 🧪 Testing

Testing setup coming soon with:
- Jest for unit tests
- React Testing Library for component tests
- Cypress for E2E tests

## 📚 Documentation

See individual component READMEs for detailed usage:
- `components/ui/README.md` - UI component docs
- `components/forms/README.md` - Form component docs
- `hooks/README.md` - Custom hook docs
- `lib/README.md` - Utility function docs

## 🤝 Contributing

1. Follow TypeScript strict mode
2. Use component composition
3. Write descriptive comments
4. Test before submitting changes
5. Update documentation

## 📄 License

Copyright © Hemin. All rights reserved.
