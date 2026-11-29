"use client";

import React, { useState, useMemo, useEffect, useCallback } from "react";
import { useAuth } from "../../context/AuthContext";
import {
  History,
  Search,
  Filter,
  Download,
  Printer,
  Plus,
  RefreshCw,
  Clock,
  CheckCircle2,
  AlertTriangle,
  XCircle,
  Eye,
  Layers,
  Copy,
  Check,
  RotateCcw,
  FileSpreadsheet,
  ShieldCheck,
  FileText,
  X,
  PackageCheck,
  Edit3,
  Truck,
  User,
  MapPin,
  Calendar,
  ArrowUpRight,
  Sparkles,
  CreditCard,
  DollarSign,
  ArrowDownLeft,
  KeyRound,
  ChevronDown,
  ReceiptText,
} from "lucide-react";
import { useOrders } from "../../context/OrderContext";

// ─────────────────────────────────────────────────────────────────────────────
// TYPES & DATA STRUCTURES FOR 4 HISTORY PILLARS
// ─────────────────────────────────────────────────────────────────────────────

export type HistoryPillar =
  | "orders"
  | "transactions"
  | "deliveries"
  | "audit_logs"
  | "all";

export type OrderStatusType =
  | "Completed"
  | "Preparing"
  | "On the Way"
  | "Pending"
  | "Cancelled";

export type PaymentMethodType =
  | "ABA PAY (KHQR)"
  | "Wing Bank KHQR"
  | "ACLEDA KHQR"
  | "Visa / Mastercard"
  | "Cash on Delivery (COD)"
  | "Cash USD";

export type PaymentStatusType = "Paid" | "Pending" | "Refunded" | "Failed";

export type DeliveryStatusType =
  | "Delivered"
  | "In Transit"
  | "Dispatched"
  | "Failed / Returned";

export type AuditCategoryType =
  | "menu_update"
  | "order_approval"
  | "login_session"
  | "inventory_audit";

export interface OrderDishItem {
  name: string;
  quantity: number;
  price: number;
  notes?: string;
}

// 1. Order History Item
export interface OrderHistoryRecord {
  id: string; // #ORD-2026-1052
  customerName: string;
  customerPhone?: string;
  customerAddress?: string;
  orderType: "Dine-in" | "Takeaway" | "Online Delivery";
  items: OrderDishItem[];
  totalPrice: number;
  status: OrderStatusType;
  timestamp: string;
  rawTime: number;
  tableNumber?: string;
  paymentMethod: PaymentMethodType;
  paymentStatus: PaymentStatusType;
  notes?: string;
}

// 2. Transaction & Payment History Item
export interface TransactionRecord {
  transactionId: string; // TXN-ABA-8821
  orderId: string; // #ORD-2026-1052
  customerName: string;
  amount: number;
  paymentMethod: PaymentMethodType;
  paymentStatus: PaymentStatusType;
  gatewayFee?: number;
  settlementStatus: "Settled" | "Pending" | "Reversed";
  timestamp: string;
  rawTime: number;
  refundDetails?: {
    refundAmount: number;
    reason: string;
    approvedBy: string;
    refundMethod: string;
    reversalTimestamp: string;
  };
}

// 3. Delivery / Rider History Item
export interface DeliveryRecord {
  deliveryId: string; // DEL-2026-901
  orderId: string; // #ORD-2026-1050
  riderName: string;
  riderPhone?: string;
  riderVehicle?: string;
  fleetProvider: "TastyByte Internal Fleet" | "GrabExpress" | "Foodpanda";
  customerName: string;
  customerPhone: string;
  deliveryAddress: string;
  dispatchTime: string;
  completionTime?: string;
  transitDuration: string; // "22 mins"
  deliveryStatus: DeliveryStatusType;
  rawTime: number;
  trackingPin?: string;
  liveCoordinates?: string;
}

// 4. Staff Activity / Audit Log Item
export interface AuditLogRecord {
  logId: string; // AUD-MENU-101
  category: AuditCategoryType;
  title: string;
  description: string;
  staffName: string;
  staffRole: string;
  entityAffected: string;
  actionTaken: string;
  timestamp: string;
  rawTime: number;
  ipOrTerminal: string;
  severity: "normal" | "important" | "critical";
  notes?: string;
}

interface HistoryTabProps {
  searchFilter?: string;
  onSelectOrder?: (order: any) => void;
  onNavigateTab?: (tab: any) => void;
  onClearSearch?: () => void;
}

// ─────────────────────────────────────────────────────────────────────────────
// SEED RECORDS
// ─────────────────────────────────────────────────────────────────────────────

const SEED_ORDERS: OrderHistoryRecord[] = [
  {
    id: "#ORD-2026-1052",
    customerName: "Michael Chang",
    customerPhone: "+855 12 888 999",
    customerAddress: "Table 03 (Indoor Dining)",
    orderType: "Dine-in",
    items: [
      { name: "Smoked Chipotle Wagyu Burger", quantity: 2, price: 16.5 },
      { name: "Truffle Parmesan Fries", quantity: 2, price: 7.5 },
      { name: "Signature Brown Sugar Boba", quantity: 2, price: 5.0 },
    ],
    totalPrice: 58.0,
    status: "Completed",
    timestamp: "Oct 29, 2026 • 03:25 PM",
    rawTime: Date.now() - 1000 * 60 * 15,
    tableNumber: "Table 03",
    paymentMethod: "ABA PAY (KHQR)",
    paymentStatus: "Paid",
    notes: "Flawless dine-in service, prepared in 11 minutes.",
  },
  {
    id: "#ORD-2026-1050",
    customerName: "Emily Watson",
    customerPhone: "+855 78 554 433",
    customerAddress: "Villa 12, St 51, BKK1, Phnom Penh",
    orderType: "Online Delivery",
    items: [
      { name: "Quattro Formaggi Riserva Pizza", quantity: 2, price: 19.5 },
      { name: "Crispy Calamari Fritti", quantity: 1, price: 14.0 },
      { name: "Italian San Pellegrino Blood Orange", quantity: 3, price: 4.5 },
    ],
    totalPrice: 72.5,
    status: "Completed",
    timestamp: "Oct 29, 2026 • 02:40 PM",
    rawTime: Date.now() - 1000 * 60 * 45,
    paymentMethod: "Visa / Mastercard",
    paymentStatus: "Paid",
    notes: "Hot delivery bag sealed with tamper-proof security tape.",
  },
  {
    id: "#ORD-2026-1049",
    customerName: "Jessica Chen",
    customerPhone: "+855 89 223 344",
    customerAddress: "House 10, BKK2, Phnom Penh",
    orderType: "Online Delivery",
    items: [
      { name: "Quattro Formaggi Riserva Pizza", quantity: 1, price: 19.5 },
      { name: "Crispy Fried Enoki Mushrooms", quantity: 1, price: 5.0 },
    ],
    totalPrice: 24.5,
    status: "On the Way",
    timestamp: "Oct 29, 2026 • 03:10 PM",
    rawTime: Date.now() - 1000 * 60 * 25,
    paymentMethod: "Cash on Delivery (COD)",
    paymentStatus: "Pending",
    notes: "Substituted Pepperoni with Quattro Formaggi with customer WhatsApp approval.",
  },
  {
    id: "#ORD-2026-1048",
    customerName: "Dara & Sreyneang",
    customerPhone: "+855 93 456 789",
    customerAddress: "Table 12 (VIP Hall)",
    orderType: "Dine-in",
    items: [
      { name: "Seafood Tom Yum Hotpot Set (Large)", quantity: 1, price: 64.0 },
      { name: "Handmade Shrimp Paste Dumplings", quantity: 2, price: 7.0 },
      { name: "Crispy Fried Enoki Mushrooms", quantity: 2, price: 5.0 },
    ],
    totalPrice: 88.0,
    status: "Completed",
    timestamp: "Oct 29, 2026 • 01:45 PM",
    rawTime: Date.now() - 1000 * 60 * 105,
    tableNumber: "Table 12",
    paymentMethod: "Wing Bank KHQR",
    paymentStatus: "Paid",
    notes: "VIP service served strictly on schedule.",
  },
  {
    id: "#ORD-2026-1046",
    customerName: "David Kim",
    customerPhone: "+855 77 443 322",
    customerAddress: "Takeaway Counter #1",
    orderType: "Takeaway",
    items: [
      { name: "Truffle Burrata Margherita", quantity: 1, price: 18.5 },
      { name: "Truffle Parmesan Fries", quantity: 1, price: 8.5 },
    ],
    totalPrice: 27.0,
    status: "Completed",
    timestamp: "Oct 29, 2026 • 01:25 PM",
    rawTime: Date.now() - 1000 * 60 * 127,
    paymentMethod: "Cash USD",
    paymentStatus: "Paid",
    notes: "Customer added extra Truffle Fries via phone prior to pickup.",
  },
  {
    id: "#ORD-2026-1045",
    customerName: "Lina Heng",
    customerPhone: "+855 12 555 777",
    customerAddress: "House 28, St 360, BKK1",
    orderType: "Online Delivery",
    items: [
      { name: "Cashew Fried Rice", quantity: 2, price: 7.0 },
      { name: "Fresh Lime Juice", quantity: 2, price: 2.5 },
    ],
    totalPrice: 19.0,
    status: "Preparing",
    timestamp: "Oct 29, 2026 • 03:20 PM",
    rawTime: Date.now() - 1000 * 60 * 12,
    paymentMethod: "ABA PAY (KHQR)",
    paymentStatus: "Paid",
    notes: "Kitchen preparing at Station B. Extra roasted cashews requested.",
  },
  {
    id: "#ORD-2026-1044",
    customerName: "Rathana Keo",
    customerPhone: "+855 15 445 566",
    customerAddress: "Tower 2, Olympia City, Phnom Penh",
    orderType: "Online Delivery",
    items: [
      { name: "Smoked Chipotle Wagyu Burger", quantity: 1, price: 16.5 },
      { name: "Quattro Formaggi Riserva", quantity: 1, price: 19.5 },
      { name: "Delivery Express Fee", quantity: 1, price: 11.5 },
    ],
    totalPrice: 47.5,
    status: "Cancelled",
    timestamp: "Oct 29, 2026 • 11:50 AM",
    rawTime: Date.now() - 1000 * 60 * 220,
    paymentMethod: "ABA PAY (KHQR)",
    paymentStatus: "Refunded",
    notes: "Customer unreachable after 3 delivery attempts. Full ABA instant refund issued.",
  },
  {
    id: "#ORD-2026-1043",
    customerName: "Kanha Pich",
    customerPhone: "+855 10 998 877",
    customerAddress: "Takeaway Pickup Shelf A",
    orderType: "Takeaway",
    items: [
      { name: "Truffle Burrata Margherita", quantity: 2, price: 18.5 },
      { name: "Pepperoni Diavola Crisp", quantity: 1, price: 17.0 },
      { name: "Garlic Butter Dip Sauce", quantity: 3, price: 0.5 },
    ],
    totalPrice: 55.5,
    status: "Completed",
    timestamp: "Oct 29, 2026 • 12:05 PM",
    rawTime: Date.now() - 1000 * 60 * 205,
    paymentMethod: "Cash USD",
    paymentStatus: "Paid",
    notes: "Customer picked up 2 mins after chime buzzer sounded.",
  },
  {
    id: "#ORD-2026-1041",
    customerName: "Chamroeun Vong",
    customerPhone: "+855 11 234 567",
    customerAddress: "Building 45, St 214, Daun Penh",
    orderType: "Online Delivery",
    items: [
      { name: "Special Phnom Penh Kuyteav", quantity: 2, price: 8.0 },
      { name: "Traditional Iced Coffee with Milk", quantity: 2, price: 2.75 },
    ],
    totalPrice: 21.5,
    status: "Pending",
    timestamp: "Oct 29, 2026 • 03:30 PM",
    rawTime: Date.now() - 1000 * 60 * 5,
    paymentMethod: "ACLEDA KHQR",
    paymentStatus: "Pending",
    notes: "Order placed on mobile storefront. Awaiting store confirmation.",
  },
];

