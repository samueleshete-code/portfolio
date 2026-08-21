/**
 * Zod validation schemas for forms
 */

import { z } from 'zod';

/**
 * Order validation schema
 */
export const createOrderSchema = z.object({
  supplierId: z.string().min(1, 'Supplier is required'),
  orderDate: z.string().min(1, 'Order date is required'),
  deliveryDate: z.string().optional(),
  description: z.string().min(5, 'Description must be at least 5 characters'),
  currency: z.string().min(1, 'Currency is required'),
  items: z
    .array(
      z.object({
        description: z.string().min(1, 'Item description is required'),
        quantity: z.number().min(1, 'Quantity must be at least 1'),
        unit: z.string().min(1, 'Unit is required'),
        unitPrice: z.number().min(0, 'Unit price must be 0 or greater'),
      })
    )
    .min(1, 'At least one item is required'),
});

export type CreateOrderInput = z.infer<typeof createOrderSchema>;

/**
 * Proforma validation schema
 */
export const createProformaSchema = z.object({
  orderId: z.string().min(1, 'Order is required'),
  invoiceDate: z.string().min(1, 'Invoice date is required'),
  dueDate: z.string().min(1, 'Due date is required'),
  currency: z.string().min(1, 'Currency is required'),
  terms: z.string().optional(),
  notes: z.string().optional(),
  items: z
    .array(
      z.object({
        description: z.string().min(1, 'Item description is required'),
        quantity: z.number().min(1, 'Quantity must be at least 1'),
        unit: z.string().min(1, 'Unit is required'),
        unitPrice: z.number().min(0, 'Unit price must be 0 or greater'),
      })
    )
    .min(1, 'At least one item is required'),
});

export type CreateProformaInput = z.infer<typeof createProformaSchema>;

/**
 * Customs validation schema
 */
export const createCustomsSchema = z.object({
  orderId: z.string().min(1, 'Order is required'),
  declarationDate: z.string().min(1, 'Declaration date is required'),
  currency: z.string().min(1, 'Currency is required'),
  declaredBy: z.string().min(1, 'Declared by is required'),
  items: z
    .array(
      z.object({
        hsCode: z.string().min(1, 'HS Code is required'),
        description: z.string().min(1, 'Description is required'),
        quantity: z.number().min(1, 'Quantity must be at least 1'),
        unit: z.string().min(1, 'Unit is required'),
        unitValue: z.number().min(0, 'Unit value must be 0 or greater'),
        dutyRate: z.number().min(0, 'Duty rate must be 0 or greater'),
      })
    )
    .min(1, 'At least one item is required'),
});

export type CreateCustomsInput = z.infer<typeof createCustomsSchema>;

/**
 * Permit validation schema
 */
export const createPermitSchema = z.object({
  orderId: z.string().min(1, 'Order is required'),
  permitType: z.enum(['IMPORT', 'EXPORT', 'TRANSIT']),
  applicationDate: z.string().min(1, 'Application date is required'),
  conditions: z.string().optional(),
});

export type CreatePermitInput = z.infer<typeof createPermitSchema>;

/**
 * Insurance validation schema
 */
export const createInsuranceSchema = z.object({
  orderId: z.string().min(1, 'Order is required'),
  policyNumber: z.string().min(1, 'Policy number is required'),
  insuranceCompany: z.string().min(1, 'Insurance company is required'),
  coverageType: z.string().min(1, 'Coverage type is required'),
  premium: z.number().min(0, 'Premium must be 0 or greater'),
  currency: z.string().min(1, 'Currency is required'),
  startDate: z.string().min(1, 'Start date is required'),
  endDate: z.string().min(1, 'End date is required'),
  coverageAmount: z.number().min(0, 'Coverage amount must be 0 or greater'),
});

export type CreateInsuranceInput = z.infer<typeof createInsuranceSchema>;

/**
 * Shipment validation schema
 */
export const createShipmentSchema = z.object({
  orderId: z.string().min(1, 'Order is required'),
  shipmentDate: z.string().min(1, 'Shipment date is required'),
  estimatedDeliveryDate: z.string().min(1, 'Estimated delivery date is required'),
  carrier: z.string().min(1, 'Carrier is required'),
  trackingNumber: z.string().min(1, 'Tracking number is required'),
  origin: z.string().min(1, 'Origin is required'),
  destination: z.string().min(1, 'Destination is required'),
  weight: z.number().min(0, 'Weight must be 0 or greater'),
  volume: z.number().min(0, 'Volume must be 0 or greater'),
});

export type CreateShipmentInput = z.infer<typeof createShipmentSchema>;

/**
 * Payment validation schema
 */
export const createPaymentSchema = z.object({
  orderId: z.string().min(1, 'Order is required'),
  paymentDate: z.string().min(1, 'Payment date is required'),
  amount: z.number().min(0.01, 'Amount must be greater than 0'),
  currency: z.string().min(1, 'Currency is required'),
  paymentMethod: z.string().min(1, 'Payment method is required'),
  referenceNumber: z.string().optional(),
  bankDetails: z
    .object({
      bankName: z.string().optional(),
      accountNumber: z.string().optional(),
      accountHolder: z.string().optional(),
      swiftCode: z.string().optional(),
      routingNumber: z.string().optional(),
    })
    .optional(),
});

export type CreatePaymentInput = z.infer<typeof createPaymentSchema>;

/**
 * Supplier validation schema
 */
export const createSupplierSchema = z.object({
  supplierCode: z.string().min(1, 'Supplier code is required'),
  name: z.string().min(2, 'Supplier name must be at least 2 characters'),
  email: z.string().email('Valid email is required'),
  phone: z.string().min(10, 'Valid phone number is required'),
  address: z.string().min(5, 'Address must be at least 5 characters'),
  city: z.string().min(1, 'City is required'),
  state: z.string().min(1, 'State is required'),
  postalCode: z.string().min(1, 'Postal code is required'),
  country: z.string().min(1, 'Country is required'),
  contactPerson: z.string().min(2, 'Contact person name is required'),
  paymentTerms: z.string().min(1, 'Payment terms are required'),
  taxId: z.string().optional(),
});

export type CreateSupplierInput = z.infer<typeof createSupplierSchema>;

/**
 * Login validation schema
 */
export const loginSchema = z.object({
  email: z.string().email('Valid email is required'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
  rememberMe: z.boolean().optional(),
});

export type LoginInput = z.infer<typeof loginSchema>;

/**
 * Search/filter validation schema
 */
export const searchSchema = z.object({
  query: z.string().optional(),
  page: z.number().min(1).optional(),
  limit: z.number().min(1).max(100).optional(),
  sort: z.string().optional(),
  filters: z.record(z.any()).optional(),
});

export type SearchInput = z.infer<typeof searchSchema>;
