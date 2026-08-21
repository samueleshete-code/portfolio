/**
 * Constants, enums, and configuration values
 */

export const HEMIN_BLUE = '#3159d9';

export const STATUS_COLORS: Record<string, string> = {
  DRAFT: 'bg-gray-100 text-gray-800',
  PENDING: 'bg-yellow-100 text-yellow-800',
  CONFIRMED: 'bg-blue-100 text-blue-800',
  PROCESSING: 'bg-purple-100 text-purple-800',
  SHIPPED: 'bg-indigo-100 text-indigo-800',
  IN_TRANSIT: 'bg-cyan-100 text-cyan-800',
  DELIVERED: 'bg-green-100 text-green-800',
  CANCELLED: 'bg-red-100 text-red-800',
  ON_HOLD: 'bg-orange-100 text-orange-800',
  SUBMITTED: 'bg-blue-100 text-blue-800',
  APPROVED: 'bg-green-100 text-green-800',
  REJECTED: 'bg-red-100 text-red-800',
  CLEARED: 'bg-green-100 text-green-800',
  ISSUED: 'bg-blue-100 text-blue-800',
  ACCEPTED: 'bg-green-100 text-green-800',
  ACTIVE: 'bg-green-100 text-green-800',
  INACTIVE: 'bg-gray-100 text-gray-800',
  EXPIRED: 'bg-red-100 text-red-800',
  PROCESSED: 'bg-green-100 text-green-800',
  FAILED: 'bg-red-100 text-red-800',
  LAPSED: 'bg-orange-100 text-orange-800',
  OPENED: 'bg-blue-100 text-blue-800',
  AMENDMENT: 'bg-yellow-100 text-yellow-800',
  UTILISED: 'bg-green-100 text-green-800',
  RELEASED: 'bg-green-100 text-green-800',
  PENDING_APPROVAL: 'bg-yellow-100 text-yellow-800',
  INSPECTION: 'bg-blue-100 text-blue-800',
  ACCEPTANCE: 'bg-purple-100 text-purple-800',
  COMPLETED: 'bg-green-100 text-green-800',
  SUSPENDED: 'bg-red-100 text-red-800',
  DELAYED: 'bg-orange-100 text-orange-800',
  LOST: 'bg-red-100 text-red-800',
  ARCHIVED: 'bg-gray-100 text-gray-800',
};

export const PAYMENT_METHODS = [
  { value: 'BANK_TRANSFER', label: 'Bank Transfer' },
  { value: 'CHECK', label: 'Check' },
  { value: 'CASH', label: 'Cash' },
  { value: 'CREDIT_CARD', label: 'Credit Card' },
  { value: 'LC', label: 'Letter of Credit' },
  { value: 'CAD', label: 'Cash Against Documents' },
  { value: 'TT', label: 'Telegraphic Transfer' },
];

export const PERMIT_TYPES = [
  { value: 'IMPORT', label: 'Import Permit' },
  { value: 'EXPORT', label: 'Export Permit' },
  { value: 'TRANSIT', label: 'Transit Permit' },
];

export const UNITS = [
  { value: 'PCS', label: 'Pieces' },
  { value: 'BOX', label: 'Box' },
  { value: 'CTN', label: 'Carton' },
  { value: 'PKG', label: 'Package' },
  { value: 'KG', label: 'Kilogram' },
  { value: 'TON', label: 'Metric Ton' },
  { value: 'MTR', label: 'Meter' },
  { value: 'LTR', label: 'Liter' },
];

export const CURRENCIES = [
  { value: 'USD', label: 'US Dollar (USD)' },
  { value: 'EUR', label: 'Euro (EUR)' },
  { value: 'GBP', label: 'British Pound (GBP)' },
  { value: 'ETB', label: 'Ethiopian Birr (ETB)' },
  { value: 'JPY', label: 'Japanese Yen (JPY)' },
  { value: 'AED', label: 'UAE Dirham (AED)' },
];

export const PAGINATION_LIMITS = [10, 25, 50, 100];
export const DEFAULT_PAGINATION_LIMIT = 10;

export const DATE_FORMAT = 'YYYY-MM-DD';
export const DATETIME_FORMAT = 'YYYY-MM-DD HH:mm:ss';
export const DISPLAY_DATE_FORMAT = 'MMM DD, YYYY';
export const DISPLAY_DATETIME_FORMAT = 'MMM DD, YYYY HH:mm';

export const API_ENDPOINTS = {
  // Orders
  ORDERS: '/logistics/orders',
  ORDER_DETAIL: (id: string) => `/logistics/orders/${id}`,

  // Proforma
  PROFORMA: '/logistics/proforma-invoices',
  PROFORMA_DETAIL: (id: string) => `/logistics/proforma-invoices/${id}`,

  // Customs
  CUSTOMS: '/logistics/customs',
  CUSTOMS_DETAIL: (id: string) => `/logistics/customs/${id}`,

  // Permits
  PERMITS: '/logistics/permits',
  PERMIT_DETAIL: (id: string) => `/logistics/permits/${id}`,

  // Insurance
  INSURANCE: '/logistics/insurance',
  INSURANCE_DETAIL: (id: string) => `/logistics/insurance/${id}`,

  // Shipments
  SHIPMENTS: '/logistics/shipments',
  SHIPMENT_DETAIL: (id: string) => `/logistics/shipments/${id}`,

  // Payments
  PAYMENTS: '/logistics/payments',
  PAYMENT_DETAIL: (id: string) => `/logistics/payments/${id}`,

  // Documents
  DOCUMENTS: '/logistics/documents',
  DOCUMENT_DETAIL: (id: string) => `/logistics/documents/${id}`,

  // Suppliers
  SUPPLIERS: '/logistics/suppliers',
  SUPPLIER_DETAIL: (id: string) => `/logistics/suppliers/${id}`,

  // Bank Documents
  LETTERS_OF_CREDIT: '/logistics/lc',
  LC_DETAIL: (id: string) => `/logistics/lc/${id}`,

  CAD: '/logistics/cad',
  CAD_DETAIL: (id: string) => `/logistics/cad/${id}`,

  BANK_UNDERTAKING: '/logistics/bank-undertaking',
  BANK_UNDERTAKING_DETAIL: (id: string) => `/logistics/bank-undertaking/${id}`,
};

export const TOAST_DURATION = 3000;
export const MODAL_ANIMATION_DURATION = 300;
