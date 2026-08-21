/**
 * API-specific types for request/response handling
 */

import {
  Order,
  ProformaInvoice,
  CustomsDeclaration,
  Permit,
  Insurance,
  Shipment,
  Payment,
  Document,
  Supplier,
} from './logistics';

/**
 * Request DTOs
 */
export interface CreateOrderRequest {
  supplierId: string;
  orderDate: string;
  deliveryDate?: string;
  description: string;
  items: OrderItemRequest[];
  currency: string;
}

export interface OrderItemRequest {
  description: string;
  quantity: number;
  unit: string;
  unitPrice: number;
}

export interface UpdateOrderRequest {
  status?: string;
  deliveryDate?: string;
  description?: string;
  items?: OrderItemRequest[];
}

export interface CreateProformaRequest {
  orderId: string;
  invoiceDate: string;
  dueDate: string;
  items: ProformaItemRequest[];
  currency: string;
  terms?: string;
  notes?: string;
}

export interface ProformaItemRequest {
  description: string;
  quantity: number;
  unit: string;
  unitPrice: number;
}

export interface CreateCustomsRequest {
  orderId: string;
  declarationDate: string;
  items: CustomsItemRequest[];
  currency: string;
  declaredBy: string;
}

export interface CustomsItemRequest {
  hsCode: string;
  description: string;
  quantity: number;
  unit: string;
  unitValue: number;
  dutyRate: number;
}

export interface CreatePermitRequest {
  orderId: string;
  permitType: 'IMPORT' | 'EXPORT' | 'TRANSIT';
  applicationDate: string;
  conditions?: string;
}

export interface CreateInsuranceRequest {
  orderId: string;
  policyNumber: string;
  insuranceCompany: string;
  coverageType: string;
  premium: number;
  currency: string;
  startDate: string;
  endDate: string;
  coverageAmount: number;
}

export interface CreateShipmentRequest {
  orderId: string;
  shipmentDate: string;
  estimatedDeliveryDate: string;
  carrier: string;
  trackingNumber: string;
  origin: string;
  destination: string;
  weight: number;
  volume: number;
}

export interface CreatePaymentRequest {
  orderId: string;
  paymentDate: string;
  amount: number;
  currency: string;
  paymentMethod: string;
  referenceNumber?: string;
  bankDetails?: BankDetailsRequest;
}

export interface BankDetailsRequest {
  bankName: string;
  accountNumber: string;
  accountHolder: string;
  swiftCode?: string;
  routingNumber?: string;
}

export interface CreateSupplierRequest {
  supplierCode: string;
  name: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
  contactPerson: string;
  paymentTerms: string;
  taxId?: string;
}

/**
 * Query parameters
 */
export interface ListOrdersParams {
  page?: number;
  limit?: number;
  status?: string;
  supplierId?: string;
  startDate?: string;
  endDate?: string;
  sort?: string;
}

export interface ListProformaParams {
  page?: number;
  limit?: number;
  orderId?: string;
  status?: string;
  sort?: string;
}

export interface ListCustomsParams {
  page?: number;
  limit?: number;
  orderId?: string;
  status?: string;
  sort?: string;
}

export interface ListShipmentsParams {
  page?: number;
  limit?: number;
  orderId?: string;
  status?: string;
  sort?: string;
}

/**
 * Response DTOs
 */
export interface OrderResponse extends Order {}

export interface ProformaInvoiceResponse extends ProformaInvoice {}

export interface CustomsDeclarationResponse extends CustomsDeclaration {}

export interface PermitResponse extends Permit {}

export interface InsuranceResponse extends Insurance {}

export interface ShipmentResponse extends Shipment {}

export interface PaymentResponse extends Payment {}

export interface DocumentResponse extends Document {}

export interface SupplierResponse extends Supplier {}

/**
 * Paginated responses
 */
export interface ListOrdersResponse {
  data: OrderResponse[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export interface ListProformaResponse {
  data: ProformaInvoiceResponse[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export interface ListCustomsResponse {
  data: CustomsDeclarationResponse[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export interface ListShipmentsResponse {
  data: ShipmentResponse[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}
