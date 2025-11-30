
import { Home, ShoppingCart, Archive, Truck, DollarSign, Settings, Activity, ShoppingBag, Users } from 'lucide-react';
import { PurchaseStatus, Supplier, GLAccount, GLEntry, DeliveryOrder, DeliveryStatus, NotificationItem, UserAccount, RoleDefinition, Driver, WarehouseTask, WarehouseTaskType, SalesOrder, OrderStatus, PaymentStatus, Customer, ReturnOrder } from './types';

export const APP_NAME = "KIRATAMA ERP";
export const APP_VERSION = "v2.0.Enterprise";

export const NAVIGATION_ITEMS = [
  { id: 'dashboard', label: 'Dashboard', icon: Home },
  { id: 'sales', label: 'Sales & Dist', icon: ShoppingCart },
  { id: 'purchasing', label: 'Purchasing', icon: ShoppingBag },
  { id: 'suppliers', label: 'Suppliers', icon: Users },
  { id: 'inventory', label: 'Inventory', icon: Archive },
  { id: 'wms', label: 'Warehouse', icon: Activity },
  { id: 'logistics', label: 'Logistics', icon: Truck },
  { id: 'finance', label: 'Finance', icon: DollarSign },
  { id: 'settings', label: 'Settings', icon: Settings },
];

export const MOCK_NOTIFICATIONS: NotificationItem[] = [
  { 
    id: 'n1', 
    title: 'PO Approved', 
    message: 'Purchase Order PO-2024-101 has been fully approved by Finance.', 
    timestamp: '10 mins ago', 
    type: 'success', 
    read: false 
  },
  { 
    id: 'n2', 
    title: 'Low Stock Alert', 
    message: 'Quantum Processor X1 inventory is below minimum threshold (20 units).', 
    timestamp: '1 hour ago', 
    type: 'warning', 
    read: false 
  },
  { 
    id: 'n3', 
    title: 'New Login Detected', 
    message: 'New sign-in detected from Mac OS, Jakarta.', 
    timestamp: '2 hours ago', 
    type: 'info', 
    read: true 
  },
  { 
    id: 'n4', 
    title: 'Delivery Delayed', 
    message: 'Shipment DO-8822 is delayed due to traffic conditions.', 
    timestamp: '3 hours ago', 
    type: 'error', 
    read: true 
  },
  { 
    id: 'n5', 
    title: 'System Update', 
    message: 'KiratamaERP v2.1 scheduled maintenance for tonight at 02:00 AM.', 
    timestamp: '5 hours ago', 
    type: 'info', 
    read: true 
  },
];

export const MOCK_USER_PROFILE = {
  name: "Admin User",
  email: "admin@kiratama.com",
  role: "Super Administrator",
  department: "IT & Operations",
  avatar: "AD",
  bio: "Senior administrator managing system configuration and user roles.",
  preferences: {
    notifications: {
      email: true,
      push: true,
      slack: false
    },
    theme: 'dark',
    language: 'en-US'
  }
};

export const MOCK_ROLES_DEF: RoleDefinition[] = [
  { id: 'ADMIN', name: 'Super Admin', color: 'purple', permissions: ['ALL_ACCESS'] },
  { id: 'MANAGER', name: 'Purchasing Manager', color: 'cyan', permissions: ['PO_CREATE', 'PO_APPROVE_LEVEL_1', 'SUPPLIER_MANAGE'] },
  { id: 'FINANCE', name: 'Finance Head', color: 'green', permissions: ['PO_APPROVE_LEVEL_2', 'GL_VIEW', 'GL_POST', 'PAYMENTS'] },
  { id: 'WAREHOUSE', name: 'Warehouse Staff', color: 'yellow', permissions: ['INVENTORY_VIEW', 'STOCK_MOVE', 'DO_DISPATCH'] },
  { id: 'SALES', name: 'Sales Executive', color: 'pink', permissions: ['SO_CREATE', 'CUSTOMER_VIEW'] },
];