const SEED_TRANSACTIONS: TransactionRecord[] = [
  {
    transactionId: "TXN-ABA-8821",
    orderId: "#ORD-2026-1052",
    customerName: "Michael Chang",
    amount: 58.0,
    paymentMethod: "ABA PAY (KHQR)",
    paymentStatus: "Paid",
    gatewayFee: 0.0,
    settlementStatus: "Settled",
    timestamp: "Oct 29, 2026 • 03:26 PM",
    rawTime: Date.now() - 1000 * 60 * 14,
  },
  {
    transactionId: "TXN-VISA-4210",
    orderId: "#ORD-2026-1050",
    customerName: "Emily Watson",
    amount: 72.5,
    paymentMethod: "Visa / Mastercard",
    paymentStatus: "Paid",
    gatewayFee: 1.3,
    settlementStatus: "Settled",
    timestamp: "Oct 29, 2026 • 02:41 PM",
    rawTime: Date.now() - 1000 * 60 * 44,
  },
  {
    transactionId: "TXN-KHQR-9904",
    orderId: "#ORD-2026-1048",
    customerName: "Dara & Sreyneang",
    amount: 88.0,
    paymentMethod: "Wing Bank KHQR",
    paymentStatus: "Paid",
    gatewayFee: 0.0,
    settlementStatus: "Settled",
    timestamp: "Oct 29, 2026 • 01:46 PM",
    rawTime: Date.now() - 1000 * 60 * 104,
  },
  {
    transactionId: "TXN-COD-3102",
    orderId: "#ORD-2026-1049",
    customerName: "Jessica Chen",
    amount: 24.5,
    paymentMethod: "Cash on Delivery (COD)",
    paymentStatus: "Pending",
    gatewayFee: 0.0,
    settlementStatus: "Pending",
    timestamp: "Oct 29, 2026 • 03:10 PM",
    rawTime: Date.now() - 1000 * 60 * 25,
  },
  {
    transactionId: "TXN-CASH-7104",
    orderId: "#ORD-2026-1046",
    customerName: "David Kim",
    amount: 27.0,
    paymentMethod: "Cash USD",
    paymentStatus: "Paid",
    gatewayFee: 0.0,
    settlementStatus: "Settled",
    timestamp: "Oct 29, 2026 • 01:26 PM",
    rawTime: Date.now() - 1000 * 60 * 126,
  },
  {
    transactionId: "TXN-ABA-8819",
    orderId: "#ORD-2026-1045",
    customerName: "Lina Heng",
    amount: 19.0,
    paymentMethod: "ABA PAY (KHQR)",
    paymentStatus: "Paid",
    gatewayFee: 0.0,
    settlementStatus: "Settled",
    timestamp: "Oct 29, 2026 • 03:21 PM",
    rawTime: Date.now() - 1000 * 60 * 11,
  },
  {
    transactionId: "REF-ABA-1044",
    orderId: "#ORD-2026-1044",
    customerName: "Rathana Keo",
    amount: 47.5,
    paymentMethod: "ABA PAY (KHQR)",
    paymentStatus: "Refunded",
    gatewayFee: 0.0,
    settlementStatus: "Reversed",
    timestamp: "Oct 29, 2026 • 11:55 AM",
    rawTime: Date.now() - 1000 * 60 * 215,
    refundDetails: {
      refundAmount: 47.5,
      reason: "Delivery Unreachable / Customer No-Show after 3 calls",
      approvedBy: "Sarah Connor (Super Admin / Owner)",
      refundMethod: "ABA Bank Instant Reversal",
      reversalTimestamp: "Oct 29, 2026 • 11:55 AM",
    },
  },
  {
    transactionId: "TXN-KHQR-9880",
    orderId: "#ORD-2026-1041",
    customerName: "Chamroeun Vong",
    amount: 21.5,
    paymentMethod: "ACLEDA KHQR",
    paymentStatus: "Pending",
    gatewayFee: 0.0,
    settlementStatus: "Pending",
    timestamp: "Oct 29, 2026 • 03:30 PM",
    rawTime: Date.now() - 1000 * 60 * 5,
  },
];

const SEED_DELIVERIES: DeliveryRecord[] = [
  {
    deliveryId: "DEL-2026-901",
    orderId: "#ORD-2026-1050",
    riderName: "Kosal Vong",
    riderPhone: "+855 96 112 233",
    riderVehicle: "GrabExpress • Honda Wave 110",
    fleetProvider: "GrabExpress",
    customerName: "Emily Watson",
    customerPhone: "+855 78 554 433",
    deliveryAddress: "Villa 12, St 51, BKK1, Phnom Penh",
    dispatchTime: "02:18 PM",
    completionTime: "02:40 PM",
    transitDuration: "22 mins",
    deliveryStatus: "Delivered",
    rawTime: Date.now() - 1000 * 60 * 45,
    trackingPin: "#9021 (Tamper Seal Verified)",
    liveCoordinates: "11.5564° N, 104.9282° E",
  },
  {
    deliveryId: "DEL-2026-902",
    orderId: "#ORD-2026-1049",
    riderName: "Dara Sok",
    riderPhone: "+855 12 778 899",
    riderVehicle: "TastyByte Fleet #04 • Honda Scoopy",
    fleetProvider: "TastyByte Internal Fleet",
    customerName: "Jessica Chen",
    customerPhone: "+855 89 223 344",
    deliveryAddress: "House 10, BKK2, Phnom Penh",
    dispatchTime: "03:10 PM",
    transitDuration: "14 mins (in-transit)",
    deliveryStatus: "In Transit",
    rawTime: Date.now() - 1000 * 60 * 25,
    trackingPin: "#4492 (En Route)",
    liveCoordinates: "11.5492° N, 104.9215° E",
  },
  {
    deliveryId: "DEL-2026-903",
    orderId: "#ORD-2026-1045",
    riderName: "Sovann Pich",
    riderPhone: "+855 70 334 455",
    riderVehicle: "TastyByte Express #12 • Yamaha Finn",
    fleetProvider: "TastyByte Internal Fleet",
    customerName: "Lina Heng",
    customerPhone: "+855 12 555 777",
    deliveryAddress: "House 28, St 360, BKK1",
    dispatchTime: "03:22 PM",
    transitDuration: "Dispatched",
    deliveryStatus: "Dispatched",
    rawTime: Date.now() - 1000 * 60 * 12,
    trackingPin: "#7812 (Preparing Departure)",
    liveCoordinates: "11.5521° N, 104.9248° E",
  },
  {
    deliveryId: "DEL-2026-904",
    orderId: "#ORD-2026-1044",
    riderName: "Visal Meng",
    riderPhone: "+855 88 990 011",
    riderVehicle: "GrabFood Fleet • Suzuki Smash",
    fleetProvider: "GrabExpress",
    customerName: "Rathana Keo",
    customerPhone: "+855 15 445 566",
    deliveryAddress: "Tower 2, Olympia City, Phnom Penh",
    dispatchTime: "11:20 AM",
    completionTime: "11:45 AM",
    transitDuration: "25 mins (Attempted)",
    deliveryStatus: "Failed / Returned",
    rawTime: Date.now() - 1000 * 60 * 220,
    trackingPin: "#FAIL-RECALL",
    liveCoordinates: "Returned to Base at 11:52 AM",
  },
  {
    deliveryId: "DEL-2026-905",
    orderId: "#ORD-2026-1038",
    riderName: "Dara Sok",
    riderPhone: "+855 12 778 899",
    riderVehicle: "TastyByte Fleet #04 • Honda Scoopy",
    fleetProvider: "TastyByte Internal Fleet",
    customerName: "Vannak Meas",
    customerPhone: "+855 10 333 444",
    deliveryAddress: "St 240, Daun Penh, Phnom Penh",
    dispatchTime: "10:15 AM",
    completionTime: "10:31 AM",
    transitDuration: "16 mins",
    deliveryStatus: "Delivered",
    rawTime: Date.now() - 1000 * 60 * 320,
    trackingPin: "#1180 (Customer 5-Star Rating)",
    liveCoordinates: "11.5621° N, 104.9310° E",
  },
];

