/**
 * Logistics-specific types and interfaces
 */

export enum OrderStatus {
  DRAFT = 'DRAFT',
  PENDING = 'PENDING',
  CONFIRMED = 'CONFIRMED',
  PROCESSING = 'PROCESSING',
  SHIPPED = 'SHIPPED',
  IN_TRANSIT = 'IN_TRANSIT',
  DELIVERED = 'DELIVERED',
  CANCELLED = 'CANCELLED',
  ON_HOLD = 'ON_HOLD',
}

export enum WorkflowType {
  COMMERCIAL = 'COMMERCIAL',
  NON_COMMERCIAL = 'NON_COMMERCIAL',
}

export interface Order {
  id: string;
  orderNumber: string;
  status: OrderStatus;
  supplierId: string;
  supplierName: string;
  orderDate: Date;
  deliveryDate?: Date;
  totalAmount: number;
  currency: string;
  description: string;
  workflowType: WorkflowType;
  items: OrderItem[];
  createdAt: Date;
  updatedAt: Date;
  createdBy: string;
  updatedBy: string;
}

export interface OrderItem {
  id: string;
  orderId: string;
  description: string;
  quantity: number;
  unit: string;
  unitPrice: number;
  totalPrice: number;
}

export interface ProformaInvoice {
  id: string;
  invoiceNumber: string;
  orderId: string;
  supplierId: string;
  supplierName: string;
  invoiceDate: Date;
  dueDate: Date;
  totalAmount: number;
  currency: string;
  status: 'DRAFT' | 'ISSUED' | 'ACCEPTED' | 'REJECTED';
  items: ProformaItem[];
  terms?: string;
  notes?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface ProformaItem {
  id: string;
  invoiceId: string;
  description: string;
  quantity: number;
  unit: string;
  unitPrice: number;
  totalPrice: number;
}

export interface CustomsDeclaration {
  id: string;
  declarationNumber: string;
  orderId: string;
  status: 'DRAFT' | 'SUBMITTED' | 'APPROVED' | 'REJECTED' | 'CLEARED';
  declarationDate: Date;
  items: CustomsItem[];
  totalDeclaredValue: number;
  currency: string;
  declaredBy: string;
  approvedBy?: string;
  approvedDate?: Date;
  notes?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface CustomsItem {
  id: string;
  customsId: string;
  hsCode: string;
  description: string;
  quantity: number;
  unit: string;
  unitValue: number;
  totalValue: number;
  dutyRate: number;
  dutyAmount: number;
}

export interface Permit {
  id: string;
  permitNumber: string;
  orderId: string;
  permitType: 'IMPORT' | 'EXPORT' | 'TRANSIT';
  status: 'DRAFT' | 'APPLIED' | 'APPROVED' | 'REJECTED' | 'EXPIRED';
  applicationDate: Date;
  approvalDate?: Date;
  expiryDate?: Date;
  issuedBy: string;
  conditions?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface Insurance {
  id: string;
  insuranceNumber: string;
  orderId: string;
  policyNumber: string;
  insuranceCompany: string;
  coverageType: string;
  premium: number;
  currency: string;
  startDate: Date;
  endDate: Date;
  status: 'ACTIVE' | 'EXPIRED' | 'LAPSED' | 'CANCELLED';
  coverageAmount: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface Shipment {
  id: string;
  shipmentNumber: string;
  orderId: string;
  shipmentDate: Date;
  estimatedDeliveryDate: Date;
  actualDeliveryDate?: Date;
  carrier: string;
  trackingNumber: string;
  status: 'PENDING' | 'IN_TRANSIT' | 'DELIVERED' | 'DELAYED' | 'LOST';
  origin: string;
  destination: string;
  weight: number;
  volume: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface Payment {
  id: string;
  paymentNumber: string;
  orderId: string;
  paymentDate: Date;
  amount: number;
  currency: string;
  paymentMethod: 'BANK_TRANSFER' | 'CHECK' | 'CASH' | 'CREDIT_CARD' | 'LC' | 'CAD' | 'TT';
  status: 'PENDING' | 'PROCESSED' | 'CLEARED' | 'FAILED' | 'CANCELLED';
  referenceNumber?: string;
  bankDetails?: BankDetails;
  createdAt: Date;
  updatedAt: Date;
}

export interface BankDetails {
  bankName: string;
  accountNumber: string;
  accountHolder: string;
  swiftCode?: string;
  routingNumber?: string;
}

export interface LetterOfCredit {
  id: string;
  lcNumber: string;
  orderId: string;
  issueDate: Date;
  expiryDate: Date;
  amount: number;
  currency: string;
  bankName: string;
  advisingBank?: string;
  status: 'OPENED' | 'AMENDMENT' | 'UTILISED' | 'EXPIRED' | 'CANCELLED';
  terms?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface CashAgainstDocuments {
  id: string;
  cadNumber: string;
  orderId: string;
  documentDate: Date;
  amount: number;
  currency: string;
  bank: string;
  status: 'PENDING' | 'RELEASED' | 'CLEARED';
  releaseDate?: Date;
  createdAt: Date;
  updatedAt: Date;
}

export interface Document {
  id: string;
  documentNumber: string;
  orderId: string;
  documentType: string;
  fileName: string;
  fileUrl: string;
  fileSize: number;
  uploadedBy: string;
  uploadedAt: Date;
  expiryDate?: Date;
  status: 'ACTIVE' | 'EXPIRED' | 'ARCHIVED';
}

export interface Supplier {
  id: string;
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
  status: 'ACTIVE' | 'INACTIVE' | 'BLOCKED';
  taxId?: string;
  rating?: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface NonCommercialOrder {
  id: string;
  orderNumber: string;
  agreementId: string;
  donorId: string;
  donorName: string;
  status: 'DRAFT' | 'PENDING_APPROVAL' | 'APPROVED' | 'INSPECTION' | 'ACCEPTANCE' | 'COMPLETED' | 'CANCELLED';
  orderDate: Date;
  description: string;
  items: NonCommercialItem[];
  commitmentAmount: number;
  currency: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface NonCommercialItem {
  id: string;
  orderId: string;
  description: string;
  quantity: number;
  unit: string;
  estimatedValue: number;
}

export interface Donor {
  id: string;
  donorCode: string;
  name: string;
  email: string;
  phone: string;
  country: string;
  category: string;
  status: 'ACTIVE' | 'INACTIVE' | 'SUSPENDED';
  rating?: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface DashboardKPI {
  totalOrders: number;
  pendingOrders: number;
  completedOrders: number;
  totalRevenue: number;
  averageOrderValue: number;
  onTimeDelivery: number;
}

// Non-Commercial Workflow Types
export enum NonCommercialOrderStatus {
  DRAFT = 'DRAFT',
  PENDING_APPROVAL = 'PENDING_APPROVAL',
  APPROVED = 'APPROVED',
  INSPECTION = 'INSPECTION',
  ACCEPTANCE = 'ACCEPTANCE',
  COMPLETED = 'COMPLETED',
  CANCELLED = 'CANCELLED',
}

export interface NonCommercialAgreement {
  id: string;
  agreementNumber: string;
  donorId: string;
  donorName: string;
  startDate: Date;
  endDate: Date;
  totalCommitment: number;
  currency: string;
  status: 'ACTIVE' | 'EXPIRED' | 'SUSPENDED';
  terms: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface NonCommercialOrderNC {
  id: string;
  orderNumber: string;
  agreementId: string;
  agreementNumber: string;
  donorId: string;
  donorName: string;
  status: NonCommercialOrderStatus;
  orderDate: Date;
  description: string;
  items: NonCommercialItemNC[];
  estimatedValue: number;
  actualValue: number;
  currency: string;
  createdAt: Date;
  updatedAt: Date;
  approvedBy?: string;
  approvedDate?: Date;
}

export interface NonCommercialItemNC {
  id: string;
  orderId: string;
  description: string;
  quantity: number;
  unit: string;
  estimatedValue: number;
  actualValue: number;
}

export interface Inspection {
  id: string;
  inspectionNumber: string;
  orderId: string;
  inspectionDate: Date;
  inspector: string;
  status: 'SCHEDULED' | 'IN_PROGRESS' | 'COMPLETED' | 'FAILED';
  findings: string;
  passedItems: number;
  failedItems: number;
  notes: string;
  createdAt: Date;
}

export interface Acceptance {
  id: string;
  acceptanceNumber: string;
  orderId: string;
  acceptanceDate: Date;
  acceptedBy: string;
  status: 'PENDING' | 'ACCEPTED' | 'REJECTED' | 'PARTIAL';
  acceptedQuantity: number;
  rejectedQuantity: number;
  notes: string;
  createdAt: Date;
}

export interface Commitment {
  id: string;
  commitmentNumber: string;
  agreementId: string;
  amount: number;
  currency: string;
  commitmentDate: Date;
  dueDate: Date;
  status: 'PENDING' | 'FULFILLED' | 'OVERDUE' | 'CANCELLED';
  description: string;
  createdAt: Date;
}

export interface DonorProfile {
  id: string;
  donorCode: string;
  name: string;
  country: string;
  email: string;
  phone: string;
  website?: string;
  category: 'GOVERNMENT' | 'NGO' | 'INTERNATIONAL' | 'PRIVATE' | 'OTHER';
  status: 'ACTIVE' | 'INACTIVE' | 'SUSPENDED';
  totalCommitments: number;
  totalFulfilled: number;
  rating?: number;
  notes?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface FollowUp {
  id: string;
  followUpNumber: string;
  orderId: string;
  createdBy: string;
  createdDate: Date;
  dueDate: Date;
  status: 'OPEN' | 'IN_PROGRESS' | 'CLOSED' | 'OVERDUE';
  description: string;
  priority: 'LOW' | 'MEDIUM' | 'HIGH';
  notes?: string;
  completedDate?: Date;
}

export interface NonCommercialTimeline {
  id: string;
  orderId: string;
  eventType: string;
  eventDate: Date;
  description: string;
  status: string;
  details?: string;
  createdBy: string;
  createdAt: Date;
}

export interface NonCommercialException {
  id: string;
  exceptionNumber: string;
  orderId: string;
  exceptionType: string;
  severity: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
  status: 'OPEN' | 'INVESTIGATING' | 'RESOLVED' | 'CLOSED';
  description: string;
  resolution?: string;
  resolvedDate?: Date;
  createdAt: Date;
}

// Commercial Workflow Types
export enum CommercialOrderStatus {
  DRAFT = 'DRAFT',
  PENDING = 'PENDING',
  CONFIRMED = 'CONFIRMED',
  PROCESSING = 'PROCESSING',
  PARTIALLY_SHIPPED = 'PARTIALLY_SHIPPED',
  SHIPPED = 'SHIPPED',
  IN_TRANSIT = 'IN_TRANSIT',
  DELIVERED = 'DELIVERED',
  COMPLETED = 'COMPLETED',
  CANCELLED = 'CANCELLED',
  ON_HOLD = 'ON_HOLD',
}

export interface CommercialOrder {
  id: string;
  orderNumber: string;
  supplierId: string;
  supplierName: string;
  orderDate: Date;
  expectedDeliveryDate: Date;
  actualDeliveryDate?: Date;
  totalAmount: number;
  currency: string;
  description: string;
  status: CommercialOrderStatus;
  items: CommercialOrderItem[];
  paymentTerms?: string;
  incoterms?: string;
  createdAt: Date;
  updatedAt: Date;
  createdBy: string;
  updatedBy: string;
}

export interface CommercialOrderItem {
  id: string;
  orderId: string;
  description: string;
  hsCode?: string;
  quantity: number;
  unit: string;
  unitPrice: number;
  totalPrice: number;
  dutyRate?: number;
}

export interface Transport {
  id: string;
  transportNumber: string;
  shipmentId: string;
  carrier: string;
  transportMode: 'AIR' | 'SEA' | 'ROAD' | 'RAIL' | 'MULTIMODAL';
  departureDate: Date;
  arrivalDate: Date;
  origin: string;
  destination: string;
  weight: number;
  volume: number;
  status: 'PENDING' | 'IN_TRANSIT' | 'DELIVERED' | 'DELAYED' | 'CANCELLED';
  trackingNumber?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface Handover {
  id: string;
  handoverNumber: string;
  shipmentId: string;
  handoverDate: Date;
  handoverFrom: string;
  handoverTo: string;
  location: string;
  status: 'PENDING' | 'COMPLETED' | 'FAILED';
  receivedBy: string;
  notes?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface BankUndertaking {
  id: string;
  undertakingNumber: string;
  orderId: string;
  bankName: string;
  undertakingDate: Date;
  expiryDate: Date;
  amount: number;
  currency: string;
  beneficiary: string;
  status: 'ACTIVE' | 'EXPIRED' | 'CANCELLED' | 'CLAIMED';
  createdAt: Date;
  updatedAt: Date;
}

export interface BankImportPermit {
  id: string;
  permitNumber: string;
  orderId: string;
  bankName: string;
  permitDate: Date;
  expiryDate: Date;
  amount: number;
  currency: string;
  importBy: string;
  status: 'ACTIVE' | 'EXPIRED' | 'USED' | 'CANCELLED';
  createdAt: Date;
  updatedAt: Date;
}

export interface TelegraphicTransfer {
  id: string;
  ttNumber: string;
  orderId: string;
  paymentDate: Date;
  amount: number;
  currency: string;
  senderBank: string;
  receiverBank: string;
  beneficiary: string;
  referenceNumber?: string;
  status: 'PENDING' | 'INITIATED' | 'SENT' | 'RECEIVED' | 'FAILED' | 'CANCELLED';
  createdAt: Date;
  updatedAt: Date;
}

export interface ForeignCurrency {
  id: string;
  fxNumber: string;
  orderId: string;
  exchangeDate: Date;
  sourceCurrency: string;
  targetCurrency: string;
  amount: number;
  rate: number;
  convertedAmount: number;
  bank: string;
  status: 'PENDING' | 'EXECUTED' | 'SETTLED' | 'CANCELLED';
  createdAt: Date;
  updatedAt: Date;
}

export interface Role {
  id: string;
  roleCode: string;
  name: string;
  description: string;
  permissions: Permission[];
  status: 'ACTIVE' | 'INACTIVE';
  createdAt: Date;
  updatedAt: Date;
}

export interface Permission {
  id: string;
  code: string;
  name: string;
  description: string;
  category: string;
}

export interface SystemSettings {
  id: string;
  key: string;
  value: string;
  type: 'STRING' | 'NUMBER' | 'BOOLEAN' | 'JSON';
  category: string;
  description?: string;
  updatedAt: Date;
}

export interface Notification {
  id: string;
  type: string;
  title: string;
  message: string;
  recipientId: string;
  orderId?: string;
  status: 'UNREAD' | 'READ' | 'ARCHIVED';
  actionUrl?: string;
  createdAt: Date;
  readAt?: Date;
}

export interface ReportTemplate {
  id: string;
  name: string;
  description: string;
  type: 'ORDERS' | 'PAYMENTS' | 'CUSTOMS' | 'INVENTORY' | 'PERFORMANCE' | 'EXCEPTION';
  parameters?: Record<string, any>;
  format: 'PDF' | 'EXCEL' | 'CSV';
  createdAt: Date;
}

export interface AuditLogEntry {
  id: string;
  action: string;
  userId: string;
  userName: string;
  entityType: string;
  entityId: string;
  changes: Record<string, any>;
  timestamp: Date;
  ipAddress?: string;
}

export interface CommercialException {
  id: string;
  exceptionNumber: string;
  orderId: string;
  type: string;
  severity: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
  status: 'OPEN' | 'INVESTIGATING' | 'RESOLVED' | 'CLOSED';
  description: string;
  resolution?: string;
  resolvedBy?: string;
  resolvedDate?: Date;
  createdAt: Date;
  updatedAt: Date;
}

export interface CommercialTimeline {
  id: string;
  orderId: string;
  eventType: string;
  eventDate: Date;
  description: string;
  status: string;
  details?: string;
  createdBy: string;
  createdAt: Date;
}