export const MOCK_USERS_LIST: UserAccount[] = [
  { id: 'U1', name: 'Admin User', email: 'admin@kiratama.com', roleId: 'ADMIN', roleName: 'Super Admin', status: 'ACTIVE', lastLogin: 'Just now', avatar: 'AD' },
  { id: 'U2', name: 'Sarah Connor', email: 'sarah@kiratama.com', roleId: 'MANAGER', roleName: 'Purchasing Manager', status: 'ACTIVE', lastLogin: '2 hours ago', avatar: 'SC' },
  { id: 'U3', name: 'Alex Murphy', email: 'alex@kiratama.com', roleId: 'FINANCE', roleName: 'Finance Head', status: 'ACTIVE', lastLogin: '1 day ago', avatar: 'AM' },
  { id: 'U4', name: 'Rico Drill', email: 'rico@kiratama.com', roleId: 'WAREHOUSE', roleName: 'Warehouse Staff', status: 'INACTIVE', lastLogin: '5 days ago', avatar: 'RD' },
  { id: 'U5', name: 'Natasha Romanoff', email: 'natasha@kiratama.com', roleId: 'SALES', roleName: 'Sales Executive', status: 'ACTIVE', lastLogin: '30 mins ago', avatar: 'NR' },
  { id: 'U6', name: 'Tony Stark', email: 'tony@kiratama.com', roleId: 'SALES', roleName: 'Sales Executive', status: 'ACTIVE', lastLogin: '1 hour ago', avatar: 'TS' },
];

export const MOCK_DRIVERS: Driver[] = [
  { 
    id: 'D01', 
    name: 'Alex Murphy', 
    phone: '+62-811-0000-111', 
    status: 'ON_ROUTE', 
    vehicleType: 'Logistics Van', 
    licensePlate: 'B 1234 XY', 
    currentLocation: 'Sector 7 District', 
    rating: 4.8, 
    totalTrips: 154,
    avatar: 'AM'
  },
  { 
    id: 'D02', 
    name: 'Rick Deckard', 
    phone: '+62-811-9999-000', 
    status: 'AVAILABLE', 
    vehicleType: 'Heavy Truck', 
    licensePlate: 'B 9999 ZZ', 
    currentLocation: 'HQ Warehouse', 
    rating: 4.9, 
    totalTrips: 312,
    avatar: 'RD'
  },
  { 
    id: 'D03', 
    name: 'Imperator Furiosa', 
    phone: '+62-811-5555-555', 
    status: 'OFF_DUTY', 
    vehicleType: 'War Rig (Trailer)', 
    licensePlate: 'B 6666 WW', 
    currentLocation: 'N/A', 
    rating: 5.0, 
    totalTrips: 89,
    avatar: 'IF'
  },
  { 
    id: 'D04', 
    name: 'Driver X', 
    phone: '+62-812-3333-444', 
    status: 'AVAILABLE', 
    vehicleType: 'Motorcycle Courier', 
    licensePlate: 'B 4444 XX', 
    currentLocation: 'HQ Warehouse', 
    rating: 4.5, 
    totalTrips: 42,
    avatar: 'DX'
  }
];