const SEED_AUDIT_LOGS: AuditLogRecord[] = [
  {
    logId: "AUD-MENU-101",
    category: "menu_update",
    title: "Item Price Override: Truffle Burrata Margherita",
    description: "Executive Chef Marco Rossi repriced Truffle Burrata Margherita from $18.50 to $14.00 for the Chef's Daily Special promotional campaign.",
    staffName: "Marco Rossi",
    staffRole: "Executive Pizza Chef",
    entityAffected: "Dish #PIZZA-TRUFF-01",
    actionTaken: "Price changed: $18.50 ➔ $14.00 (−22%)",
    timestamp: "Oct 29, 2026 • 09:00 AM",
    rawTime: Date.now() - 1000 * 60 * 60 * 7,
    ipOrTerminal: "KDS Admin Deck (Station A)",
    severity: "normal",
    notes: "Tied to fresh batch mozzarella shipment. Scheduled to reset at 23:59.",
  },
  {
    logId: "AUD-APPR-201",
    category: "order_approval",
    title: "Full Refund Approved on Order #ORD-2026-1044",
    description: "Super Admin Sarah Connor authorized an immediate $47.50 ABA bank reversal following 3 failed courier delivery attempts and customer no-show.",
    staffName: "Sarah Connor",
    staffRole: "Super Admin / Owner",
    entityAffected: "Order #ORD-2026-1044",
    actionTaken: "Full Refund Reversed ($47.50)",
    timestamp: "Oct 29, 2026 • 11:55 AM",
    rawTime: Date.now() - 1000 * 60 * 215,
    ipOrTerminal: "Web Admin Dashboard (Phnom Penh HQ)",
    severity: "critical",
    notes: "Courier call records verified. Reversal settlement reference #REF-ABA-1044.",
  },
  {
    logId: "AUD-APPR-202",
    category: "order_approval",
    title: "VIP Gold Member 15% Bill Discount Applied",
    description: "Cashier Lead Lina Heng authorized a 15% loyalty discount override (−$6.38) on Order #ORD-2026-1047 for verified Gold VIP Member.",
    staffName: "Lina Heng",
    staffRole: "POS Lead Cashier",
    entityAffected: "Order #ORD-2026-1047 (Table 02)",
    actionTaken: "15% VIP Discount Applied (−$6.38)",
    timestamp: "Oct 29, 2026 • 02:55 PM",
    rawTime: Date.now() - 1000 * 60 * 38,
    ipOrTerminal: "POS Counter Terminal #2",
    severity: "normal",
    notes: "Customer points balance updated: 1,240 pts remaining.",
  },
  {
    logId: "AUD-APPR-203",
    category: "order_approval",
    title: "Complimentary Drink Override for Table 06",
    description: "Guest Relations Concierge Sophea Kem issued a $0.00 complimentary drink override following a kitchen order delay.",
    staffName: "Sophea Kem",
    staffRole: "Guest Relations Concierge",
    entityAffected: "Table 06 Dining Bill",
    actionTaken: "Item override: San Pellegrino Limonata ($0.00)",
    timestamp: "Oct 29, 2026 • 01:30 PM",
    rawTime: Date.now() - 1000 * 60 * 120,
    ipOrTerminal: "Floor Tablet Station #1",
    severity: "normal",
    notes: "Guest satisfaction logged as resolved. F&B manager notified.",
  },
  {
    logId: "AUD-LOGIN-301",
    category: "login_session",
    title: "Super Admin Authentication Session Opened",
    description: "Sarah Connor logged in with full administrative privileges. Two-Factor Authentication (2FA) passed successfully.",
    staffName: "Sarah Connor",
    staffRole: "Super Admin / Owner",
    entityAffected: "System Global RBAC Session",
    actionTaken: "Web Admin Session Login",
    timestamp: "Oct 29, 2026 • 08:15 AM",
    rawTime: Date.now() - 1000 * 60 * 60 * 8,
    ipOrTerminal: "IP 103.216.50.12 (Fiber Optic HQ)",
    severity: "normal",
    notes: "Session active with full master privileges.",
  },
  {
    logId: "AUD-LOGIN-302",
    category: "login_session",
    title: "POS Counter Terminal #1 Cash Drawer Shift Opened",
    description: "Lina Heng opened the morning cash drawer shift with an opening float of $100.00 cash.",
    staffName: "Lina Heng",
    staffRole: "POS Lead Cashier",
    entityAffected: "POS Terminal #1",
    actionTaken: "Shift Drawer Open (Float: $100.00)",
    timestamp: "Oct 29, 2026 • 08:30 AM",
    rawTime: Date.now() - 1000 * 60 * 450,
    ipOrTerminal: "POS Hardware Terminal #1",
    severity: "normal",
    notes: "Opening cash envelope verified by Store Manager.",
  },
  {
    logId: "AUD-LOGIN-303",
    category: "login_session",
    title: "Kitchen Display System (KDS) Station A Activated",
    description: "Executive Chef Marco Rossi signed into Kitchen Station A display for live line operations.",
    staffName: "Marco Rossi",
    staffRole: "Executive Pizza Chef",
    entityAffected: "Station A KDS Screen",
    actionTaken: "KDS Screen Active",
    timestamp: "Oct 29, 2026 • 08:45 AM",
    rawTime: Date.now() - 1000 * 60 * 435,
    ipOrTerminal: "KDS Station A Screen #1",
    severity: "normal",
    notes: "Kitchen preheating and mise-en-place checklist completed.",
  },
  {
    logId: "AUD-MENU-102",
    category: "menu_update",
    title: "Midday Happy Hour 20% Promotion Activated",
    description: "Admin activated 20% promotional discount on all Hotpot Set items between 2:00 PM – 4:00 PM for off-peak dine-in stimulation.",
    staffName: "Sarah Connor",
    staffRole: "Super Admin / Owner",
    entityAffected: "Hotpot Category Sets",
    actionTaken: "Promo Code HAPPY-HH-OCT Activated",
    timestamp: "Oct 29, 2026 • 02:00 PM",
    rawTime: Date.now() - 1000 * 60 * 90,
    ipOrTerminal: "Web Admin Dashboard",
    severity: "important",
    notes: "Applied across 3 tables. Campaign generated +$66.00 incremental volume.",
  },
  {
    logId: "AUD-INV-401",
    category: "inventory_audit",
    title: "A5 Wagyu Striploin 3.2 kg Discard Logged",
    description: "Sothea Meng logged inventory write-off of 3.2 kg Wagyu beef due to cold room freezer deviation above HACCP safe storage threshold.",
    staffName: "Sothea Meng",
    staffRole: "Inventory & Procurement Lead",
    entityAffected: "Walk-in Cold Chiller #2",
    actionTaken: "Discard logged (−3.2 kg / $102.40 value)",
    timestamp: "Oct 29, 2026 • 08:30 AM",
    rawTime: Date.now() - 1000 * 60 * 450,
    ipOrTerminal: "Warehouse Tablet Terminal",
    severity: "critical",
    notes: "HACCP incident log #INV-ADJ-WAGYU-1001 filed. Replacement order PO #4490 placed.",
  },
];

// Local storage keys
const STORAGE_ORDERS_KEY = "tastybyte_history_orders_v8_pure_en";
const STORAGE_TXN_KEY = "tastybyte_history_txns_v8_pure_en";
const STORAGE_DEL_KEY = "tastybyte_history_deliveries_v8_pure_en";
const STORAGE_AUDIT_KEY = "tastybyte_history_audit_v8_pure_en";


