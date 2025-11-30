
export enum OrderStatus {
  PENDING = 'PENDING',
  APPROVED = 'APPROVED',
  SHIPPED = 'SHIPPED',
  DELIVERED = 'DELIVERED',
  CANCELLED = 'CANCELLED'
}

export enum PaymentStatus {
  UNPAID = 'UNPAID',
  PARTIAL = 'PARTIAL',
  PAID = 'PAID'
}

export enum PurchaseStatus {
  DRAFT = 'DRAFT',
  PENDING_APPROVAL_MANAGER = 'PENDING_APPROVAL_MANAGER',
  PENDING_APPROVAL_FINANCE = 'PENDING_APPROVAL_FINANCE',
  APPROVED = 'APPROVED',
  REJECTED = 'REJECTED',
  RECEIVED = 'RECEIVED',
  CANCELLED = 'CANCELLED'
}

export enum DeliveryStatus {
  PENDING = 'PENDING',
  PROCESSING = 'PROCESSING',
  IN_TRANSIT = 'IN_TRANSIT',
  DELIVERED = 'DELIVERED',
  RETURNED = 'RETURNED',
  FAILED = 'FAILED'
}

export enum WarehouseTaskType {
  INBOUND_RECEIVE = 'INBOUND_RECEIVE',
  OUTBOUND_PICK = 'OUTBOUND_PICK',
  QC_INSPECT = 'QC_INSPECT',
  STOCK_COUNT = 'STOCK_COUNT'
}

export interface Product {
  id: string;
  name: string;
  sku: string;
  category: string;
  stock: number;
  price: number;
  minStock: number;
  description?: string;
  specifications?: Record<string, string>;
  supplierId?: string;
}

export interface Customer {
  id: string;
  name: string;
  email: string;
  phone?: string;
  address: string;
  status: 'ACTIVE' | 'INACTIVE';
  joinDate?: string;
}

export interface Supplier {
  id: string;
  name: string;
  email: string;
  contactPerson: string;
  phone?: string;
  address?: string;
  status: 'ACTIVE' | 'INACTIVE';
}

export interface SalesOrder {
  id: string;
  customerId: string;
  customerName: string;
  salesRep: string; // New Field
  date: string;
  status: OrderStatus;
  items: SalesOrderItem[];
  total: number;
  paymentStatus: PaymentStatus;
}

export interface SalesOrderItem {
  productId: string;
  productName: string;
  quantity: number;
  price: number;
}

export interface ReturnOrder {
  id: string;
  orderId: string;
  customerName: string;
  date: string;
  status: 'PENDING' | 'APPROVED' | 'REFUNDED' | 'REJECTED';
  reason: string;
  amount: number;
}

export interface PurchaseOrder {
  id: string;
  supplierId: string;
  supplierName: string;
  date: string;
  status: PurchaseStatus;
  items: PurchaseOrderItem[];
  total: number;
}

export interface PurchaseOrderItem {
  productId: string;
  productName: string;
  quantity: number;
  unitCost: number;
}

export interface GLAccount {
  code: string;
  name: string;
  category: 'ASSET' | 'LIABILITY' | 'EQUITY' | 'REVENUE' | 'EXPENSE';
}

export interface GLEntry {
  id: string;
  transId: string;
  date: string;
  accountCode: string;
  debit: number;
  credit: number;
  description: string;
  referenceId?: string;
}

export interface DeliveryOrder {
  id: string;
  soId: string; // Reference to Sales Order
  customerName: string;
  destination: string;
  status: DeliveryStatus;
  courier: string; // Internal Fleet or 3PL
  trackingNumber?: string;
  driverName?: string;
  driverPhone?: string;
  estimatedArrival: string;
  timeline: { status: DeliveryStatus; timestamp: string; note?: string }[];
}

export interface Driver {
  id: string;
  name: string;
  phone: string;
  status: 'AVAILABLE' | 'ON_ROUTE' | 'OFF_DUTY';
  vehicleType: string;
  licensePlate: string;
  currentLocation?: string;
  rating: number;
  totalTrips: number;
  avatar?: string;
}

export interface WarehouseTask {
  id: string;
  type: WarehouseTaskType;
  referenceId: string; // PO ID for Inbound, SO ID for Outbound
  status: 'PENDING' | 'IN_PROGRESS' | 'COMPLETED' | 'FAILED';
  priority: 'HIGH' | 'MEDIUM' | 'LOW';
  assignee?: string;
  description: string;
  date: string;
  items?: { productName: string; qty: number; sku: string }[];
}

export interface KPIMetric {
  label: string;
  value: string;
  change: string; // e.g. "+12%"
  isPositive: boolean;
  icon: 'currency' | 'box' | 'truck' | 'users';
}

export interface NotificationItem {
  id: string;
  title: string;
  message: string;
  timestamp: string;
  type: 'info' | 'success' | 'warning' | 'error';
  read: boolean;
}

export interface UserAccount {
  id: string;
  name: string;
  email: string;
  roleId: string;
  roleName: string;
  status: 'ACTIVE' | 'INACTIVE';
  lastLogin: string;
  avatar?: string;
}

export interface RoleDefinition {
  id: string;
  name: string;
  color: 'cyan' | 'purple' | 'green' | 'pink' | 'yellow';
  permissions: string[];
}

// Backend Response format
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
}