export const MOCK_PRODUCTS = [
  { 
    id: 'P001', 
    name: 'Quantum Processor X1', 
    sku: 'QP-X1', 
    category: 'Electronics', 
    stock: 124, 
    price: 4500000, 
    minStock: 20,
    supplierId: 'S01',
    description: "High-performance quantum computing core designed for parallel processing tasks. Features 128-qubit architecture with error correction.",
    specifications: {
      "Architecture": "128-Qubit",
      "Clock Speed": "4.2 GHz",
      "Power Consumption": "120W",
      "Thermal Design": "Liquid Nitrogen Compatible"
    }
  },
  { 
    id: 'P002', 
    name: 'Neon Filament', 
    sku: 'NF-02', 
    category: 'Raw Material', 
    stock: 5000, 
    price: 15000, 
    minStock: 1000,
    supplierId: 'S02',
    description: "Industrial grade neon-infused filament for high-visibility cyber signage and aesthetic lighting solutions.",
    specifications: {
      "Material": "Polycarbonate-Neon Blend",
      "Diameter": "1.75mm",
      "Lumens": "800 lm/m",
      "Durability": "IP67 Rated"
    }
  },
  { 
    id: 'P003', 
    name: 'Cyberdeck Chassis', 
    sku: 'CD-99', 
    category: 'Hardware', 
    stock: 12, 
    price: 1200000, 
    minStock: 15,
    supplierId: 'S01',
    description: "Ruggedized aluminum alloy chassis for custom cyberdeck builds. Includes built-in mechanical keyboard mounting points.",
    specifications: {
      "Material": "Anodized Aluminum 6061",
      "Form Factor": "Portable Hacking Unit",
      "Weight": "1.2 kg",
      "Ports": "4x USB-C, 1x HDMI"
    }
  },
  { 
    id: 'P004', 
    name: 'Holographic Emitter', 
    sku: 'HE-77', 
    category: 'Display', 
    stock: 45, 
    price: 3200000, 
    minStock: 10,
    supplierId: 'S02',
    description: "Compact projection unit capable of rendering 3D interactive holograms in mid-air.",
    specifications: {
      "Resolution": "4K Volumetric",
      "Range": "2.5 Meters",
      "Response Time": "1ms",
      "Connectivity": "Wireless 6E"
    }
  },
  { 
    id: 'P005', 
    name: 'Neural Link Interface', 
    sku: 'NL-01', 
    category: 'Medical', 
    stock: 8, 
    price: 15000000, 
    minStock: 5,
    supplierId: 'S01',
    description: "Direct brain-computer interface module for seamless data transmission between biological and digital systems.",
    specifications: {
      "Bandwidth": "100 Gbps",
      "Latency": "<0.5ms",
      "Compatibility": "Cortex-V4 Standard",
      "Safety": "FDA Approved Class III"
    }
  },
];

export const MOCK_ORDERS: SalesOrder[] = [
  { 
    id: 'SO-2024-001', 
    customerId: 'C01', 
    customerName: 'Cyberdyne Systems', 
    salesRep: 'Natasha Romanoff',
    date: '2024-05-20', 
    status: OrderStatus.DELIVERED, 
    total: 45000000, 
    paymentStatus: PaymentStatus.PAID,
    items: [
      { productId: 'P001', productName: 'Quantum Processor X1', quantity: 10, price: 4500000 }
    ]
  },
  { 
    id: 'SO-2024-002', 
    customerId: 'C02', 
    customerName: 'Tyrell Corp', 
    salesRep: 'Tony Stark',
    date: '2024-05-21', 
    status: OrderStatus.SHIPPED, 
    total: 12500000, 
    paymentStatus: PaymentStatus.PARTIAL,
    items: [
      { productId: 'P003', productName: 'Cyberdeck Chassis', quantity: 5, price: 1200000 },
      { productId: 'P004', productName: 'Holographic Emitter', quantity: 2, price: 3200000 },
      { productId: 'P002', productName: 'Neon Filament', quantity: 10, price: 10000 } // approx
    ]
  },
  { 
    id: 'SO-2024-003', 
    customerId: 'C03', 
    customerName: 'Wayne Ent', 
    salesRep: 'Natasha Romanoff',
    date: '2024-05-22', 
    status: OrderStatus.PENDING, 
    total: 8500000, 
    paymentStatus: PaymentStatus.UNPAID,
    items: [
      { productId: 'P002', productName: 'Neon Filament', quantity: 500, price: 15000 },
      { productId: 'P002', productName: 'Neon Filament (Blue)', quantity: 66, price: 15000 } // approx
    ]
  },
  { 
    id: 'SO-2024-004', 
    customerId: 'C04', 
    customerName: 'Stark Ind', 
    salesRep: 'Tony Stark',
    date: '2024-05-23', 
    status: OrderStatus.APPROVED, 
    total: 92000000, 
    paymentStatus: PaymentStatus.PAID,
    items: [
       { productId: 'P001', productName: 'Quantum Processor X1', quantity: 20, price: 4500000 },
       { productId: 'P003', productName: 'Cyberdeck Chassis', quantity: 1, price: 1200000 }
    ]
  },
];