// ─────────────────────────────────────────────────────────────────────────────
// SANITIZER: GUARANTEES PURE ENGLISH TEXT (STRIPS ANY STALE KHMER CHARACTERS)
// ─────────────────────────────────────────────────────────────────────────────
export function cleanEnglishText(str: string | undefined | null): string {
  if (!str) return "";
  let s = String(str);
  // If the text has English inside parentheses preceded by Khmer, extract the English
  s = s.replace(/[\u1780-\u17ff]+[^(]*\(([a-zA-Z0-9\s,.-]+)\)/g, "$1");
  // Remove (Khmer text)
  s = s.replace(/\s*\([\u1780-\u17ff\s,.-]+\)/g, "");
  // Remove any remaining Khmer characters
  s = s.replace(/[\u1780-\u17ff]+/g, "");
  // Clean up double spaces
  s = s.replace(/\s{2,}/g, " ");
  return s.trim();
}

// ─────────────────────────────────────────────────────────────────────────────
// COMPONENT MAIN
// ─────────────────────────────────────────────────────────────────────────────

export default function HistoryTab({
  searchFilter = "",
  onSelectOrder,
  onNavigateTab,
  onClearSearch,
}: HistoryTabProps) {
  const { orders } = useOrders();
  const { user } = useAuth();
  const isOwner = (user?.role ?? "").toLowerCase().includes("owner");

  // Active History Pillar: orders, transactions, deliveries, audit_logs, all
  const [activePillar, setActivePillar] = useState<HistoryPillar>("orders");

  // Filters
  const [localSearch, setLocalSearch] = useState(searchFilter);
  const [dateRange, setDateRange] = useState<
    "all" | "today" | "yesterday" | "week" | "month"
  >("all");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [viewMode, setViewMode] = useState<"cards" | "table">("table");

  // State
  const [ordersData, setOrdersData] = useState<OrderHistoryRecord[]>(SEED_ORDERS);
  const [txnsData, setTxnsData] = useState<TransactionRecord[]>(SEED_TRANSACTIONS);
  const [deliveriesData, setDeliveriesData] = useState<DeliveryRecord[]>(SEED_DELIVERIES);
  const [auditLogsData, setAuditLogsData] = useState<AuditLogRecord[]>(SEED_AUDIT_LOGS);

  // UI state
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [nowRef, setNowRef] = useState<number>(() => Date.now());
  const [inspectItem, setInspectItem] = useState<{
    type: "order" | "transaction" | "delivery" | "audit";
    data: any;
  } | null>(null);

  useEffect(() => {
    if (!inspectItem) return;
    const origBody = document.body.style.overflow;
    const origHtml = document.documentElement.style.overflow;
    const origPadding = document.body.style.paddingRight;
    const scrollbarWidth =
      window.innerWidth - document.documentElement.clientWidth;

    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";
    if (scrollbarWidth > 0) {
      document.body.style.paddingRight = `${scrollbarWidth}px`;
    }

    return () => {
      document.body.style.overflow = origBody;
      document.documentElement.style.overflow = origHtml;
      document.body.style.paddingRight = origPadding;
    };
  }, [inspectItem]);

  useEffect(() => {
    if (searchFilter !== undefined) setLocalSearch(searchFilter);
  }, [searchFilter]);

  // Load from LocalStorage & Purge stale cached keys
  useEffect(() => {
    try {
      // Purge any stale legacy localStorage items from user browser
      [
        "tastybyte_history_orders",
        "tastybyte_history_orders_v1",
        "tastybyte_history_orders_v2",
        "tastybyte_history_orders_v3",
        "tastybyte_history_orders_v4",
        "tastybyte_history_orders_v5",
        "tastybyte_history_orders_v6",
        "tastybyte_history_txns_v5",
        "tastybyte_history_deliveries_v5",
        "tastybyte_history_audit_v5",
      ].forEach((k) => localStorage.removeItem(k));

      const o = localStorage.getItem(STORAGE_ORDERS_KEY);
      if (o) {
        const parsed: OrderHistoryRecord[] = JSON.parse(o);
        setOrdersData(
          parsed.map((ord) => ({
            ...ord,
            customerName: cleanEnglishText(ord.customerName),
            customerAddress: cleanEnglishText(ord.customerAddress),
            notes: cleanEnglishText(ord.notes),
            items: (ord.items || []).map((it) => ({
              ...it,
              name: cleanEnglishText(it.name),
              notes: cleanEnglishText(it.notes),
            })),
          }))
        );
      }
      const t = localStorage.getItem(STORAGE_TXN_KEY);
      if (t) {
        const parsed: TransactionRecord[] = JSON.parse(t);
        setTxnsData(
          parsed.map((tx) => ({
            ...tx,
            customerName: cleanEnglishText(tx.customerName),
          }))
        );
      }
      const d = localStorage.getItem(STORAGE_DEL_KEY);
      if (d) {
        const parsed: DeliveryRecord[] = JSON.parse(d);
        setDeliveriesData(
          parsed.map((del) => ({
            ...del,
            riderName: cleanEnglishText(del.riderName),
            customerName: cleanEnglishText(del.customerName),
            deliveryAddress: cleanEnglishText(del.deliveryAddress),
          }))
        );
      }
      const a = localStorage.getItem(STORAGE_AUDIT_KEY);
      if (a) {
        const parsed: AuditLogRecord[] = JSON.parse(a);
        setAuditLogsData(
          parsed.map((log) => ({
            ...log,
            title: cleanEnglishText(log.title),
            description: cleanEnglishText(log.description),
            staffName: cleanEnglishText(log.staffName),
          }))
        );
      }
    } catch {}
  }, []);

  // Synchronize live orders from OrderContext into Order History, Transactions & Deliveries
  useEffect(() => {
    if (!orders || orders.length === 0) return;

    setOrdersData((prev) => {
      const existingIds = new Set(prev.map((o) => o.id));
      const newOrders: OrderHistoryRecord[] = [];

      orders.forEach((liveOrder) => {
        const rawNum = liveOrder.orderNumber || liveOrder.id;
        const orderId = rawNum.startsWith("TB-")
          ? `#ORD - TB - ${rawNum.replace("TB-", "")}`
          : `#ORD - ${rawNum}`;
        if (!existingIds.has(orderId)) {
          const rawTime = new Date(liveOrder.createdAt).getTime() || Date.now();
          const mappedStatus: OrderStatusType =
            liveOrder.status === "Delivered"
              ? "Completed"
              : liveOrder.status === "Cancelled"
              ? "Cancelled"
              : liveOrder.status === "Out for Delivery"
              ? "On the Way"
              : liveOrder.status === "Preparing in Kitchen"
              ? "Preparing"
              : "Pending";

          newOrders.push({
            id: orderId,
            customerName: liveOrder.customer?.name || "Customer",
            customerPhone: liveOrder.customer?.phone,
            customerAddress: liveOrder.customer?.address || "Storefront Order",
            orderType: liveOrder.deliveryPartner ? "Online Delivery" : "Takeaway",
            items: liveOrder.items.map((i) => ({
              name: i.name,
              quantity: i.quantity,
              price: i.price,
              notes: i.notes,
            })),
            totalPrice:
              liveOrder.bill?.total ||
              liveOrder.items.reduce((s, i) => s + i.price * i.quantity, 0),
            status: mappedStatus,
            timestamp: new Date(rawTime).toLocaleString("en-US", {
              month: "short",
              day: "numeric",
              year: "numeric",
              hour: "2-digit",
              minute: "2-digit",
            }),
            rawTime,
            paymentMethod:
              (liveOrder.bill?.paymentMethod as any) || "ABA PAY (KHQR)",
            paymentStatus:
              liveOrder.status === "Cancelled"
                ? "Refunded"
                : liveOrder.bill?.paymentStatus === "Paid"
                ? "Paid"
                : "Pending",
            notes: "Synchronized from live storefront checkout.",
          });
        }
      });

      if (newOrders.length === 0) return prev;
      const merged = [...newOrders, ...prev];
      try {
        localStorage.setItem(STORAGE_ORDERS_KEY, JSON.stringify(merged));
      } catch {}
      return merged;
    });
  }, [orders]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  const handleRefresh = () => {
    setIsRefreshing(true);
    setTimeout(() => {
      setNowRef(Date.now());
      setIsRefreshing(false);
      showToast(
        "History logs synchronized with live operations feed."
      );
    }, 600);
  };

  const handleCopyId = (id: string) => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(id).catch(() => {});
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 2000);
      showToast(`Copied ${id} to clipboard.`);
    }
  };

  // Helper date filter
  const matchesDateFilter = useCallback(
    (rawTime: number) => {
      const diff = nowRef - rawTime;
      if (dateRange === "today" && diff > 86400000) return false;
      if (dateRange === "yesterday" && (diff < 86400000 || diff > 172800000))
        return false;
      if (dateRange === "week" && diff > 604800000) return false;
      if (dateRange === "month" && diff > 2592000000) return false;
      return true;
    },
    [nowRef, dateRange]
  );

  // 1. Filtered Orders
  const filteredOrders = useMemo(() => {
    const q = localSearch.toLowerCase().trim();
    return ordersData.filter((o) => {
      if (statusFilter !== "all" && o.status !== statusFilter) return false;
      if (!matchesDateFilter(o.rawTime)) return false;
      if (q) {
        const inId = o.id.toLowerCase().includes(q);
        const inName = o.customerName.toLowerCase().includes(q);
        const inPhone = o.customerPhone?.toLowerCase().includes(q);
        const inItems = o.items.some((i) => i.name.toLowerCase().includes(q));
        if (!inId && !inName && !inPhone && !inItems) return false;
      }
      return true;
    });
  }, [ordersData, statusFilter, localSearch, matchesDateFilter]);

  // 2. Filtered Transactions
  const filteredTransactions = useMemo(() => {
    const q = localSearch.toLowerCase().trim();
    return txnsData.filter((t) => {
      if (statusFilter !== "all" && t.paymentStatus !== statusFilter) return false;
      if (!matchesDateFilter(t.rawTime)) return false;
      if (q) {
        const inTxnId = t.transactionId.toLowerCase().includes(q);
        const inOrderId = t.orderId.toLowerCase().includes(q);
        const inCustomer = t.customerName.toLowerCase().includes(q);
        const inMethod = t.paymentMethod.toLowerCase().includes(q);
        if (!inTxnId && !inOrderId && !inCustomer && !inMethod) return false;
      }
      return true;
    });
  }, [txnsData, statusFilter, localSearch, matchesDateFilter]);

  // 3. Filtered Deliveries
  const filteredDeliveries = useMemo(() => {
    const q = localSearch.toLowerCase().trim();
    return deliveriesData.filter((d) => {
      if (statusFilter !== "all" && d.deliveryStatus !== statusFilter) return false;
      if (!matchesDateFilter(d.rawTime)) return false;
      if (q) {
        const inDelId = d.deliveryId.toLowerCase().includes(q);
        const inOrderId = d.orderId.toLowerCase().includes(q);
        const inRider = d.riderName.toLowerCase().includes(q);
        const inCustomer = d.customerName.toLowerCase().includes(q);
        const inAddress = d.deliveryAddress.toLowerCase().includes(q);
        if (!inDelId && !inOrderId && !inRider && !inCustomer && !inAddress)
          return false;
      }
      return true;
    });
  }, [deliveriesData, statusFilter, localSearch, matchesDateFilter]);

  // 4. Filtered Audit Logs
  const filteredAuditLogs = useMemo(() => {
    const q = localSearch.toLowerCase().trim();
    return auditLogsData.filter((a) => {
      if (statusFilter !== "all" && a.category !== statusFilter) return false;
      if (!matchesDateFilter(a.rawTime)) return false;
      if (q) {
        const inLogId = a.logId.toLowerCase().includes(q);
        const inTitle = a.title.toLowerCase().includes(q);
        const inStaff = a.staffName.toLowerCase().includes(q);
        const inDesc = a.description.toLowerCase().includes(q);
        if (!inLogId && !inTitle && !inStaff && !inDesc) return false;
      }
      return true;
    });
  }, [auditLogsData, statusFilter, localSearch, matchesDateFilter]);

  // Overall KPI statistics
  const kpis = useMemo(() => {
    const completedOrders = ordersData.filter((o) => o.status === "Completed");
    const cancelledOrders = ordersData.filter((o) => o.status === "Cancelled");
    const totalRevenue = ordersData
      .filter((o) => o.paymentStatus === "Paid")
      .reduce((s, o) => s + o.totalPrice, 0);

    const paidTxns = txnsData.filter((t) => t.paymentStatus === "Paid");
    const refundedTxns = txnsData.filter((t) => t.paymentStatus === "Refunded");
    const totalRefunds = refundedTxns.reduce(
      (s, t) => s + (t.refundDetails?.refundAmount || t.amount),
      0
    );

    const successfulDeliveries = deliveriesData.filter(
      (d) => d.deliveryStatus === "Delivered"
    );
    const failedDeliveries = deliveriesData.filter(
      (d) => d.deliveryStatus === "Failed / Returned"
    );

    return {
      totalOrders: ordersData.length,
      completedOrders: completedOrders.length,
      cancelledOrders: cancelledOrders.length,
      totalRevenue,
      paidTxnsCount: paidTxns.length,
      totalRefunds,
      refundCount: refundedTxns.length,
      totalDeliveries: deliveriesData.length,
      successfulDeliveries: successfulDeliveries.length,
      failedDeliveries: failedDeliveries.length,
      auditLogsCount: auditLogsData.length,
      menuUpdatesCount: auditLogsData.filter((a) => a.category === "menu_update").length,
      approvalsCount: auditLogsData.filter((a) => a.category === "order_approval").length,
    };
  }, [ordersData, txnsData, deliveriesData, auditLogsData]);

  // Export CSV
  const handleExportCSV = () => {
    let csv = "";
    const fileName = `TastyByte_History_${activePillar}_${Date.now()}.csv`;

    if (activePillar === "orders" || activePillar === "all") {
      csv += "Order ID,Customer Name,Phone,Type,Dishes / Items,Total Price,Status,Payment Method,Payment Status,Date Time\n";
      filteredOrders.forEach((o) => {
        const dishes = o.items.map((i) => `${i.quantity}x ${i.name}`).join(" | ");
        csv += `"${o.id}","${o.customerName}","${o.customerPhone || ""}","${o.orderType}","${dishes.replace(/"/g, '""')}","$${o.totalPrice.toFixed(2)}","${o.status}","${o.paymentMethod}","${o.paymentStatus}","${o.timestamp}"\n`;
      });
    } else if (activePillar === "transactions") {
      csv += "Transaction ID,Order ID,Customer Name,Amount,Payment Method,Payment Status,Settlement Status,Timestamp,Refund Notes\n";
      filteredTransactions.forEach((t) => {
        const refundNote = t.refundDetails
          ? `Refunded $${t.refundDetails.refundAmount}: ${t.refundDetails.reason}`
          : "";
        csv += `"${t.transactionId}","${t.orderId}","${t.customerName}","$${t.amount.toFixed(2)}","${t.paymentMethod}","${t.paymentStatus}","${t.settlementStatus}","${t.timestamp}","${refundNote.replace(/"/g, '""')}"\n`;
      });
    } else if (activePillar === "deliveries") {
      csv += "Delivery ID,Order ID,Rider Name,Vehicle,Fleet Provider,Customer Name,Delivery Address,Transit Time,Status,Date Time\n";
      filteredDeliveries.forEach((d) => {
        csv += `"${d.deliveryId}","${d.orderId}","${d.riderName}","${d.riderVehicle || ""}","${d.fleetProvider}","${d.customerName}","${d.deliveryAddress.replace(/"/g, '""')}","${d.transitDuration}","${d.deliveryStatus}","${d.dispatchTime}"\n`;
      });
    } else if (activePillar === "audit_logs") {
      csv += "Log ID,Category,Title,Staff Member,Role,Action Taken,Entity Affected,Terminal/IP,Severity,Date Time\n";
      filteredAuditLogs.forEach((a) => {
        csv += `"${a.logId}","${a.category}","${a.title.replace(/"/g, '""')}","${a.staffName}","${a.staffRole}","${a.actionTaken.replace(/"/g, '""')}","${a.entityAffected}","${a.ipOrTerminal}","${a.severity}","${a.timestamp}"\n`;
      });
    }

    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", fileName);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    showToast(
      `Exported ${activePillar.toUpperCase()} history to CSV.`
    );
  };

  // Status badge components
  const renderOrderStatusBadge = (status: OrderStatusType) => {
    switch (status) {
      case "Completed":
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
            <CheckCircle2 className="w-3 h-3 text-emerald-600" />
            <span>{"Completed"}</span>
          </span>
        );
      case "Preparing":
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-amber-50 text-amber-800 border border-amber-200">
            <Clock className="w-3 h-3 text-amber-600" />
            <span>{"Preparing"}</span>
          </span>
        );
      case "On the Way":
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-sky-50 text-sky-700 border border-sky-200">
            <Truck className="w-3 h-3 text-sky-600" />
            <span>{"On the Way"}</span>
          </span>
        );
      case "Pending":
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-blue-50 text-blue-700 border border-blue-200">
            <Clock className="w-3 h-3 text-blue-600" />
            <span>{"Pending"}</span>
          </span>
        );
      case "Cancelled":
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-rose-50 text-rose-700 border border-rose-200">
            <XCircle className="w-3 h-3 text-rose-600" />
            <span>{"Cancelled"}</span>
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-gray-50 text-gray-700 border border-gray-200">
            {status}
          </span>
        );
    }
  };

  const renderPaymentStatusBadge = (status: PaymentStatusType) => {
    switch (status) {
      case "Paid":
        return (
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-extrabold bg-emerald-50 text-emerald-700 border border-emerald-200">
            <CheckCircle2 className="w-2.5 h-2.5 text-emerald-600" />
            <span>{"Paid"}</span>
          </span>
        );
      case "Pending":
        return (
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-extrabold bg-amber-50 text-amber-700 border border-amber-200">
            <Clock className="w-2.5 h-2.5 text-amber-600" />
            <span>{"Unpaid"}</span>
          </span>
        );
      case "Refunded":
        return (
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-extrabold bg-rose-50 text-rose-700 border border-rose-200">
            <RotateCcw className="w-2.5 h-2.5 text-rose-600" />
            <span>{"Refunded"}</span>
          </span>
        );
      case "Failed":
        return (
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-extrabold bg-red-100 text-red-800 border border-red-200">
            <XCircle className="w-2.5 h-2.5 text-red-600" />
            <span>{"Failed"}</span>
          </span>
        );
    }
  };

  const renderDeliveryStatusBadge = (status: DeliveryStatusType) => {
    switch (status) {
      case "Delivered":
        return (
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-extrabold bg-emerald-50 text-emerald-700 border border-emerald-200">
            <Check className="w-2.5 h-2.5 text-emerald-600" />
            <span>{"Delivered"}</span>
          </span>
        );
      case "In Transit":
        return (
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-extrabold bg-sky-50 text-sky-700 border border-sky-200 animate-pulse">
            <Truck className="w-2.5 h-2.5 text-sky-600" />
            <span>{"In Transit"}</span>
          </span>
        );
      case "Dispatched":
        return (
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-extrabold bg-purple-50 text-purple-700 border border-purple-200">
            <Clock className="w-2.5 h-2.5 text-purple-600" />
            <span>{"Dispatched"}</span>
          </span>
        );
      case "Failed / Returned":
        return (
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-extrabold bg-rose-50 text-rose-700 border border-rose-200">
            <AlertTriangle className="w-2.5 h-2.5 text-rose-600" />
            <span>{"Failed / Returned"}</span>
          </span>
        );
    }
  };

  return (
    <div className="space-y-4">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-slate-900 text-white px-4 py-3 rounded-2xl shadow-2xl flex items-center gap-3 border border-slate-700 text-xs font-semibold animate-fadeIn">
          <Sparkles className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>{toastMessage}</span>
          <button
            onClick={() => setToastMessage(null)}
            className="text-slate-400 hover:text-white p-1 rounded-md"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* ── 0. MASTER HEADER ── */}
      <div className="bg-white rounded-2xl p-5 sm:p-6 border border-gray-100 shadow-xs flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="flex items-center gap-3 flex-wrap">
          <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-[#05a363] border border-emerald-100 flex items-center justify-center shadow-xs">
            <History className="w-6 h-6 stroke-[2.2]" />
          </div>
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <h2 className="text-xl font-black text-gray-900 tracking-tight">
                {"Operations & Audit History"}
              </h2>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-extrabold bg-emerald-100 text-emerald-800 border border-emerald-200">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping" />
                {"LIVE AUDIT FEED"}
              </span>
            </div>
            <p className="text-xs text-gray-500 mt-1 max-w-3xl leading-relaxed">
              {"Complete governance across 4 core operational pillars: 1. Order History, 2. Transactions & Payment Discrepancies, 3. Delivery & Rider Tracking, and 4. Staff Activity & System Audit Logs."}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 flex-wrap">
<button
            onClick={handleRefresh}
            disabled={isRefreshing}
            className="p-2.5 rounded-xl border border-gray-200 text-gray-600 hover:bg-gray-50 text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer disabled:opacity-60"
            title={"Refresh logs"}
          >
            <RefreshCw
              className={`w-3.5 h-3.5 ${
                isRefreshing ? "animate-spin text-emerald-600" : ""
              }`}
            />
            <span className="hidden sm:inline">
              {"Refresh"}
            </span>
          </button>
          {isOwner && (
          <button
            onClick={handleExportCSV}
            className="p-2.5 rounded-xl border border-gray-200 text-gray-700 hover:bg-gray-50 text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer"
          >
            <Download className="w-3.5 h-3.5 text-gray-500" />
            <span>{"Export CSV"}</span>
          </button>
          )}
          {isOwner && (
          <button
            onClick={() => window.print()}
            className="p-2.5 rounded-xl border border-gray-200 text-gray-700 hover:bg-gray-50 text-xs font-bold transition-all hidden md:flex items-center gap-1.5 cursor-pointer"
          >
            <Printer className="w-3.5 h-3.5 text-gray-500" />
            <span>{"Print"}</span>
          </button>
          )}
        </div>
      </div>

      {/* ── 1. TOP KPI SUMMARY CARDS (4 PILLARS) ── */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        {/* KPI 1: Order History */}
        <div
          onClick={() => setActivePillar("orders")}
          className={`p-4 rounded-2xl border transition-all cursor-pointer select-none ${
            activePillar === "orders"
              ? "bg-emerald-50/50 border-emerald-500 ring-2 ring-emerald-500/20 shadow-md"
              : "bg-white border-gray-100 hover:border-gray-200 hover:shadow-xs"
          }`}
        >
          <div className="flex items-center justify-between mb-2">
            <span className="text-[11px] font-extrabold uppercase tracking-wider text-gray-500">
              {"1. Order History"}
            </span>
            <div className="w-8 h-8 rounded-xl bg-emerald-100 text-emerald-800 flex items-center justify-center font-bold">
              <PackageCheck className="w-4 h-4 text-emerald-700" />
            </div>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-black text-gray-900">
              {kpis.totalOrders}
            </span>
            <span className="text-xs font-bold text-emerald-700">
              {kpis.completedOrders} {"Completed"}
            </span>
          </div>
          <p className="text-[11px] text-gray-400 mt-1">
            {kpis.cancelledOrders} {"cancelled"} •{" "}
            {"dine-in & digital"}
          </p>
        </div>

        {/* KPI 2: Transaction & Payment History */}
        <div
          onClick={() => setActivePillar("transactions")}
          className={`p-4 rounded-2xl border transition-all cursor-pointer select-none ${
            activePillar === "transactions"
              ? "bg-violet-50/50 border-violet-500 ring-2 ring-violet-500/20 shadow-md"
              : "bg-white border-gray-100 hover:border-gray-200 hover:shadow-xs"
          }`}
        >
          <div className="flex items-center justify-between mb-2">
            <span className="text-[11px] font-extrabold uppercase tracking-wider text-gray-500">
              {"2. Transactions"}
            </span>
            <div className="w-8 h-8 rounded-xl bg-violet-100 text-violet-800 flex items-center justify-center font-bold">
              <CreditCard className="w-4 h-4 text-violet-700" />
            </div>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-black text-gray-900">
              ${kpis.totalRevenue.toFixed(0)}
            </span>
            <span className="text-xs font-bold text-violet-700">
              {kpis.paidTxnsCount} {"Paid"}
            </span>
          </div>
          <p className="text-[11px] text-gray-400 mt-1">
            {"Refunded"}: ${kpis.totalRefunds.toFixed(2)} (
            {kpis.refundCount} {"cases"})
          </p>
        </div>

        {/* KPI 3: Delivery & Rider Tracking */}
        <div
          onClick={() => setActivePillar("deliveries")}
          className={`p-4 rounded-2xl border transition-all cursor-pointer select-none ${
            activePillar === "deliveries"
              ? "bg-sky-50/50 border-sky-500 ring-2 ring-sky-500/20 shadow-md"
              : "bg-white border-gray-100 hover:border-gray-200 hover:shadow-xs"
          }`}
        >
          <div className="flex items-center justify-between mb-2">
            <span className="text-[11px] font-extrabold uppercase tracking-wider text-gray-500">
              {"3. Delivery / Riders"}
            </span>
            <div className="w-8 h-8 rounded-xl bg-sky-100 text-sky-800 flex items-center justify-center font-bold">
              <Truck className="w-4 h-4 text-sky-700" />
            </div>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-black text-gray-900">
              {kpis.totalDeliveries}
            </span>
            <span className="text-xs font-bold text-sky-700">
              {kpis.successfulDeliveries} {"Delivered"}
            </span>
          </div>
          <p className="text-[11px] text-gray-400 mt-1">
            {"Avg"}: 20.2 {"mins"} •{" "}
            {kpis.failedDeliveries} {"failed"}
          </p>
        </div>

        {/* KPI 4: Staff Governance & Audit Logs */}
        <div
          onClick={() => setActivePillar("audit_logs")}
          className={`p-4 rounded-2xl border transition-all cursor-pointer select-none ${
            activePillar === "audit_logs"
              ? "bg-amber-50/50 border-amber-500 ring-2 ring-amber-500/20 shadow-md"
              : "bg-white border-gray-100 hover:border-gray-200 hover:shadow-xs"
          }`}
        >
          <div className="flex items-center justify-between mb-2">
            <span className="text-[11px] font-extrabold uppercase tracking-wider text-gray-500">
              {"4. Staff Audit Logs"}
            </span>
            <div className="w-8 h-8 rounded-xl bg-amber-100 text-amber-800 flex items-center justify-center font-bold">
              <ShieldCheck className="w-4 h-4 text-amber-700" />
            </div>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-black text-gray-900">
              {kpis.auditLogsCount}
            </span>
            <span className="text-xs font-bold text-amber-800">
              {kpis.approvalsCount} {"approvals"}
            </span>
          </div>
          <p className="text-[11px] text-gray-400 mt-1">
            {kpis.menuUpdatesCount} {"price edits"} •{" "}
            {"RBAC security"}
          </p>
        </div>
      </div>

      {/* ── 2. PILLAR NAVIGATION TABS & FILTER BAR ── */}
      <div className="bg-white rounded-2xl p-4 sm:p-5 border border-gray-100 shadow-xs space-y-3">
        {/* Pillar Switcher Buttons */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 border-b border-gray-100">
          {[
            {
              id: "orders" as HistoryPillar,
              label: "1. Order History",
              icon: PackageCheck,
              count: filteredOrders.length,
              color: "emerald",
            },
            {
              id: "transactions" as HistoryPillar,
              label: "2. Payments & Transactions",
              icon: CreditCard,
              count: filteredTransactions.length,
              color: "violet",
            },
            {
              id: "deliveries" as HistoryPillar,
              label: "3. Delivery & Riders",
              icon: Truck,
              count: filteredDeliveries.length,
              color: "sky",
            },
            {
              id: "audit_logs" as HistoryPillar,
              label: "4. Staff Activity & Audit Logs",
              icon: ShieldCheck,
              count: filteredAuditLogs.length,
              color: "amber",
            },
            {
              id: "all" as HistoryPillar,
              label: "All Combined",
              icon: Layers,
              count:
                filteredOrders.length +
                filteredTransactions.length +
                filteredDeliveries.length +
                filteredAuditLogs.length,
              color: "slate",
            },
          ].map((pill) => {
            const Icon = pill.icon;
            const isActive = activePillar === pill.id;
            return (
              <button
                key={pill.id}
                onClick={() => {
                  setActivePillar(pill.id);
                  setStatusFilter("all");
                }}
                className={`py-2 px-3.5 rounded-xl text-xs font-extrabold transition-all flex items-center gap-2 shrink-0 cursor-pointer ${
                  isActive
                    ? "bg-slate-900 text-white shadow-sm"
                    : "bg-gray-50 text-gray-600 hover:bg-gray-100 hover:text-gray-900 border border-gray-100"
                }`}
              >
                <Icon
                  className={`w-3.5 h-3.5 ${
                    isActive ? "text-emerald-400" : "text-gray-400"
                  }`}
                />
                <span>{pill.label}</span>
                <span
                  className={`px-1.5 py-0.2 rounded-full text-[10px] font-black ${
                    isActive
                      ? "bg-white/20 text-white"
                      : "bg-gray-200 text-gray-700"
                  }`}
                >
                  {pill.count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Universal Search & Granular Filters */}
        <div className="flex items-center gap-2.5 flex-wrap">
          {/* Search Box */}
          <div className="relative flex-1 min-w-[220px]">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
            <input
              type="text"
              value={localSearch}
              onChange={(e) => setLocalSearch(e.target.value)}
              placeholder={
                activePillar === "orders"
                  ? "Search by Order ID (#ORD-...), customer name, dishes..."
                  : activePillar === "transactions"
                  ? "Search by Transaction ID, Order #, customer..."
                  : activePillar === "deliveries"
                  ? "Search by Rider name, delivery address, delivery ID..."
                  : "Search staff, action taken, log title..."
              }
              className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-gray-200 bg-gray-50 text-xs text-gray-800 placeholder-gray-400 focus:outline-none focus:border-emerald-500 focus:bg-white transition-all font-medium"
            />
            {localSearch && (
              <button
                onClick={() => {
                  setLocalSearch("");
                  onClearSearch?.();
                }}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 p-0.5"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {/* Date Range Selector */}
          <div className="flex items-center gap-1.5">
            <span className="text-[11px] font-bold text-gray-400 uppercase tracking-wider hidden sm:inline">
              <Calendar className="w-3 h-3 inline mr-1" />
              {"Date:"}
            </span>
            <select
              value={dateRange}
              onChange={(e) => setDateRange(e.target.value as any)}
              className="px-3 py-2.5 rounded-xl border border-gray-200 bg-gray-50 text-xs text-gray-700 font-bold cursor-pointer focus:outline-none focus:border-emerald-500 focus:bg-white"
            >
              <option value="all">{"All Time"}</option>
              <option value="today">{"Today"}</option>
              <option value="yesterday">
                {"Yesterday"}
              </option>
              <option value="week">{"This Week"}</option>
              <option value="month">{"This Month"}</option>
            </select>
          </div>

          {/* Dynamic Status Filter by Pillar */}
          <div className="flex items-center gap-1.5">
            <span className="text-[11px] font-bold text-gray-400 uppercase tracking-wider hidden sm:inline">
              <Filter className="w-3 h-3 inline mr-1" />
              {"Status:"}
            </span>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="px-3 py-2.5 rounded-xl border border-gray-200 bg-gray-50 text-xs text-gray-700 font-bold cursor-pointer focus:outline-none focus:border-emerald-500 focus:bg-white"
            >
              <option value="all">
                {"All Statuses"}
              </option>
              {activePillar === "orders" && (
                <>
                  <option value="Completed">
                    {"Completed"}
                  </option>
                  <option value="Preparing">
                    {"Preparing"}
                  </option>
                  <option value="On the Way">
                    {"On the Way"}
                  </option>
                  <option value="Pending">
                    {"Pending"}
                  </option>
                  <option value="Cancelled">
                    {"Cancelled"}
                  </option>
                </>
              )}
              {activePillar === "transactions" && (
                <>
                  <option value="Paid">
                    {"Paid"}
                  </option>
                  <option value="Pending">
                    {"Unpaid"}
                  </option>
                  <option value="Refunded">
                    {"Refunded"}
                  </option>
                  <option value="Failed">
                    {"Failed"}
                  </option>
                </>
              )}
              {activePillar === "deliveries" && (
                <>
                  <option value="Delivered">
                    {"Delivered"}
                  </option>
                  <option value="In Transit">
                    {"In Transit"}
                  </option>
                  <option value="Dispatched">
                    {"Dispatched"}
                  </option>
                  <option value="Failed / Returned">
                    {"Failed / Returned"}
                  </option>
                </>
              )}
              {activePillar === "audit_logs" && (
                <>
                  <option value="menu_update">
                    {"Menu Updates"}
                  </option>
                  <option value="order_approval">
                    {"Approvals & Voids"}
                  </option>
                  <option value="login_session">
                    {"Login History"}
                  </option>
                  <option value="inventory_audit">
                    {"Inventory Logs"}
                  </option>
                </>
              )}
            </select>
          </div>

          {/* View Mode Switcher */}
          <div className="flex items-center gap-1 border border-gray-200 rounded-xl overflow-hidden ml-auto">
            <button
              onClick={() => setViewMode("table")}
              title={"Table View"}
              className={`px-3 py-2.5 text-xs font-bold transition-all cursor-pointer ${
                viewMode === "table"
                  ? "bg-slate-900 text-white"
                  : "bg-gray-50 text-gray-500 hover:bg-gray-100"
              }`}
            >
              <FileSpreadsheet className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={() => setViewMode("cards")}
              title={"Cards / Timeline View"}
              className={`px-3 py-2.5 text-xs font-bold transition-all cursor-pointer ${
                viewMode === "cards"
                  ? "bg-slate-900 text-white"
                  : "bg-gray-50 text-gray-500 hover:bg-gray-100"
              }`}
            >
              <Clock className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Clear filter indicator */}
        {(statusFilter !== "all" || dateRange !== "all" || localSearch) && (
          <div className="flex items-center justify-between text-[11px] text-gray-500 pt-2 border-t border-gray-100">
            <span>
              {"Filtering active records"}
            </span>
            <button
              onClick={() => {
                setStatusFilter("all");
                setDateRange("all");
                setLocalSearch("");
                onClearSearch?.();
              }}
              className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-gray-100 hover:bg-rose-50 text-gray-600 hover:text-rose-600 text-[11px] font-bold transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3 h-3" />
              <span>{"Clear Filters"}</span>
            </button>
          </div>
        )}
      </div>

      {/* ── 3. CONTENT AREA BY PILLAR ── */}

      {/* ═══════════════════════════════════════════════════════════════════════
          PILLAR 1: ORDER HISTORY
      ═══════════════════════════════════════════════════════════════════════ */}
      {(activePillar === "orders" || activePillar === "all") && (
        <div className="space-y-3">
          {activePillar === "all" && (
            <div className="flex items-center gap-2 pt-2">
              <PackageCheck className="w-4 h-4 text-emerald-600" />
              <h3 className="text-sm font-extrabold text-gray-900 uppercase tracking-wide">
                {"1. Order History"}
              </h3>
            </div>
          )}

          {viewMode === "table" ? (
            <div className="bg-white rounded-2xl border border-gray-100 shadow-xs overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-xs">
                  <thead>
                    <tr className="bg-gray-50 border-b border-gray-100 text-gray-500 uppercase tracking-wider text-[10px] font-black">
                      <th className="px-4 py-3 text-left">
                        {"Order ID"}
                      </th>
                      <th className="px-4 py-3 text-left">
                        {"Customer"}
                      </th>
                      <th className="px-4 py-3 text-left">
                        {"Dishes / Items"}
                      </th>
                      <th className="px-4 py-3 text-left">
                        {"Type"}
                      </th>
                      <th className="px-4 py-3 text-left">
                        {"Total Price"}
                      </th>
                      <th className="px-4 py-3 text-left">
                        {"Order Status"}
                      </th>
                      <th className="px-4 py-3 text-left">
                        {"Payment"}
                      </th>
                      <th className="px-4 py-3 text-left">
                        {"Date Time"}
                      </th>
                      <th className="px-4 py-3 text-right">
                        {"Action"}
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-50">
                    {filteredOrders.length === 0 ? (
                      <tr>
                        <td
                          colSpan={9}
                          className="px-4 py-10 text-center text-gray-400 text-xs"
                        >
                          {"No orders match the selected filters."}
                        </td>
                      </tr>
                    ) : (
                      filteredOrders.map((ord) => (
                        <tr
                          key={ord.id}
                          className="hover:bg-gray-50/70 transition-colors"
                        >
                          <td className="px-4 py-3">
                            <button
                              onClick={() => handleCopyId(ord.id)}
                              className="font-mono text-xs font-bold text-gray-900 hover:text-emerald-600 flex items-center gap-1 cursor-pointer"
                            >
                              <span>{ord.id}</span>
                              {copiedId === ord.id ? (
                                <Check className="w-3 h-3 text-emerald-600" />
                              ) : (
                                <Copy className="w-2.5 h-2.5 text-gray-400" />
                              )}
                            </button>
                            {ord.tableNumber && (
                              <span className="text-[10px] text-gray-400 block">
                                {ord.tableNumber}
                              </span>
                            )}
                          </td>
                          <td className="px-4 py-3">
                            <span className="font-bold text-gray-800 block">
                              {cleanEnglishText(ord.customerName)}
                            </span>
                            {ord.customerPhone && (
                              <span className="text-[10px] text-gray-400 block font-mono">
                                {ord.customerPhone}
                              </span>
                            )}
                          </td>
                          <td className="px-4 py-3 max-w-[280px]">
                            <div className="flex flex-wrap gap-1">
                              {ord.items.slice(0, 2).map((it, idx) => (
                                <span
                                  key={idx}
                                  className="inline-flex items-center px-2 py-0.5 rounded-md bg-gray-100 text-[10px] font-semibold text-gray-700"
                                >
                                  {it.quantity}x {cleanEnglishText(it.name)}
                                </span>
                              ))}
                              {ord.items.length > 2 && (
                                <span className="text-[10px] text-gray-400 self-center">
                                  +{ord.items.length - 2} {"more"}
                                </span>
                              )}
                            </div>
                          </td>
                          <td className="px-4 py-3">
                            <span
                              className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                                ord.orderType === "Online Delivery"
                                  ? "bg-sky-50 text-sky-700 border border-sky-200"
                                  : ord.orderType === "Dine-in"
                                  ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                                  : "bg-amber-50 text-amber-700 border border-amber-200"
                              }`}
                            >
                              {ord.orderType}
                            </span>
                          </td>
                          <td className="px-4 py-3">
                            <span className="text-xs font-black text-gray-900">
                              ${ord.totalPrice.toFixed(2)}
                            </span>
                          </td>
                          <td className="px-4 py-3">
                            {renderOrderStatusBadge(ord.status)}
                          </td>
                          <td className="px-4 py-3">
                            <div className="space-y-0.5">
                              {renderPaymentStatusBadge(ord.paymentStatus)}
                              <span className="text-[10px] text-gray-500 block truncate max-w-[140px] font-medium">
                                {ord.paymentMethod}
                              </span>
                            </div>
                          </td>
                          <td className="px-4 py-3 text-gray-400 text-[11px] whitespace-nowrap">
                            {ord.timestamp}
                          </td>
                          <td className="px-4 py-3 text-right">
                            <button
                              onClick={() => {
                                setInspectItem({ type: "order", data: ord });
                                onSelectOrder?.(ord);
                              }}
                              className="p-1.5 rounded-lg hover:bg-emerald-50 text-gray-400 hover:text-emerald-600 transition-colors cursor-pointer"
                              title={"Inspect Order Details"}
                            >
                              <Eye className="w-3.5 h-3.5" />
                            </button>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          ) : (
            /* Cards / Timeline View for Orders */
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
              {filteredOrders.map((ord) => (
                <div
                  key={ord.id}
                  className="bg-white rounded-2xl p-4 sm:p-5 border border-gray-100 shadow-xs hover:shadow-sm transition-all flex flex-col justify-between space-y-3"
                >
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-mono text-xs font-black text-gray-900 bg-gray-100 px-2.5 py-0.5 rounded-lg">
                        {ord.id}
                      </span>
                      {renderOrderStatusBadge(ord.status)}
                    </div>
                    <h4 className="text-sm font-bold text-gray-900">
                      {cleanEnglishText(ord.customerName)}
                    </h4>
                    <p className="text-[11px] text-gray-400 mt-0.5">
                      {ord.customerAddress || ord.orderType}
                    </p>

                    <div className="mt-3 pt-2.5 border-t border-gray-100 space-y-1">
                      {ord.items.map((it, idx) => (
                        <div
                          key={idx}
                          className="flex items-center justify-between text-xs text-gray-700"
                        >
                          <span className="font-medium truncate max-w-[180px]">
                            {it.quantity}x {cleanEnglishText(it.name)}
                          </span>
                          <span className="font-bold text-gray-900">
                            ${(it.price * it.quantity).toFixed(2)}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="pt-2 border-t border-gray-100 flex items-center justify-between">
                    <div>
                      <span className="text-[10px] text-gray-400 block uppercase font-bold">
                        {"Total Amount"}
                      </span>
                      <span className="text-base font-black text-emerald-600">
                        ${ord.totalPrice.toFixed(2)}
                      </span>
                    </div>
                    <button
                      onClick={() => setInspectItem({ type: "order", data: ord })}
                      className="px-3 py-1.5 rounded-xl bg-gray-50 hover:bg-emerald-50 text-gray-700 hover:text-emerald-700 border border-gray-200 text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      <span>{"Details"}</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* ═══════════════════════════════════════════════════════════════════════
          PILLAR 2: TRANSACTION & PAYMENT HISTORY
      ═══════════════════════════════════════════════════════════════════════ */}
      {(activePillar === "transactions" || activePillar === "all") && (
        <div className="space-y-3">
          {activePillar === "all" && (
            <div className="flex items-center gap-2 pt-4">
              <CreditCard className="w-4 h-4 text-violet-600" />
              <h3 className="text-sm font-extrabold text-gray-900 uppercase tracking-wide">
                {"2. Payments & Transactions"}
              </h3>
            </div>
          )}

          <div className="bg-white rounded-2xl border border-gray-100 shadow-xs overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-xs">
                <thead>
                  <tr className="bg-gray-50 border-b border-gray-100 text-gray-500 uppercase tracking-wider text-[10px] font-black">
                    <th className="px-4 py-3 text-left">
                      {"Transaction ID"}
                    </th>
                    <th className="px-4 py-3 text-left">
                      {"Order Ref"}
                    </th>
                    <th className="px-4 py-3 text-left">
                      {"Customer"}
                    </th>
                    <th className="px-4 py-3 text-left">
                      {"Payment Method"}
                    </th>
                    <th className="px-4 py-3 text-left">
                      {"Amount ($)"}
                    </th>
                    <th className="px-4 py-3 text-left">
                      {"Payment Status"}
                    </th>
                    <th className="px-4 py-3 text-left">
                      {"Settlement"}
                    </th>
                    <th className="px-4 py-3 text-left">
                      {"Date Time"}
                    </th>
                    <th className="px-4 py-3 text-right">
                      {"Action"}
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {filteredTransactions.length === 0 ? (
                    <tr>
                      <td
                        colSpan={9}
                        className="px-4 py-10 text-center text-gray-400 text-xs"
                      >
                        {"No transactions match your filters."}
                      </td>
                    </tr>
                  ) : (
                    filteredTransactions.map((tx) => (
                      <tr
                        key={tx.transactionId}
                        className="hover:bg-gray-50/70 transition-colors"
                      >
                        <td className="px-4 py-3 font-mono text-xs font-bold text-gray-900">
                          <button
                            onClick={() => handleCopyId(tx.transactionId)}
                            className="flex items-center gap-1 hover:text-emerald-600 cursor-pointer"
                          >
                            <span>{tx.transactionId}</span>
                            <Copy className="w-2.5 h-2.5 text-gray-400" />
                          </button>
                        </td>
                        <td className="px-4 py-3 font-mono text-[11px] text-gray-600">
                          {tx.orderId}
                        </td>
                        <td className="px-4 py-3 font-semibold text-gray-800">
                          {cleanEnglishText(tx.customerName)}
                        </td>
                        <td className="px-4 py-3">
                          <span className="inline-flex items-center gap-1 font-bold text-gray-700">
                            <CreditCard className="w-3 h-3 text-gray-400" />
                            {tx.paymentMethod}
                          </span>
                        </td>
                        <td className="px-4 py-3 font-black text-gray-900">
                          ${tx.amount.toFixed(2)}
                        </td>
                        <td className="px-4 py-3">
                          {renderPaymentStatusBadge(tx.paymentStatus)}
                        </td>
                        <td className="px-4 py-3">
                          <span
                            className={`text-[10px] font-extrabold px-2 py-0.5 rounded-full ${
                              tx.settlementStatus === "Settled"
                                ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                                : tx.settlementStatus === "Reversed"
                                ? "bg-rose-50 text-rose-700 border border-rose-200"
                                : "bg-amber-50 text-amber-700 border border-amber-200"
                            }`}
                          >
                            {tx.settlementStatus === "Settled"
                              ? "Settled"
                              : tx.settlementStatus === "Reversed"
                              ? "Reversed"
                              : "Pending"}
                          </span>
                        </td>
                        <td className="px-4 py-3 text-gray-400 text-[11px] whitespace-nowrap">
                          {tx.timestamp}
                        </td>
                        <td className="px-4 py-3 text-right">
                          <button
                            onClick={() =>
                              setInspectItem({ type: "transaction", data: tx })
                            }
                            className="p-1.5 rounded-lg hover:bg-violet-50 text-gray-400 hover:text-violet-600 transition-colors cursor-pointer"
                          >
                            <Eye className="w-3.5 h-3.5" />
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* ═══════════════════════════════════════════════════════════════════════
          PILLAR 3: DELIVERY & RIDER HISTORY
      ═══════════════════════════════════════════════════════════════════════ */}
      {(activePillar === "deliveries" || activePillar === "all") && (
        <div className="space-y-3">
          {activePillar === "all" && (
            <div className="flex items-center gap-2 pt-4">
              <Truck className="w-4 h-4 text-sky-600" />
              <h3 className="text-sm font-extrabold text-gray-900 uppercase tracking-wide">
                {"3. Delivery & Rider History"}
              </h3>
            </div>
          )}

          <div className="bg-white rounded-2xl border border-gray-100 shadow-xs overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-xs">
                <thead>
                  <tr className="bg-gray-50 border-b border-gray-100 text-gray-500 uppercase tracking-wider text-[10px] font-black">
                    <th className="px-4 py-3 text-left">
                      {"Delivery ID"}
                    </th>
                    <th className="px-4 py-3 text-left">
                      {"Order ID"}
                    </th>
                    <th className="px-4 py-3 text-left">
                      {"Rider Name"}
                    </th>
                    <th className="px-4 py-3 text-left">
                      {"Fleet / Partner"}
                    </th>
                    <th className="px-4 py-3 text-left">
                      {"Customer & Address"}
                    </th>
                    <th className="px-4 py-3 text-left">
                      {"Transit Time"}
                    </th>
                    <th className="px-4 py-3 text-left">
                      {"Delivery Status"}
                    </th>
                    <th className="px-4 py-3 text-left">
                      {"Dispatch Time"}
                    </th>
                    <th className="px-4 py-3 text-right">
                      {"Action"}
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {filteredDeliveries.length === 0 ? (
                    <tr>
                      <td
                        colSpan={9}
                        className="px-4 py-10 text-center text-gray-400 text-xs"
                      >
                        {"No delivery runs match your filters."}
                      </td>
                    </tr>
                  ) : (
                    filteredDeliveries.map((del) => (
                      <tr
                        key={del.deliveryId}
                        className="hover:bg-gray-50/70 transition-colors"
                      >
                        <td className="px-4 py-3 font-mono text-xs font-bold text-gray-900">
                          {del.deliveryId}
                        </td>
                        <td className="px-4 py-3 font-mono text-[11px] text-gray-600">
                          {del.orderId}
                        </td>
                        <td className="px-4 py-3">
                          <span className="font-bold text-gray-800 block">
                            {cleanEnglishText(del.riderName)}
                          </span>
                          {del.riderPhone && (
                            <span className="text-[10px] text-gray-400 block font-mono">
                              {del.riderPhone}
                            </span>
                          )}
                        </td>
                        <td className="px-4 py-3">
                          <span className="text-xs text-gray-700 block font-medium">
                            {del.fleetProvider}
                          </span>
                          {del.riderVehicle && (
                            <span className="text-[10px] text-gray-400 block">
                              {del.riderVehicle}
                            </span>
                          )}
                        </td>
                        <td className="px-4 py-3 max-w-[220px]">
                          <span className="font-bold text-gray-800 block truncate">
                            {cleanEnglishText(del.customerName)}
                          </span>
                          <span className="text-[10px] text-gray-500 block truncate">
                            {cleanEnglishText(del.deliveryAddress)}
                          </span>
                        </td>
                        <td className="px-4 py-3">
                          <span className="font-extrabold text-emerald-700 text-xs">
                            {del.transitDuration}
                          </span>
                        </td>
                        <td className="px-4 py-3">
                          {renderDeliveryStatusBadge(del.deliveryStatus)}
                        </td>
                        <td className="px-4 py-3 text-gray-400 text-[11px] whitespace-nowrap">
                          {del.dispatchTime}
                        </td>
                        <td className="px-4 py-3 text-right">
                          <button
                            onClick={() =>
                              setInspectItem({ type: "delivery", data: del })
                            }
                            className="p-1.5 rounded-lg hover:bg-sky-50 text-gray-400 hover:text-sky-600 transition-colors cursor-pointer"
                          >
                            <Eye className="w-3.5 h-3.5" />
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* ═══════════════════════════════════════════════════════════════════════
          PILLAR 4: STAFF ACTIVITY & AUDIT LOGS
      ═══════════════════════════════════════════════════════════════════════ */}
      {(activePillar === "audit_logs" || activePillar === "all") && (
        <div className="space-y-3">
          {activePillar === "all" && (
            <div className="flex items-center gap-2 pt-4">
              <ShieldCheck className="w-4 h-4 text-amber-600" />
              <h3 className="text-sm font-extrabold text-gray-900 uppercase tracking-wide">
                {"4. Staff Governance & Audit Logs"}
              </h3>
            </div>
          )}

          <div className="bg-white rounded-2xl border border-gray-100 shadow-xs overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-xs">
                <thead>
                  <tr className="bg-gray-50 border-b border-gray-100 text-gray-500 uppercase tracking-wider text-[10px] font-black">
                    <th className="px-4 py-3 text-left">
                      {"Category"}
                    </th>
                    <th className="px-4 py-3 text-left">
                      {"Action Title"}
                    </th>
                    <th className="px-4 py-3 text-left">
                      {"Responsible Staff"}
                    </th>
                    <th className="px-4 py-3 text-left">
                      {"Target Entity"}
                    </th>
                    <th className="px-4 py-3 text-left">
                      {"Action Taken"}
                    </th>
                    <th className="px-4 py-3 text-left">
                      {"Terminal / IP"}
                    </th>
                    <th className="px-4 py-3 text-left">
                      {"Date Time"}
                    </th>
                    <th className="px-4 py-3 text-right">
                      {"Action"}
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {filteredAuditLogs.length === 0 ? (
                    <tr>
                      <td
                        colSpan={8}
                        className="px-4 py-10 text-center text-gray-400 text-xs"
                      >
                        {"No audit logs match your filters."}
                      </td>
                    </tr>
                  ) : (
                    filteredAuditLogs.map((log) => (
                      <tr
                        key={log.logId}
                        className="hover:bg-gray-50/70 transition-colors"
                      >
                        <td className="px-4 py-3">
                          <span
                            className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-lg text-[10px] font-extrabold border ${
                              log.category === "menu_update"
                                ? "bg-purple-50 text-purple-700 border-purple-200"
                                : log.category === "order_approval"
                                ? "bg-rose-50 text-rose-700 border-rose-200"
                                : log.category === "login_session"
                                ? "bg-blue-50 text-blue-700 border-blue-200"
                                : "bg-amber-50 text-amber-700 border-amber-200"
                            }`}
                          >
                            {log.category === "menu_update"
                              ? "Menu Update"
                              : log.category === "order_approval"
                              ? "Approval / Void"
                              : log.category === "login_session"
                              ? "Login Session"
                              : "Inventory Log"}
                          </span>
                        </td>
                        <td className="px-4 py-3 font-bold text-gray-900 max-w-[240px] truncate">
                          {cleanEnglishText(log.title)}
                        </td>
                        <td className="px-4 py-3">
                          <span className="font-bold text-gray-800 block">
                            {cleanEnglishText(log.staffName)}
                          </span>
                          <span className="text-[10px] text-gray-400 block">
                            {log.staffRole}
                          </span>
                        </td>
                        <td className="px-4 py-3 font-mono text-[11px] text-gray-600">
                          {log.entityAffected}
                        </td>
                        <td className="px-4 py-3 font-semibold text-gray-700 max-w-[200px] truncate">
                          {log.actionTaken}
                        </td>
                        <td className="px-4 py-3 text-gray-500 font-mono text-[10px]">
                          {log.ipOrTerminal}
                        </td>
                        <td className="px-4 py-3 text-gray-400 text-[11px] whitespace-nowrap">
                          {log.timestamp}
                        </td>
                        <td className="px-4 py-3 text-right">
                          <button
                            onClick={() =>
                              setInspectItem({ type: "audit", data: log })
                            }
                            className="p-1.5 rounded-lg hover:bg-amber-50 text-gray-400 hover:text-amber-600 transition-colors cursor-pointer"
                          >
                            <Eye className="w-3.5 h-3.5" />
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* ── 4. INSPECT MODAL (DRAWER POPUP FOR ANY RECORD) ── */}
      {inspectItem && (
        <div
          onClick={() => setInspectItem(null)}
          className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto overscroll-contain"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xl bg-white rounded-3xl shadow-2xl border border-gray-100 overflow-hidden text-gray-800 animate-scaleUp overscroll-contain my-auto"
          >
            {/* Header */}
            <div className="p-5 bg-slate-900 text-white flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center text-emerald-400">
                  {inspectItem.type === "order" && <PackageCheck className="w-5 h-5" />}
                  {inspectItem.type === "transaction" && <CreditCard className="w-5 h-5" />}
                  {inspectItem.type === "delivery" && <Truck className="w-5 h-5" />}
                  {inspectItem.type === "audit" && <ShieldCheck className="w-5 h-5" />}
                </div>
                <div>
                  <span className="text-[10px] font-extrabold uppercase tracking-widest text-slate-400">
                    {inspectItem.type === "order"
                      ? "Order Audit Details"
                      : inspectItem.type === "transaction"
                      ? "Transaction & Payment Details"
                      : inspectItem.type === "delivery"
                      ? "Delivery & Rider Details"
                      : "Staff Audit Record"}
                  </span>
                  <h3 className="text-base font-black text-white leading-tight mt-0.5">
                    {inspectItem.data.id ||
                      inspectItem.data.transactionId ||
                      inspectItem.data.deliveryId ||
                      inspectItem.data.logId}
                  </h3>
                </div>
              </div>
              <button
                onClick={() => setInspectItem(null)}
                className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-gray-400 hover:text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6 space-y-4 max-h-[68vh] overflow-y-auto text-xs">
              {/* ORDER DETAILS */}
              {inspectItem.type === "order" && (
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-3">
                    <div className="p-3 bg-gray-50 rounded-xl border border-gray-100">
                      <span className="text-[10px] font-bold text-gray-400 uppercase block mb-0.5">
                        {"Customer"}
                      </span>
                      <span className="text-xs font-black text-gray-900 block">
                        {cleanEnglishText(inspectItem.data.customerName)}
                      </span>
                      <span className="text-[10px] text-gray-500 font-mono">
                        {inspectItem.data.customerPhone || "N/A"}
                      </span>
                    </div>
                    <div className="p-3 bg-gray-50 rounded-xl border border-gray-100">
                      <span className="text-[10px] font-bold text-gray-400 uppercase block mb-0.5">
                        {"Status & Type"}
                      </span>
                      <div className="flex items-center gap-2 mt-0.5">
                        {renderOrderStatusBadge(inspectItem.data.status)}
                      </div>
                    </div>
                  </div>

                  <div>
                    <span className="text-[10px] font-black uppercase tracking-wider text-gray-400 block mb-2">
                      {"Dishes Ordered"}
                    </span>
                    <div className="space-y-1.5">
                      {inspectItem.data.items?.map((it: any, idx: number) => (
                        <div
                          key={idx}
                          className="flex items-center justify-between p-2.5 bg-gray-50 rounded-xl border border-gray-100"
                        >
                          <div>
                            <span className="font-bold text-gray-800">{it.name}</span>
                            <span className="text-gray-400 ml-2 font-semibold">
                              x{it.quantity}
                            </span>
                          </div>
                          <span className="font-black text-gray-900">
                            ${(it.price * it.quantity).toFixed(2)}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="p-3 bg-emerald-50 rounded-xl border border-emerald-100 flex items-center justify-between">
                    <span className="font-extrabold text-emerald-950 text-xs">
                      {"Total Bill"}
                    </span>
                    <span className="text-base font-black text-emerald-700">
                      ${inspectItem.data.totalPrice?.toFixed(2)}
                    </span>
                  </div>

                  {inspectItem.data.notes && (
                    <div className="p-3 bg-gray-50 rounded-xl border border-gray-100">
                      <span className="text-[10px] font-bold text-gray-400 uppercase block mb-0.5">
                        {"Internal Notes"}
                      </span>
                      <p className="text-gray-600 leading-relaxed">
                        {inspectItem.data.notes}
                      </p>
                    </div>
                  )}
                </div>
              )}

              {/* TRANSACTION DETAILS */}
              {inspectItem.type === "transaction" && (
                <div className="space-y-3">
                  <div className="grid grid-cols-2 gap-3">
                    <div className="p-3 bg-gray-50 rounded-xl border border-gray-100">
                      <span className="text-[10px] font-bold text-gray-400 uppercase block mb-0.5">
                        {"Amount Settled"}
                      </span>
                      <span className="text-base font-black text-gray-900">
                        ${inspectItem.data.amount?.toFixed(2)}
                      </span>
                    </div>
                    <div className="p-3 bg-gray-50 rounded-xl border border-gray-100">
                      <span className="text-[10px] font-bold text-gray-400 uppercase block mb-0.5">
                        {"Payment Status"}
                      </span>
                      <div className="mt-0.5">
                        {renderPaymentStatusBadge(inspectItem.data.paymentStatus)}
                      </div>
                    </div>
                  </div>

                  <div className="p-3 bg-gray-50 rounded-xl border border-gray-100 space-y-1">
                    <div className="flex justify-between">
                      <span className="text-gray-500 font-bold">
                        {"Method:"}
                      </span>
                      <span className="font-bold text-gray-800">
                        {inspectItem.data.paymentMethod}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-500 font-bold">
                        {"Order Reference:"}
                      </span>
                      <span className="font-mono text-gray-800">
                        {inspectItem.data.orderId}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-500 font-bold">
                        {"Customer:"}
                      </span>
                      <span className="font-bold text-gray-800">
                        {cleanEnglishText(inspectItem.data.customerName)}
                      </span>
                    </div>
                  </div>

                  {/* Refund Box if applicable */}
                  {inspectItem.data.refundDetails && (
                    <div className="p-3.5 bg-rose-50 border border-rose-200 rounded-xl space-y-1.5">
                      <div className="flex items-center gap-1.5 text-rose-800 font-extrabold text-xs">
                        <RotateCcw className="w-3.5 h-3.5" />
                        <span>
                          {"Refund Audit Trail"}
                        </span>
                      </div>
                      <p className="text-rose-950 font-bold">
                        {"Refund Amount:"} $
                        {inspectItem.data.refundDetails.refundAmount.toFixed(2)}
                      </p>
                      <p className="text-rose-700">
                        {"Reason:"}{" "}
                        {inspectItem.data.refundDetails.reason}
                      </p>
                      <p className="text-rose-600 text-[11px]">
                        {"Authorized by:"}{" "}
                        {inspectItem.data.refundDetails.approvedBy}
                      </p>
                    </div>
                  )}
                </div>
              )}

              {/* DELIVERY DETAILS */}
              {inspectItem.type === "delivery" && (
                <div className="space-y-3">
                  <div className="p-3.5 bg-sky-50 rounded-xl border border-sky-100 flex items-center justify-between">
                    <div>
                      <span className="text-[10px] font-black uppercase text-sky-700 block">
                        {inspectItem.data.fleetProvider}
                      </span>
                      <span className="text-sm font-black text-sky-950">
                        {cleanEnglishText(inspectItem.data.riderName)}
                      </span>
                      <span className="text-[10px] text-sky-700 block">
                        {inspectItem.data.riderVehicle}
                      </span>
                    </div>
                    {renderDeliveryStatusBadge(inspectItem.data.deliveryStatus)}
                  </div>

                  <div className="p-3 bg-gray-50 rounded-xl border border-gray-100 space-y-1.5">
                    <div className="flex justify-between">
                      <span className="text-gray-500 font-bold">
                        {"Customer:"}
                      </span>
                      <span className="font-bold text-gray-800">
                        {cleanEnglishText(inspectItem.data.customerName)}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-500 font-bold">
                        {"Phone:"}
                      </span>
                      <span className="font-mono text-gray-800">
                        {inspectItem.data.customerPhone}
                      </span>
                    </div>
                    <div>
                      <span className="text-gray-500 font-bold block">
                        {"Address:"}
                      </span>
                      <span className="text-gray-800 font-medium leading-relaxed block mt-0.5">
                        {inspectItem.data.deliveryAddress}
                      </span>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div className="p-2.5 bg-gray-50 rounded-xl border border-gray-100">
                      <span className="text-[10px] font-bold text-gray-400 block uppercase">
                        {"Dispatch Time"}
                      </span>
                      <span className="font-black text-gray-900">
                        {inspectItem.data.dispatchTime}
                      </span>
                    </div>
                    <div className="p-2.5 bg-gray-50 rounded-xl border border-gray-100">
                      <span className="text-[10px] font-bold text-gray-400 block uppercase">
                        {"Transit Duration"}
                      </span>
                      <span className="font-black text-emerald-600">
                        {inspectItem.data.transitDuration}
                      </span>
                    </div>
                  </div>

                  {inspectItem.data.trackingPin && (
                    <div className="p-3 bg-purple-50 rounded-xl border border-purple-100 text-purple-900">
                      <span className="text-[10px] font-extrabold uppercase tracking-wider block">
                        {"Tracking & Verification PIN"}
                      </span>
                      <span className="font-mono font-bold text-xs">
                        {inspectItem.data.trackingPin}
                      </span>
                    </div>
                  )}
                </div>
              )}

              {/* AUDIT LOG DETAILS */}
              {inspectItem.type === "audit" && (
                <div className="space-y-3">
                  <div className="p-3.5 bg-amber-50 rounded-xl border border-amber-200">
                    <h4 className="font-black text-amber-950 text-sm">
                      {cleanEnglishText(inspectItem.data.title)}
                    </h4>
                    <p className="text-amber-800 mt-1 leading-relaxed">
                      {inspectItem.data.description}
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div className="p-2.5 bg-gray-50 rounded-xl border border-gray-100">
                      <span className="text-[10px] font-bold text-gray-400 uppercase block">
                        {"Staff"}
                      </span>
                      <span className="font-bold text-gray-900 block">
                        {cleanEnglishText(inspectItem.data.staffName)}
                      </span>
                      <span className="text-[10px] text-gray-500">
                        {inspectItem.data.staffRole}
                      </span>
                    </div>
                    <div className="p-2.5 bg-gray-50 rounded-xl border border-gray-100">
                      <span className="text-[10px] font-bold text-gray-400 uppercase block">
                        {"Terminal / IP"}
                      </span>
                      <span className="font-mono text-xs font-bold text-gray-900">
                        {inspectItem.data.ipOrTerminal}
                      </span>
                    </div>
                  </div>

                  <div className="p-3 bg-gray-50 rounded-xl border border-gray-100">
                    <span className="text-[10px] font-bold text-gray-400 uppercase block mb-1">
                      {"Action Executed"}
                    </span>
                    <span className="font-bold text-gray-800">
                      {inspectItem.data.actionTaken}
                    </span>
                  </div>

                  {inspectItem.data.notes && (
                    <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
                      <span className="text-[10px] font-extrabold uppercase tracking-wider text-slate-500 block mb-0.5">
                        {"Audit Metadata Notes"}
                      </span>
                      <p className="text-slate-700 leading-relaxed font-medium">
                        {inspectItem.data.notes}
                      </p>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Modal Footer */}
            <div className="p-4 bg-gray-50 border-t border-gray-100 flex items-center justify-between">
              <button
                onClick={() =>
                  handleCopyId(
                    inspectItem.data.id ||
                      inspectItem.data.transactionId ||
                      inspectItem.data.deliveryId ||
                      inspectItem.data.logId
                  )
                }
                className="px-3.5 py-2 rounded-xl border border-gray-200 hover:bg-white text-gray-700 text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer"
              >
                <Copy className="w-3.5 h-3.5" />
                <span>{"Copy ID"}</span>
              </button>
              <button
                onClick={() => setInspectItem(null)}
                className="px-5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold transition-colors cursor-pointer"
              >
                {"Close"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