export const MOCK_CUSTOMERS: Customer[] = [
  { id: 'C01', name: 'Cyberdyne Systems', email: 'procurement@cyberdyne.net', phone: '+1-555-0199', address: '101 Tech Blvd, Sector 7', status: 'ACTIVE', joinDate: '2023-01-15' },
  { id: 'C02', name: 'Tyrell Corp', email: 'nexus@tyrell.com', phone: '+1-555-0288', address: 'Ziggurat Tower, Level 400', status: 'ACTIVE', joinDate: '2023-03-22' },
  { id: 'C03', name: 'Wayne Enterprises', email: 'fox@wayne.com', phone: '+1-555-0377', address: 'Wayne Tower, Gotham', status: 'ACTIVE', joinDate: '2022-11-05' },
  { id: 'C04', name: 'Stark Industries', email: 'tony@stark.com', phone: '+1-555-0466', address: 'Malibu Point 10880', status: 'INACTIVE', joinDate: '2024-01-10' },
];

export const MOCK_RETURNS: ReturnOrder[] = [
  { id: 'RMA-001', orderId: 'SO-2024-001', customerName: 'Cyberdyne Systems', date: '2024-05-25', status: 'PENDING', reason: 'Defective Quantum Core', amount: 4500000 },
  { id: 'RMA-002', orderId: 'SO-2024-002', customerName: 'Tyrell Corp', date: '2024-05-26', status: 'APPROVED', reason: 'Wrong specs delivered', amount: 1200000 },
];

export const MOCK_SUPPLIERS: Supplier[] = [
  { id: 'S01', name: 'Global Foundries', email: 'supply@global.com', contactPerson: 'John Silicon', phone: '+1-555-0101', address: '12 Silicon Valley Dr.', status: 'ACTIVE' },
  { id: 'S02', name: 'NanoTech Supply', email: 'sales@nano.com', contactPerson: 'Sarah Spark', phone: '+1-555-0102', address: '88 Quantum Ave.', status: 'ACTIVE' },
  { id: 'S03', name: 'Off-World Mining Corp', email: 'ops@offworld.com', contactPerson: 'Rico Drill', phone: '+1-555-0103', address: 'Mars Colony Base 4', status: 'INACTIVE' },
];

export const MOCK_PURCHASE_ORDERS = [
  { id: 'PO-2024-101', supplierId: 'S01', supplierName: 'Global Foundries', date: '2024-05-24', status: PurchaseStatus.APPROVED, total: 150000000, items: [] },
  { id: 'PO-2024-102', supplierId: 'S03', supplierName: 'Off-World Mining Corp', date: '2024-05-25', status: PurchaseStatus.PENDING_APPROVAL_MANAGER, total: 45000000, items: [] },
  { id: 'PO-2024-103', supplierId: 'S02', supplierName: 'NanoTech Supply', date: '2024-05-26', status: PurchaseStatus.PENDING_APPROVAL_FINANCE, total: 2200000, items: [] },
];

export const MOCK_ACCOUNTS: GLAccount[] = [
  { code: '1000', name: 'Cash on Hand', category: 'ASSET' },
  { code: '1100', name: 'Accounts Receivable', category: 'ASSET' },
  { code: '1200', name: 'Inventory', category: 'ASSET' },
  { code: '2000', name: 'Accounts Payable', category: 'LIABILITY' },
  { code: '3000', name: 'Owner Equity', category: 'EQUITY' },
  { code: '4000', name: 'Sales Revenue', category: 'REVENUE' },
  { code: '5000', name: 'Cost of Goods Sold', category: 'EXPENSE' },
  { code: '5100', name: 'Operational Expenses', category: 'EXPENSE' },
];

export const MOCK_GL_ENTRIES: GLEntry[] = [
  { id: 'GL-001', transId: 'TR-1001', date: '2024-05-01', accountCode: '1000', debit: 50000000, credit: 0, description: 'Initial Capital Injection' },
  { id: 'GL-002', transId: 'TR-1001', date: '2024-05-01', accountCode: '3000', debit: 0, credit: 50000000, description: 'Initial Capital Injection' },
  { id: 'GL-003', transId: 'TR-1002', date: '2024-05-05', accountCode: '4000', debit: 0, credit: 12000000, description: 'Sales Revenue Invoice #001' },
  { id: 'GL-004', transId: 'TR-1002', date: '2024-05-05', accountCode: '1100', debit: 12000000, credit: 0, description: 'Sales Revenue Invoice #001' },
  { id: 'GL-005', transId: 'TR-1003', date: '2024-05-10', accountCode: '5100', debit: 2500000, credit: 0, description: 'Office Rent Payment' },
  { id: 'GL-006', transId: 'TR-1003', date: '2024-05-10', accountCode: '1000', debit: 0, credit: 2500000, description: 'Office Rent Payment' },
];

export const MOCK_DELIVERIES: DeliveryOrder[] = [
  {
    id: 'DO-8821',
    soId: 'SO-2024-001',
    customerName: 'Cyberdyne Systems',
    destination: '101 Tech Blvd, Sector 7',
    status: DeliveryStatus.DELIVERED,
    courier: 'Internal Fleet',
    trackingNumber: 'TRK-992100',
    driverName: 'Alex Murphy',
    driverPhone: '+62-811-0000-111',
    estimatedArrival: '2024-05-25',
    timeline: [
      { status: DeliveryStatus.PENDING, timestamp: '2024-05-24 08:00', note: 'Order processed' },
      { status: DeliveryStatus.PROCESSING, timestamp: '2024-05-24 09:30', note: 'Picked up from Warehouse A' },
      { status: DeliveryStatus.IN_TRANSIT, timestamp: '2024-05-24 10:15', note: 'En route to Sector 7' },
      { status: DeliveryStatus.DELIVERED, timestamp: '2024-05-24 14:20', note: 'Received by Sarah Connor' },
    ]
  },
  {
    id: 'DO-8822',
    soId: 'SO-2024-002',
    customerName: 'Tyrell Corp',
    destination: 'Ziggurat Tower, Level 400',
    status: DeliveryStatus.IN_TRANSIT,
    courier: 'FastTrack Logistics',
    trackingNumber: 'FT-2231-X',
    driverName: 'Deckard',
    driverPhone: '+62-811-9999-000',
    estimatedArrival: '2024-05-27',
    timeline: [
      { status: DeliveryStatus.PENDING, timestamp: '2024-05-25 10:00', note: 'Order processed' },
      { status: DeliveryStatus.PROCESSING, timestamp: '2024-05-25 13:00', note: 'Handed over to 3PL' },
      { status: DeliveryStatus.IN_TRANSIT, timestamp: '2024-05-26 09:00', note: 'Departed distribution hub' },
    ]
  },
  {
    id: 'DO-8823',
    soId: 'SO-2024-004',
    customerName: 'Stark Ind',
    destination: 'Malibu Point 10880',
    status: DeliveryStatus.PENDING,
    courier: 'Internal Fleet',
    estimatedArrival: '2024-05-29',
    timeline: [
      { status: DeliveryStatus.PENDING, timestamp: '2024-05-26 15:00', note: 'Awaiting dispatch' },
    ]
  }
];

export const MOCK_WAREHOUSE_TASKS: WarehouseTask[] = [
  {
    id: 'TSK-1001',
    type: WarehouseTaskType.INBOUND_RECEIVE,
    referenceId: 'PO-2024-101',
    status: 'PENDING',
    priority: 'HIGH',
    assignee: 'Rico Drill',
    description: 'Receive 50 units of Quantum Processor X1 from Global Foundries',
    date: '2024-05-27',
    items: [
      { productName: 'Quantum Processor X1', qty: 50, sku: 'QP-X1' }
    ]
  },
  {
    id: 'TSK-1002',
    type: WarehouseTaskType.OUTBOUND_PICK,
    referenceId: 'SO-2024-004',
    status: 'IN_PROGRESS',
    priority: 'HIGH',
    assignee: 'Warehouse Bot',
    description: 'Pick items for Stark Ind order',
    date: '2024-05-27',
    items: [
      { productName: 'Cyberdeck Chassis', qty: 5, sku: 'CD-99' },
      { productName: 'Neon Filament', qty: 200, sku: 'NF-02' }
    ]
  },
  {
    id: 'TSK-1003',
    type: WarehouseTaskType.QC_INSPECT,
    referenceId: 'GR-889',
    status: 'PENDING',
    priority: 'MEDIUM',
    assignee: 'Unassigned',
    description: 'Inspect batch of Neon Filaments for color consistency',
    date: '2024-05-28'
  }
];
