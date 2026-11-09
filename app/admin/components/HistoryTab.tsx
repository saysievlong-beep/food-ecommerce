"use client";

import React, { useState, useMemo, useEffect } from "react";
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
  PackageMinus,
  PackageCheck,
  BadgePercent,
  Edit3,
  Truck,
  User,
  MapPin,
  Calendar,
  ArrowUpRight,
  Sparkles,
} from "lucide-react";
import { useOrders } from "../../context/OrderContext";
import { useLanguage } from "../../context/LanguageContext";

export type HistoryCategory =
  | "all"
  | "sales_success"
  | "inventory_adj"
  | "price_override"
  | "order_mod"
  | "fulfillment";

export type HistoryStatus =
  | "Completed"
  | "In Progress"
  | "Pending"
  | "Warning"
  | "Cancelled";

export interface HistoryEventItem {
  name: string;
  quantity: number;
  unitPrice?: number;
  sku?: string;
}

export interface HistoryEvent {
  id: string;
  category: "sales_success" | "inventory_adj" | "price_override" | "order_mod" | "fulfillment";
  title: string;
  description: string;
  timestamp: string;
  rawTime: number;
  timeAgo: string;
  status: HistoryStatus;
  amount?: number;
  impact?: string;
  staff: { name: string; role: string };
  customer?: { name: string; phone?: string; email?: string; addressOrTable?: string };
  meta: {
    referenceId: string;
    stationOrTerminal?: string;
    paymentMethod?: string;
    itemsList?: HistoryEventItem[];
    severity?: "normal" | "important" | "critical";
    notes?: string;
    source?: "Live Storefront" | "Admin Recorded" | "POS Terminal" | "IoT Pot Sensor";
  };
}

interface HistoryTabProps {
  searchFilter?: string;
  onSelectOrder?: (order: any) => void;
  onNavigateTab?: (tab: any) => void;
  onClearSearch?: () => void;
}

const STORAGE_KEY = "tastybyte_admin_history_events_v4";

const SEED_HISTORY_EVENTS: HistoryEvent[] = [
  // ── 0. SUCCESSFUL PRODUCT SALES (NO PROBLEMS) ──
  {
    id: "HIST-SALE-1001",
    category: "sales_success",
    title: "Order TB-1052 Completed — Artisan Wagyu Combo Sale",
    description: "Flawless dine-in transaction at Table 03. 2x Artisan Wagyu Burgers, 2x Truffle Fries, and 2x Boba Milk Tea prepared and served in 11 mins.",
    timestamp: "Oct 29, 2026 • 03:25 PM",
    rawTime: Date.now() - 1000 * 60 * 15,
    timeAgo: "15 mins ago",
    status: "Completed",
    amount: 58.0,
    impact: "+$58.00 revenue • 0 issues",
    staff: { name: "Lina Heng", role: "POS Lead Cashier" },
    customer: { name: "Michael Chang", phone: "+855 12 888 999", email: "m.chang@apex.io", addressOrTable: "Table 03 (Indoor Dining)" },
    meta: {
      referenceId: "SALE-TB-1052",
      stationOrTerminal: "POS Counter #1",
      paymentMethod: "ABA KHQR (Settled)",
      itemsList: [
        { name: "Smoked Chipotle Wagyu Burger", quantity: 2, sku: "WAGYU-PATTY-01", unitPrice: 16.5 },
        { name: "Truffle Parmesan Fries", quantity: 2, sku: "FRIES-TRUFF-01", unitPrice: 7.5 },
        { name: "Signature Brown Sugar Boba", quantity: 2, sku: "BOBA-BS-01", unitPrice: 5.0 },
      ],
      severity: "normal",
      notes: "Clean transaction. Zero kitchen delay, 100% customer satisfaction score.",
      source: "POS Terminal",
    },
  },
  {
    id: "HIST-SALE-1002",
    category: "sales_success",
    title: "Online Storefront Order TB-1050 Delivered Successfully",
    description: "Delivery completed to BKK1 within 22 minutes via GrabExpress. Customer confirmed hot delivery seal intact.",
    timestamp: "Oct 29, 2026 • 02:40 PM",
    rawTime: Date.now() - 1000 * 60 * 45,
    timeAgo: "45 mins ago",
    status: "Completed",
    amount: 72.5,
    impact: "+$72.50 revenue • 5★ delivery",
    staff: { name: "Sopheap Chan", role: "Dispatch Courier" },
    customer: { name: "Emily Watson", phone: "+855 78 554 433", email: "emily.w@cambodia-tech.com", addressOrTable: "Villa 12, St 51, BKK1" },
    meta: {
      referenceId: "SALE-TB-1050",
      stationOrTerminal: "Live Storefront Web App",
      paymentMethod: "Credit Card (Visa •••• 1042)",
      itemsList: [
        { name: "Quattro Formaggi Riserva Pizza", quantity: 2, sku: "PIZZA-4CH-01", unitPrice: 19.5 },
        { name: "Crispy Calamari Fritti", quantity: 1, sku: "APP-CALA-01", unitPrice: 14.0 },
        { name: "Italian San Pellegrino Blood Orange", quantity: 3, sku: "BEV-SANPEL-01", unitPrice: 4.5 },
      ],
      severity: "normal",
      notes: "On-time arrival (22 mins vs 30 mins estimate). Order sealed with tamper-proof security tape.",
      source: "Live Storefront",
    },
  },
  {
    id: "HIST-SALE-1003",
    category: "sales_success",
    title: "Dine-In Feast TB-1048 Completed — Seafood Tom Yum Set",
    description: "Family dining order served at Table 12 without alterations. All broth levels and fresh seafood platters delivered on schedule.",
    timestamp: "Oct 29, 2026 • 01:45 PM",
    rawTime: Date.now() - 1000 * 60 * 105,
    timeAgo: "1.75 hours ago",
    status: "Completed",
    amount: 88.0,
    impact: "+$88.00 revenue • 100% on-time",
    staff: { name: "Sopheak Chan", role: "Hotpot Floor Captain" },
    customer: { name: "Dara & Sreyneang", phone: "+855 93 456 789", addressOrTable: "Table 12 (VIP Hall)" },
    meta: {
      referenceId: "SALE-TB-1048",
      stationOrTerminal: "Hotpot Service Station #2",
      paymentMethod: "Wing Bank KHQR",
      itemsList: [
        { name: "Seafood Tom Yum Hotpot Set (Large)", quantity: 1, sku: "POT-SEAFOOD-01", unitPrice: 64.0 },
        { name: "Handmade Shrimp Paste Dumplings", quantity: 2, sku: "DIM-SHRIMP-02", unitPrice: 7.0 },
        { name: "Crispy Fried Enoki Mushrooms", quantity: 2, sku: "VEG-ENOKI-01", unitPrice: 5.0 },
      ],
      severity: "normal",
      notes: "Table turnover under 55 minutes. Fully settled with no disputes or overrides.",
      source: "POS Terminal",
    },
  },
  {
    id: "HIST-SALE-1004",
    category: "sales_success",
    title: "Express Takeaway Order TB-1043 Dispatched On-Time",
    description: "Express takeaway counter sale dispatched in 14 minutes. Freshly baked woodfire crust packaged in thermal boxes.",
    timestamp: "Oct 29, 2026 • 12:05 PM",
    rawTime: Date.now() - 1000 * 60 * 205,
    timeAgo: "3.4 hours ago",
    status: "Completed",
    amount: 55.5,
    impact: "+$55.50 revenue • 14 min prep",
    staff: { name: "Marco Rossi", role: "Executive Pizza Chef" },
    customer: { name: "Kanha Pich", phone: "+855 10 998 877", addressOrTable: "Takeaway Pickup Shelf A" },
    meta: {
      referenceId: "SALE-TB-1043",
      stationOrTerminal: "Takeaway Counter #1",
      paymentMethod: "Cash USD",
      itemsList: [
        { name: "Truffle Burrata Margherita", quantity: 2, sku: "PIZZA-TRUFF-01", unitPrice: 18.5 },
        { name: "Pepperoni Diavola Crisp", quantity: 1, sku: "PIZZA-DIAV-02", unitPrice: 17.0 },
        { name: "Garlic Butter Dip Sauce", quantity: 3, sku: "SAUCE-GARLIC-01", unitPrice: 0.5 },
      ],
      severity: "normal",
      notes: "Customer picked up within 2 minutes of ready chime. No modifications.",
      source: "POS Terminal",
    },
  },

  // ── 1. INVENTORY ADJUSTMENTS & WASTAGE ──
  {
    id: "HIST-INVADJ-1001",
    category: "inventory_adj",
    title: "Wagyu Striploin Wastage Logged — 3.2 kg Discarded",
    description: "3.2 kg A5 Wagyu Striploin removed from cold storage due to freezer temperature deviation overnight. HACCP non-compliance threshold exceeded.",
    timestamp: "Oct 29, 2026 • 08:30 AM",
    rawTime: Date.now() - 1000 * 60 * 60 * 8,
    timeAgo: "8 hours ago",
    status: "Warning",
    amount: 102.4,
    impact: "−3.2 kg Wagyu (HACCP discard)",
    staff: { name: "Sothea Meng", role: "Inventory & Procurement Lead" },
    meta: {
      referenceId: "INV-ADJ-WAGYU-1001",
      stationOrTerminal: "Walk-in Cold Chiller #2",
      itemsList: [{ name: "A5 Australian Wagyu Striploin", quantity: 3, sku: "WAGYU-PATTY-01", unitPrice: 32.0 }],
      severity: "critical",
      notes: "Chiller alarm logged at 02:14 AM. Temperature rose to 8.6°C. All affected stock tagged for safe disposal.",
      source: "Admin Recorded",
    },
  },
  {
    id: "HIST-INVADJ-1002",
    category: "inventory_adj",
    title: "Restock Adjustment: Mozzarella di Bufala +15 kg Added",
    description: "Emergency replenishment PO #4490 received from Artisan Cheese Importers. Inspected and shelved into Prep Pantry Station B.",
    timestamp: "Oct 29, 2026 • 10:45 AM",
    rawTime: Date.now() - 1000 * 60 * 60 * 6,
    timeAgo: "6 hours ago",
    status: "Completed",
    amount: 225.0,
    impact: "+15 kg Mozzarella di Bufala in stock",
    staff: { name: "Marco Rossi", role: "Executive Pizza Chef" },
    meta: {
      referenceId: "PO-4490-MOZZ",
      stationOrTerminal: "Prep Pantry Station B",
      paymentMethod: "Supplier Credit Account",
      itemsList: [{ name: "Campania Fresh Mozzarella di Bufala", quantity: 15, sku: "MOZZ-BUFALA-02", unitPrice: 15.0 }],
      severity: "important",
      notes: "HACCP temperature on arrival: 3.4°C. Batch BBD: Nov 5, 2026.",
      source: "Admin Recorded",
    },
  },
  {
    id: "HIST-INVADJ-1003",
    category: "inventory_adj",
    title: "Broth Packs Stock Count Variance — +2 packs Surplus",
    description: "Bi-weekly physical stocktake of Sichuan Mala & Collagen Broth bases completed. Ledger variance of +2 packs recorded.",
    timestamp: "Oct 29, 2026 • 10:00 AM",
    rawTime: Date.now() - 1000 * 60 * 330,
    timeAgo: "5.5 hours ago",
    status: "Completed",
    impact: "Ledger corrected (+2 packs surplus)",
    staff: { name: "Sothea Meng", role: "Inventory Lead" },
    meta: {
      referenceId: "INV-AUDIT-BROTH-29",
      stationOrTerminal: "Dry Storage Room A",
      itemsList: [
        { name: "Sichuan Mala Oil Broth Base", quantity: 64, sku: "BROTH-MALA-01" },
        { name: "Collagen Pork Bone Broth Concentrate", quantity: 50, sku: "BROTH-COLL-02" },
      ],
      severity: "normal",
      notes: "Variance: +2 packs vs inventory ledger. Batch numbers cross-referenced.",
      source: "Admin Recorded",
    },
  },
  {
    id: "HIST-INVADJ-1004",
    category: "inventory_adj",
    title: "Low Stock Alert: Sichuan Mala Paste — 6 Bricks Remaining",
    description: "Automated low-stock trigger fired when Sichuan Mala Paste dropped below the 10-brick safety threshold after heavy dinner service.",
    timestamp: "Oct 29, 2026 • 01:10 PM",
    rawTime: Date.now() - 1000 * 60 * 140,
    timeAgo: "2.3 hours ago",
    status: "Warning",
    impact: "6 bricks remaining (Min: 10 bricks)",
    staff: { name: "Sopheak Chan", role: "Hotpot Floor Captain" },
    meta: {
      referenceId: "INV-ALERT-MALA-04",
      stationOrTerminal: "Hotpot Ingredient Station",
      itemsList: [{ name: "Sichuan Mala Oil Broth Base", quantity: 6, sku: "BROTH-MALA-01" }],
      severity: "critical",
      notes: "Auto PO #4495 raised. Expected delivery tomorrow 09:00 AM.",
      source: "Admin Recorded",
    },
  },

  // ── 2. PRICE & DISCOUNT OVERRIDES ──
  {
    id: "HIST-PRICOVR-2001",
    category: "price_override",
    title: "Flash Happy Hour Discount Applied — 20% Off Hotpot Sets",
    description: "Admin-level 20% discount activated on all Hotpot Sets between 2:00 PM – 4:00 PM for 'Midday Happy Hour' campaign.",
    timestamp: "Oct 29, 2026 • 02:00 PM",
    rawTime: Date.now() - 1000 * 60 * 90,
    timeAgo: "1.5 hours ago",
    status: "Completed",
    amount: 33.6,
    impact: "−$33.60 discount across 3 tables",
    staff: { name: "Sarah Connor", role: "Super Admin" },
    meta: {
      referenceId: "DISC-PROMO-HH-01",
      stationOrTerminal: "POS Admin Console",
      itemsList: [
        { name: "Sichuan Mala & Collagen Twin Broth Set", quantity: 3, unitPrice: 22.0 },
        { name: "Seafood Tom Yum Hotpot Set", quantity: 3, unitPrice: 32.0 },
      ],
      severity: "important",
      notes: "Discount code: HAPPY-HH-OCT. Approved by F&B Director via system notification.",
      source: "Admin Recorded",
    },
  },
  {
    id: "HIST-PRICOVR-2002",
    category: "price_override",
    title: "VIP Loyalty Discount: 15% Off Total Bill — Order TB-1047",
    description: "Gold Member loyalty redemption applied to Order TB-1047 for Sarah Connor. Manual override approved by Cashier Lead.",
    timestamp: "Oct 29, 2026 • 02:55 PM",
    rawTime: Date.now() - 1000 * 60 * 38,
    timeAgo: "38 mins ago",
    status: "Completed",
    amount: 6.38,
    impact: "−$6.38 loyalty deduction",
    staff: { name: "Lina Heng", role: "Cashier Lead" },
    customer: { name: "Sarah Connor", phone: "+855 92 110 220", email: "sarah.c@sky.net", addressOrTable: "Table 02 (Indoor Dining)" },
    meta: {
      referenceId: "DISC-VIP-TB-1047",
      stationOrTerminal: "POS Counter #2",
      paymentMethod: "Visa Card (Ending 4242)",
      itemsList: [
        { name: "Quattro Formaggi Riserva", quantity: 1, unitPrice: 19.5 },
        { name: "Crispy Calamari Fritti", quantity: 1, unitPrice: 14.0 },
      ],
      severity: "normal",
      notes: "Loyalty card scan verified. Remaining loyalty points: 1,240.",
      source: "POS Terminal",
    },
  },
  {
    id: "HIST-PRICOVR-2003",
    category: "price_override",
    title: "Item Price Override: Chef's Daily Special Repriced",
    description: "Truffle Burrata Margherita temporarily repriced from $18.50 to $14.00 for Oct 29 Chef's Special promotion. Resets at midnight.",
    timestamp: "Oct 29, 2026 • 09:00 AM",
    rawTime: Date.now() - 1000 * 60 * 60 * 7,
    timeAgo: "7 hours ago",
    status: "Completed",
    amount: 4.5,
    impact: "−$4.50 per unit (22% markdown)",
    staff: { name: "Marco Rossi", role: "Executive Pizza Chef" },
    meta: {
      referenceId: "PRICE-SPECIAL-TRUFF",
      stationOrTerminal: "POS Admin Console",
      itemsList: [{ name: "Truffle Burrata Margherita", quantity: 1, unitPrice: 14.0 }],
      severity: "normal",
      notes: "Campaign tied to Ingredient promo from Campania supplier. Resets automatically at 23:59.",
      source: "Admin Recorded",
    },
  },
  {
    id: "HIST-PRICOVR-2004",
    category: "price_override",
    title: "Complimentary Drink Override — Guest Complaint Resolution",
    description: "1x San Pellegrino Limonata issued as complimentary to Table 06 following a 35-minute kitchen delay. Price set to $0.00.",
    timestamp: "Oct 29, 2026 • 01:30 PM",
    rawTime: Date.now() - 1000 * 60 * 120,
    timeAgo: "2 hours ago",
    status: "Completed",
    amount: 4.5,
    impact: "−$4.50 complimentary override",
    staff: { name: "Sophea Kem", role: "Guest Relations Concierge" },
    customer: { name: "Guest Table 06", addressOrTable: "Table 06 (Main Dining Room)" },
    meta: {
      referenceId: "PRICE-COMP-TBL06",
      stationOrTerminal: "Floor Service Station",
      severity: "normal",
      notes: "Kitchen delay acknowledged. Guest satisfaction recorded as resolved. F&B manager notified.",
      source: "Admin Recorded",
    },
  },

  // ── 3. ORDER MODIFICATIONS & CANCELLATIONS ──
  {
    id: "HIST-ORDMOD-3001",
    category: "order_mod",
    title: "Order TB-1046 Modification: Extra Truffle Fries Added",
    description: "David Kim called in to add 1x Truffle Parmesan Fries to takeaway Order TB-1046 after initial placement. Kitchen ticket updated.",
    timestamp: "Oct 29, 2026 • 01:25 PM",
    rawTime: Date.now() - 1000 * 60 * 127,
    timeAgo: "2.1 hours ago",
    status: "Completed",
    amount: 8.5,
    impact: "+$8.50 order amendment",
    staff: { name: "Lina Heng", role: "Cashier Lead" },
    customer: { name: "David Kim", phone: "+855 77 443 322", email: "david.kim@seoul.kr", addressOrTable: "Takeaway Counter #1" },
    meta: {
      referenceId: "MOD-TB-1046",
      stationOrTerminal: "POS Counter #1",
      paymentMethod: "Cash USD",
      itemsList: [{ name: "Truffle Parmesan Fries (Add-on)", quantity: 1, unitPrice: 8.5 }],
      severity: "normal",
      notes: "Kitchen ticket updated via KDS at 13:26. No impact on prep time.",
      source: "POS Terminal",
    },
  },
  {
    id: "HIST-ORDMOD-3002",
    category: "order_mod",
    title: "Order TB-1044 Cancellation — Customer No-Show (Delivery)",
    description: "GrabFood delivery for Order TB-1044 cancelled after 3 failed delivery attempts. Full refund initiated via ABA KHQR reversal.",
    timestamp: "Oct 29, 2026 • 11:50 AM",
    rawTime: Date.now() - 1000 * 60 * 220,
    timeAgo: "3.6 hours ago",
    status: "Cancelled",
    amount: 47.5,
    impact: "−$47.50 refund initiated",
    staff: { name: "Sarah Connor", role: "Super Admin" },
    customer: { name: "Rathana Keo", phone: "+855 15 445 566", addressOrTable: "Tower 2, Olympia City, Phnom Penh" },
    meta: {
      referenceId: "CANCEL-TB-1044",
      stationOrTerminal: "Dispatch Expediter Deck",
      paymentMethod: "ABA KHQR (Reversal)",
      itemsList: [
        { name: "Smoked Chipotle Wagyu Burger", quantity: 1, unitPrice: 16.5 },
        { name: "Quattro Formaggi Riserva", quantity: 1, unitPrice: 19.5 },
      ],
      severity: "important",
      notes: "Rider waited 8 minutes at gate. Customer did not respond to 3 calls. Refund ETA: 1-2 business days.",
      source: "Admin Recorded",
    },
  },
  {
    id: "HIST-ORDMOD-3003",
    category: "order_mod",
    title: "Online Order TB-1049 Item Substitution — Out of Stock",
    description: "Pepperoni Diavola Crisp (x1) on Order TB-1049 was out of stock. Substituted with Quattro Formaggi Riserva with customer approval.",
    timestamp: "Oct 29, 2026 • 03:05 PM",
    rawTime: Date.now() - 1000 * 60 * 25,
    timeAgo: "25 mins ago",
    status: "Completed",
    impact: "Item substitution approved by customer",
    staff: { name: "Marco Rossi", role: "Executive Pizza Chef" },
    customer: { name: "Jessica Chen", phone: "+855 89 223 344", email: "jessica.chen@live.com", addressOrTable: "House 10, BKK2" },
    meta: {
      referenceId: "MOD-SUB-TB-1049",
      stationOrTerminal: "Station A (Woodfire Pizza)",
      itemsList: [
        { name: "Pepperoni Diavola Crisp (removed)", quantity: 1, unitPrice: 17.0 },
        { name: "Quattro Formaggi Riserva (substituted)", quantity: 1, unitPrice: 19.5 },
      ],
      severity: "normal",
      notes: "Customer confirmed substitution via WhatsApp at 15:03. No price difference charged.",
      source: "Live Storefront",
    },
  },
  {
    id: "HIST-ORDMOD-3004",
    category: "order_mod",
    title: "Dine-In Table 08: Shellfish Allergy Modification Request",
    description: "Table 08 requested removal of shellfish from Seafood Tom Yum Set after initial order placement. Kitchen notified immediately.",
    timestamp: "Oct 29, 2026 • 12:15 PM",
    rawTime: Date.now() - 1000 * 60 * 195,
    timeAgo: "3.25 hours ago",
    status: "Completed",
    impact: "Allergen modification actioned",
    staff: { name: "Sopheak Chan", role: "Hotpot Floor Captain" },
    customer: { name: "Guest Table 08", addressOrTable: "Table 08 (Riverside Section)" },
    meta: {
      referenceId: "MOD-ALLERGY-TBL08",
      stationOrTerminal: "Hotpot Service Station",
      severity: "critical",
      notes: "Guest declared shellfish allergy (EpiPen on person). Kitchen Chef Marco certified ALLERGEN-FREE replating.",
      source: "POS Terminal",
    },
  },

  // ── 4. FULFILLMENT & DELIVERY OVERRIDES ──
  {
    id: "HIST-FULFILL-4001",
    category: "fulfillment",
    title: "Delivery Route Override: Order TB-1048 Redirected",
    description: "Original delivery route (via St. 310) blocked by road construction. Dispatch manually rerouted TastyByte Express rider via St. 360.",
    timestamp: "Oct 29, 2026 • 03:10 PM",
    rawTime: Date.now() - 1000 * 60 * 20,
    timeAgo: "20 mins ago",
    status: "Completed",
    impact: "+4 min ETA (18 to 22 min total)",
    staff: { name: "Lina Heng", role: "Kitchen Dispatch Coordinator" },
    customer: { name: "Alex Vance", phone: "+855 12 345 678", email: "alex.vance@example.com", addressOrTable: "House 24, St 310, BKK1" },
    meta: {
      referenceId: "FULFILL-REROUTE-TB-1048",
      stationOrTerminal: "Dispatch Expediter Deck",
      severity: "normal",
      notes: "Customer notified via SMS. New ETA confirmed. Rider ID: TBX-R-047.",
      source: "Admin Recorded",
    },
  },
  {
    id: "HIST-FULFILL-4002",
    category: "fulfillment",
    title: "GrabFood Priority Upgrade Override: TB-1045",
    description: "TB-1045 bumped to Priority Dispatch tier after 10-minute queue delay. Override applied to assign nearest available GrabFood Express rider.",
    timestamp: "Oct 29, 2026 • 12:40 PM",
    rawTime: Date.now() - 1000 * 60 * 170,
    timeAgo: "2.8 hours ago",
    status: "Completed",
    impact: "Courier transit time: 14 mins",
    staff: { name: "Lina Heng", role: "Kitchen Dispatch Coordinator" },
    customer: { name: "Rathana Keo", phone: "+855 15 445 566", addressOrTable: "Tower 2, Olympia City" },
    meta: {
      referenceId: "FULFILL-PRIO-TB-1045",
      stationOrTerminal: "Dispatch Expediter Deck",
      severity: "normal",
      notes: "Courier verified thermal seal & customer delivery PIN #8492.",
      source: "Live Storefront",
    },
  },
  {
    id: "HIST-FULFILL-4003",
    category: "fulfillment",
    title: "VIP Suite Fulfillment Override: Chef Tasting Priority",
    description: "Private dining reservation SRV-912 escalated to highest kitchen priority. Chef Tasting Hotpot fulfilled before standard dining floor.",
    timestamp: "Oct 29, 2026 • 07:30 PM",
    rawTime: Date.now() + 1000 * 60 * 180,
    timeAgo: "Scheduled",
    status: "Pending",
    amount: 350.0,
    impact: "Priority kitchen queue override",
    staff: { name: "Sophea Kem", role: "Guest Relations Concierge" },
    customer: { name: "Sovannarith Ouk", phone: "+855 12 900 111", email: "sovannarith@holding.com.kh", addressOrTable: "VIP Suite 1 (Imperial Room)" },
    meta: {
      referenceId: "FULFILL-VIP-SRV-912",
      stationOrTerminal: "VIP Dining Suite 1",
      paymentMethod: "ABA KHQR Advance Deposit",
      severity: "important",
      notes: "2 guests shellfish allergy. Chef briefed. Private waiter assigned. Pre-plating at 19:15.",
      source: "Admin Recorded",
    },
  },
  {
    id: "HIST-FULFILL-4004",
    category: "fulfillment",
    title: "Failed Delivery Escalation: Order TB-1044 — 3rd Attempt",
    description: "Third and final delivery attempt for TB-1044 failed. Order escalated to Admin for refund processing and rider recall.",
    timestamp: "Oct 29, 2026 • 11:45 AM",
    rawTime: Date.now() - 1000 * 60 * 225,
    timeAgo: "3.75 hours ago",
    status: "Cancelled",
    amount: 47.5,
    impact: "Delivery failed — refund escalated",
    staff: { name: "Sarah Connor", role: "Super Admin" },
    customer: { name: "Rathana Keo", phone: "+855 15 445 566", addressOrTable: "Tower 2, Olympia City" },
    meta: {
      referenceId: "FULFILL-FAIL-TB-1044",
      stationOrTerminal: "Dispatch Expediter Deck",
      severity: "critical",
      notes: "3 failed calls at delivery location. Rider returned to base at 11:52. Refund case opened.",
      source: "Admin Recorded",
    },
  },
];

export default function HistoryTab({
  searchFilter = "",
  onSelectOrder,
  onNavigateTab,
  onClearSearch,
}: HistoryTabProps) {
  const { orders } = useOrders();
  const { t } = useLanguage();

  const [events, setEvents] = useState<HistoryEvent[]>(SEED_HISTORY_EVENTS);
  const [selectedCategory, setSelectedCategory] = useState<HistoryCategory>("all");
  const [timeRange, setTimeRange] = useState<"all" | "today" | "yesterday" | "week" | "month">("all");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [localSearch, setLocalSearch] = useState(searchFilter);
  const [viewMode, setViewMode] = useState<"timeline" | "table">("timeline");
  const [inspectEvent, setInspectEvent] = useState<HistoryEvent | null>(null);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  useEffect(() => {
    if (searchFilter !== undefined) setLocalSearch(searchFilter);
  }, [searchFilter]);

  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        if (Array.isArray(parsed) && parsed.length > 0) {
          const hasSales = parsed.some((e: HistoryEvent) => e.category === "sales_success");
          if (!hasSales) {
            const salesSeeds = SEED_HISTORY_EVENTS.filter((e) => e.category === "sales_success");
            const merged = [...salesSeeds, ...parsed];
            setEvents(merged);
            localStorage.setItem(STORAGE_KEY, JSON.stringify(merged));
            return;
          }
          setEvents(parsed);
          return;
        }
      }
    } catch {}
    setEvents(SEED_HISTORY_EVENTS);
  }, []);

  // Synchronize live completed orders from OrderContext into Successful Sales history
  useEffect(() => {
    if (!orders || orders.length === 0) return;
    setEvents((prevEvents) => {
      const existingRefIds = new Set(prevEvents.map((e) => e.meta.referenceId));
      const newOrderEvents: HistoryEvent[] = [];

      orders.forEach((o) => {
        const refId = `ORD-${o.orderNumber || o.id}`;
        if (o.status !== "Cancelled" && !existingRefIds.has(refId)) {
          const rawTime = new Date(o.createdAt).getTime() || Date.now();
          const eventStatus: HistoryStatus = o.status === "Delivered" ? "Completed" : "In Progress";
          const orderEvent: HistoryEvent = {
            id: `HIST-SALE-${o.id}`,
            category: "sales_success",
            title: `Order #${o.orderNumber || o.id} Completed — ${o.items.map((i) => i.name).slice(0, 2).join(", ")}${o.items.length > 2 ? ` +${o.items.length - 2} more` : ""}`,
            description: `Order successfully fulfilled via ${o.deliveryPartner || "TastyByte Digital Storefront"} for ${o.customer?.name || "Customer"}. ${o.items.reduce((s, i) => s + i.quantity, 0)} dishes delivered with zero issues.`,
            timestamp: new Date(rawTime).toLocaleString("en-US", { month: "short", day: "numeric", year: "numeric", hour: "2-digit", minute: "2-digit" }),
            rawTime,
            timeAgo: "Live Order",
            status: eventStatus,
            amount: o.bill?.total || o.items.reduce((s, i) => s + i.price * i.quantity, 0),
            impact: `+$${(o.bill?.total || 0).toFixed(2)} clean revenue`,
            staff: { name: "Automated Checkout", role: "Storefront POS Engine" },
            customer: {
              name: o.customer?.name || "Customer",
              phone: o.customer?.phone,
              email: o.customer?.email,
              addressOrTable: o.customer?.address || "Storefront Order",
            },
            meta: {
              referenceId: refId,
              stationOrTerminal: o.deliveryPartner ? `${o.deliveryPartner} Express` : "Digital POS Deck",
              paymentMethod: o.bill?.paymentMethod || "Electronic Payment",
              itemsList: o.items.map((i) => ({
                name: i.name,
                quantity: i.quantity,
                unitPrice: i.price,
                sku: i.id,
              })),
              severity: "normal",
              notes: "Clean transaction. Dishes prepared strictly to standard with zero kitchen delays.",
              source: "Live Storefront",
            },
          };
          newOrderEvents.push(orderEvent);
        }
      });

      if (newOrderEvents.length === 0) return prevEvents;
      const merged = [...newOrderEvents, ...prevEvents];
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(merged));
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
      setIsRefreshing(false);
      showToast("Audit history synchronized with live operations feed.");
    }, 600);
  };

  const handleCopyId = (id: string) => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(id).catch(() => {});
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 2000);
    }
  };

  const handleExportCSV = () => {
    let csv = "data:text/csv;charset=utf-8,Log ID,Category,Timestamp,Reference ID,Title,Status,Amount,Staff,Customer,Notes\n";
    filteredEvents.forEach((ev) => {
      const row = [
        `"${ev.id}"`, `"${ev.category}"`, `"${ev.timestamp}"`, `"${ev.meta.referenceId}"`,
        `"${(ev.title || "").replace(/"/g, '""')}"`, `"${ev.status}"`,
        `"${ev.amount !== undefined ? ev.amount.toFixed(2) : ""}"`,
        `"${ev.staff.name} (${ev.staff.role})"`,
        `"${ev.customer?.name || ""}"`,
        `"${(ev.meta.notes || "").replace(/"/g, '""')}"`,
      ].join(",");
      csv += row + "\n";
    });
    const link = document.createElement("a");
    link.setAttribute("href", encodeURI(csv));
    link.setAttribute("download", `TastyByte_History_Audit_${Date.now()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    showToast(`Exported ${filteredEvents.length} history records to CSV.`);
  };

  const handleAddNewEvent = (newEvent: HistoryEvent) => {
    const updated = [newEvent, ...events];
    setEvents(updated);
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(updated)); } catch {}
    setIsAddModalOpen(false);
    showToast(`New audit log recorded: ${newEvent.meta.referenceId}`);
  };

  const filteredEvents = useMemo(() => {
    return events.filter((ev) => {
      if (selectedCategory !== "all" && ev.category !== selectedCategory) return false;
      if (statusFilter !== "all" && ev.status !== statusFilter) return false;
      const now = Date.now();
      const diff = now - ev.rawTime;
      if (timeRange === "today" && diff > 86400000) return false;
      if (timeRange === "yesterday" && (diff < 86400000 || diff > 172800000)) return false;
      if (timeRange === "week" && diff > 604800000) return false;
      if (timeRange === "month" && diff > 2592000000) return false;
      if (localSearch.trim()) {
        const q = localSearch.toLowerCase().trim();
        if (
          !ev.title.toLowerCase().includes(q) &&
          !ev.description.toLowerCase().includes(q) &&
          !ev.meta.referenceId.toLowerCase().includes(q) &&
          !ev.id.toLowerCase().includes(q) &&
          !(ev.customer?.name.toLowerCase().includes(q)) &&
          !ev.staff.name.toLowerCase().includes(q) &&
          !(ev.meta.itemsList?.some((it) => it.name.toLowerCase().includes(q)))
        ) return false;
      }
      return true;
    });
  }, [events, selectedCategory, statusFilter, timeRange, localSearch]);

  const counts = useMemo(() => ({
    all: events.length,
    sales_success: events.filter((e) => e.category === "sales_success").length,
    inventory_adj: events.filter((e) => e.category === "inventory_adj").length,
    price_override: events.filter((e) => e.category === "price_override").length,
    order_mod: events.filter((e) => e.category === "order_mod").length,
    fulfillment: events.filter((e) => e.category === "fulfillment").length,
  }), [events]);

  const kpiStats = useMemo(() => {
    const successEvents = events.filter((e) => e.category === "sales_success");
    return {
      salesCount: successEvents.length,
      totalSalesRevenue: successEvents.reduce((s, e) => s + (e.amount || 0), 0),
      wastageCount: events.filter((e) => e.category === "inventory_adj" && e.status === "Warning").length,
      overrideCount: events.filter((e) => e.category === "price_override").length,
      cancelCount: events.filter((e) => e.category === "order_mod" && e.status === "Cancelled").length,
      failedDeliveries: events.filter((e) => e.category === "fulfillment" && e.status === "Cancelled").length,
      totalDiscountValue: events.filter((e) => e.category === "price_override" && e.amount).reduce((s, e) => s + (e.amount || 0), 0),
    };
  }, [events]);

  const getCategoryDetails = (cat: string) => {
    switch (cat) {
      case "sales_success": return { label: "Successful Sales & Clean Products", shortLabel: "Successful Sales", icon: PackageCheck, color: "emerald", badgeBg: "bg-emerald-50 text-emerald-700 border-emerald-200", dotColor: "bg-emerald-500", iconBg: "bg-emerald-50 text-emerald-600" };
      case "inventory_adj": return { label: "Inventory Adjustments & Wastage", shortLabel: "Inv. Adjustments", icon: PackageMinus, color: "amber", badgeBg: "bg-amber-50 text-amber-700 border-amber-200", dotColor: "bg-amber-500", iconBg: "bg-amber-50 text-amber-600" };
      case "price_override": return { label: "Price & Discount Overrides", shortLabel: "Price Overrides", icon: BadgePercent, color: "violet", badgeBg: "bg-violet-50 text-violet-700 border-violet-200", dotColor: "bg-violet-500", iconBg: "bg-violet-50 text-violet-600" };
      case "order_mod": return { label: "Order Modifications & Cancellations", shortLabel: "Order Mods", icon: Edit3, color: "rose", badgeBg: "bg-rose-50 text-rose-700 border-rose-200", dotColor: "bg-rose-500", iconBg: "bg-rose-50 text-rose-600" };
      case "fulfillment": return { label: "Fulfillment & Delivery Overrides", shortLabel: "Fulfillment", icon: Truck, color: "sky", badgeBg: "bg-sky-50 text-sky-700 border-sky-200", dotColor: "bg-sky-500", iconBg: "bg-sky-50 text-sky-600" };
      default: return { label: "All Operations", shortLabel: "All", icon: Layers, color: "gray", badgeBg: "bg-gray-100 text-gray-700 border-gray-200", dotColor: "bg-gray-500", iconBg: "bg-gray-50 text-gray-600" };
    }
  };

  const getStatusBadge = (status: HistoryStatus) => {
    switch (status) {
      case "Completed": return <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200"><CheckCircle2 className="w-3 h-3" /><span>Completed</span></span>;
      case "In Progress": return <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-blue-50 text-blue-700 border border-blue-200 animate-pulse"><Clock className="w-3 h-3" /><span>In Progress</span></span>;
      case "Pending": return <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-yellow-50 text-yellow-700 border border-yellow-200"><Clock className="w-3 h-3" /><span>Pending</span></span>;
      case "Warning": return <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-amber-50 text-amber-800 border border-amber-200"><AlertTriangle className="w-3 h-3" /><span>Warning</span></span>;
      case "Cancelled": return <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-rose-50 text-rose-700 border border-rose-200"><XCircle className="w-3 h-3" /><span>Cancelled</span></span>;
      default: return <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-gray-50 text-gray-700 border border-gray-200"><Clock className="w-3 h-3" /><span>{status}</span></span>;
    }
  };

  return (
    <div className="space-y-4">
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-slate-900 text-white px-4 py-3 rounded-2xl shadow-2xl flex items-center gap-3 border border-slate-700 text-xs font-semibold">
          <Sparkles className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>{toastMessage}</span>
          <button onClick={() => setToastMessage(null)} className="text-slate-400 hover:text-white p-1 rounded-md"><X className="w-3.5 h-3.5" /></button>
        </div>
      )}

      {/* Header */}
      <div className="bg-white rounded-2xl p-5 sm:p-6 border border-gray-100 shadow-xs flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="flex items-center gap-2.5 flex-wrap">
          <div className="w-10 h-10 rounded-xl bg-emerald-50 text-[#05a363] border border-emerald-100 flex items-center justify-center">
            <History className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-xl font-black text-gray-900 tracking-tight">Operations & Audit History</h2>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-extrabold bg-emerald-100 text-emerald-800 border border-emerald-200">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping" />LIVE MONITOR
              </span>
            </div>
            <p className="text-xs text-gray-500 mt-0.5">
              Tracking <strong className="text-gray-700">Successful Product Sales</strong>, <strong className="text-gray-700">Inventory Adjustments & Wastage</strong>, <strong className="text-gray-700">Price & Discount Overrides</strong>, <strong className="text-gray-700">Order Modifications</strong>, and <strong className="text-gray-700">Fulfillment Overrides</strong>.
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2 flex-wrap">
          <button onClick={handleRefresh} disabled={isRefreshing} className="p-2.5 rounded-xl border border-gray-200 text-gray-600 hover:bg-gray-50 text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer disabled:opacity-60">
            <RefreshCw className={`w-3.5 h-3.5 ${isRefreshing ? "animate-spin text-emerald-600" : ""}`} />
            <span className="hidden sm:inline">Refresh</span>
          </button>
          <button onClick={handleExportCSV} className="p-2.5 rounded-xl border border-gray-200 text-gray-700 hover:bg-gray-50 text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer">
            <Download className="w-3.5 h-3.5 text-gray-500" /><span>Export CSV</span>
          </button>
          <button onClick={() => window.print()} className="p-2.5 rounded-xl border border-gray-200 text-gray-700 hover:bg-gray-50 text-xs font-bold transition-all hidden md:flex items-center gap-1.5 cursor-pointer">
            <Printer className="w-3.5 h-3.5 text-gray-500" /><span>Print</span>
          </button>
          <button onClick={() => setIsAddModalOpen(true)} className="py-2.5 px-4 rounded-xl bg-[#05a363] hover:bg-emerald-700 text-white text-xs font-black transition-all shadow-md flex items-center gap-2 cursor-pointer active:scale-95">
            <Plus className="w-4 h-4 stroke-[2.5]" /><span>Record New Event</span>
          </button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4">
        {[
          {
            category: "sales_success" as HistoryCategory,
            label: "Successful Sales",
            sub: `+$${kpiStats.totalSalesRevenue.toFixed(0)} clean`,
            note: "Products sold with zero issues",
            icon: PackageCheck,
            iconBg: "bg-emerald-50 text-emerald-600",
            hover: "hover:border-emerald-300",
            activeBorder: "border-emerald-500 ring-2 ring-emerald-500/25 bg-emerald-50/20 shadow-md",
            bar: "bg-[#05a363]",
            count: counts.sales_success,
            badge: "text-[#05a363]",
            activeBadge: "bg-emerald-100 text-emerald-800",
          },
          {
            category: "inventory_adj" as HistoryCategory,
            label: "Inv. Adjustments",
            sub: `${kpiStats.wastageCount} warning`,
            note: "Wastage, restocks & variances",
            icon: PackageMinus,
            iconBg: "bg-amber-50 text-amber-600",
            hover: "hover:border-amber-300",
            activeBorder: "border-amber-400 ring-2 ring-amber-400/25 bg-amber-50/20 shadow-md",
            bar: "bg-amber-500",
            count: counts.inventory_adj,
            badge: "text-amber-600",
            activeBadge: "bg-amber-100 text-amber-700",
          },
          {
            category: "price_override" as HistoryCategory,
            label: "Price Overrides",
            sub: `−$${kpiStats.totalDiscountValue.toFixed(0)} off`,
            note: "Discounts, markdowns & comps",
            icon: BadgePercent,
            iconBg: "bg-violet-50 text-violet-600",
            hover: "hover:border-violet-300",
            activeBorder: "border-violet-400 ring-2 ring-violet-400/25 bg-violet-50/20 shadow-md",
            bar: "bg-violet-500",
            count: counts.price_override,
            badge: "text-violet-600",
            activeBadge: "bg-violet-100 text-violet-700",
          },
          {
            category: "order_mod" as HistoryCategory,
            label: "Order Mods",
            sub: `${kpiStats.cancelCount} cancelled`,
            note: "Edits, subs & cancellations",
            icon: Edit3,
            iconBg: "bg-rose-50 text-rose-600",
            hover: "hover:border-rose-300",
            activeBorder: "border-rose-400 ring-2 ring-rose-400/25 bg-rose-50/20 shadow-md",
            bar: "bg-rose-500",
            count: counts.order_mod,
            badge: "text-rose-600",
            activeBadge: "bg-rose-100 text-rose-700",
          },
          {
            category: "fulfillment" as HistoryCategory,
            label: "Fulfillment",
            sub: `${kpiStats.failedDeliveries} failed`,
            note: "Route overrides & escalations",
            icon: Truck,
            iconBg: "bg-sky-50 text-sky-600",
            hover: "hover:border-sky-300",
            activeBorder: "border-sky-400 ring-2 ring-sky-400/25 bg-sky-50/20 shadow-md",
            bar: "bg-sky-500",
            count: counts.fulfillment,
            badge: "text-sky-600",
            activeBadge: "bg-sky-100 text-sky-700",
          },
        ].map((k) => {
          const Icon = k.icon;
          const isActive = selectedCategory === k.category;
          return (
            <div
              key={k.label}
              role="button"
              tabIndex={0}
              aria-pressed={isActive}
              onClick={() => {
                const nextCategory = isActive ? "all" : k.category;
                setSelectedCategory(nextCategory);
                showToast(
                  nextCategory === "all"
                    ? "Showing all audit records"
                    : `Filtered to: ${k.label}`
                );
              }}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  const nextCategory = isActive ? "all" : k.category;
                  setSelectedCategory(nextCategory);
                  showToast(
                    nextCategory === "all"
                      ? "Showing all audit records"
                      : `Filtered to: ${k.label}`
                  );
                }
              }}
              className={`rounded-2xl p-4 sm:p-5 border shadow-xs relative overflow-hidden group cursor-pointer select-none touch-manipulation transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md active:scale-[0.97] active:brightness-95 ${
                isActive
                  ? `${k.activeBorder}`
                  : `bg-white border-gray-100 ${k.hover}`
              }`}
            >
              <div className="flex items-center justify-between">
                <span className={`text-[11px] font-bold uppercase tracking-wider transition-colors ${
                  isActive ? "text-gray-900 font-extrabold" : "text-gray-400"
                }`}>
                  {k.label}
                </span>
                <div className="flex items-center gap-1.5">
                  {isActive && (
                    <span className={`text-[9px] font-black uppercase px-1.5 py-0.5 rounded-full ${k.activeBadge}`}>
                      Active
                    </span>
                  )}
                  <div className={`w-8 h-8 rounded-xl flex items-center justify-center transition-transform group-hover:scale-110 group-active:scale-95 ${k.iconBg}`}>
                    <Icon className="w-4 h-4" />
                  </div>
                </div>
              </div>
              <div className="mt-2 flex items-baseline gap-2">
                <span className="text-2xl font-black text-gray-900">{k.count}</span>
                <span className={`text-[11px] font-bold ${k.badge}`}>{k.sub}</span>
              </div>
              <p className="text-[11px] text-gray-400 mt-1">{k.note}</p>
              <div
                className={`absolute bottom-0 left-0 right-0 h-1 ${k.bar} transition-transform origin-left ${
                  isActive ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                }`}
              />
            </div>
          );
        })}
      </div>

      {/* Filter Tabs & Controls */}
      <div className="bg-white rounded-2xl p-4 border border-gray-100 shadow-xs space-y-3">
        <div className="flex items-center gap-2 overflow-x-auto pb-1">
          {[
            { id: "all" as HistoryCategory, label: "All History", icon: Layers, count: counts.all },
            { id: "sales_success" as HistoryCategory, label: "Successful Sales", icon: PackageCheck, count: counts.sales_success },
            { id: "inventory_adj" as HistoryCategory, label: "Inv. Adjustments & Wastage", icon: PackageMinus, count: counts.inventory_adj },
            { id: "price_override" as HistoryCategory, label: "Price & Discount Overrides", icon: BadgePercent, count: counts.price_override },
            { id: "order_mod" as HistoryCategory, label: "Order Mods & Cancellations", icon: Edit3, count: counts.order_mod },
            { id: "fulfillment" as HistoryCategory, label: "Fulfillment & Delivery", icon: Truck, count: counts.fulfillment },
          ].map((cat) => {
            const Icon = cat.icon;
            const isActive = selectedCategory === cat.id;
            return (
              <button key={cat.id} onClick={() => setSelectedCategory(cat.id)}
                className={`py-2 px-3.5 rounded-xl text-xs font-bold transition-all flex items-center gap-2 shrink-0 cursor-pointer ${isActive ? "bg-slate-900 text-white shadow-sm" : "bg-gray-50 text-gray-600 hover:bg-gray-100 hover:text-gray-900 border border-gray-100"}`}
              >
                <Icon className={`w-3.5 h-3.5 ${isActive ? "text-emerald-400" : "text-gray-400"}`} />
                <span>{cat.label}</span>
                <span className={`px-1.5 rounded-full text-[10px] font-black ${isActive ? "bg-white/20 text-white" : "bg-gray-200 text-gray-700"}`}>{cat.count}</span>
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          <div className="relative flex-1 min-w-[160px]">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-gray-400" />
            <input type="text" value={localSearch} onChange={(e) => setLocalSearch(e.target.value)} placeholder="Search logs, refs, staff, items..." className="w-full pl-8 pr-3 py-2.5 rounded-xl border border-gray-200 bg-gray-50 text-xs text-gray-800 placeholder-gray-400 focus:outline-none focus:border-emerald-400 focus:bg-white transition-all" />
          </div>
          <select value={timeRange} onChange={(e) => setTimeRange(e.target.value as any)} className="px-3 py-2.5 rounded-xl border border-gray-200 bg-gray-50 text-xs text-gray-700 font-semibold cursor-pointer focus:outline-none">
            <option value="all">All Time</option><option value="today">Today</option><option value="yesterday">Yesterday</option><option value="week">This Week</option><option value="month">This Month</option>
          </select>
          <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} className="px-3 py-2.5 rounded-xl border border-gray-200 bg-gray-50 text-xs text-gray-700 font-semibold cursor-pointer focus:outline-none">
            <option value="all">All Statuses</option><option value="Completed">Completed</option><option value="In Progress">In Progress</option><option value="Pending">Pending</option><option value="Warning">Warning</option><option value="Cancelled">Cancelled</option>
          </select>
          <div className="flex items-center gap-1 border border-gray-200 rounded-xl overflow-hidden">
            <button onClick={() => setViewMode("timeline")} className={`px-3 py-2.5 text-xs font-bold transition-all cursor-pointer ${viewMode === "timeline" ? "bg-slate-900 text-white" : "bg-gray-50 text-gray-500 hover:bg-gray-100"}`}><Clock className="w-3.5 h-3.5" /></button>
            <button onClick={() => setViewMode("table")} className={`px-3 py-2.5 text-xs font-bold transition-all cursor-pointer ${viewMode === "table" ? "bg-slate-900 text-white" : "bg-gray-50 text-gray-500 hover:bg-gray-100"}`}><FileSpreadsheet className="w-3.5 h-3.5" /></button>
          </div>
        </div>

        <div className="flex items-center gap-2 text-[11px] text-gray-500">
          <Filter className="w-3 h-3" />
          <span>Showing <strong className="text-gray-800">{filteredEvents.length}</strong> of <strong className="text-gray-800">{events.length}</strong> audit entries</span>
          {(selectedCategory !== "all" || statusFilter !== "all" || timeRange !== "all" || localSearch) && (
            <button onClick={() => { setSelectedCategory("all"); setStatusFilter("all"); setTimeRange("all"); setLocalSearch(""); onClearSearch?.(); }} className="ml-auto flex items-center gap-1 px-2 py-0.5 rounded-lg bg-gray-100 hover:bg-rose-50 text-gray-600 hover:text-rose-600 text-[11px] font-bold transition-colors cursor-pointer">
              <RotateCcw className="w-3 h-3" />Clear Filters
            </button>
          )}
        </div>
      </div>

      {/* Clean Operations Banner when Successful Sales is selected */}
      {selectedCategory === "sales_success" && (
        <div className="bg-gradient-to-r from-emerald-50 via-teal-50/50 to-white border border-emerald-200/90 rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-xs">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-500 text-white flex items-center justify-center shrink-0 shadow-sm">
              <PackageCheck className="w-5 h-5 stroke-[2.5]" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h4 className="font-extrabold text-emerald-950 text-sm">
                  Flawless Operations — Clean Product Sales & Deliveries
                </h4>
                <span className="px-2 py-0.5 rounded-full text-[10px] font-black bg-emerald-100 text-emerald-800 border border-emerald-200">
                  0 DEFECTS
                </span>
              </div>
              <p className="text-emerald-700 text-xs mt-0.5">
                Every dish and order fulfilled strictly to standard — zero kitchen delays, zero food wastage, zero customer complaints.
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2 self-start sm:self-auto shrink-0">
            <span className="px-3 py-1.5 rounded-xl bg-white border border-emerald-200 text-emerald-900 font-extrabold text-xs shadow-xs">
              {counts.sales_success} Orders • +${kpiStats.totalSalesRevenue.toFixed(2)} Revenue
            </span>
          </div>
        </div>
      )}

      {/* Timeline View */}
      {viewMode === "timeline" ? (
        <div className="space-y-3">
          {filteredEvents.length === 0 ? (
            <div className="bg-white rounded-2xl p-12 text-center border border-gray-100">
              <div className="w-14 h-14 rounded-2xl bg-gray-50 border border-gray-200 flex items-center justify-center mx-auto mb-4"><FileText className="w-7 h-7 text-gray-300" /></div>
              <p className="text-gray-400 text-sm font-semibold">No audit records match your filters.</p>
              <p className="text-gray-400 text-xs mt-1">Try adjusting the category, time range, or search query.</p>
            </div>
          ) : filteredEvents.map((ev) => {
            const cd = getCategoryDetails(ev.category);
            const Icon = cd.icon;
            const borderColor = ev.category === "sales_success" ? "border-l-emerald-500" : ev.meta.severity === "critical" ? "border-l-rose-500" : ev.meta.severity === "important" ? "border-l-amber-400" : "border-l-gray-200";
            return (
              <div key={ev.id} className={`bg-white rounded-2xl border border-l-4 ${borderColor} border-gray-100 shadow-xs p-4 sm:p-5 hover:shadow-sm transition-all`}>
                <div className="flex items-start gap-3 sm:gap-4">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${cd.iconBg}`}><Icon className="w-5 h-5" /></div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2 flex-wrap">
                      <div className="min-w-0">
                        <div className="flex items-center gap-2 flex-wrap mb-1">
                          <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-lg text-[10px] font-extrabold border ${cd.badgeBg}`}>
                            <span className={`w-1.5 h-1.5 rounded-full ${cd.dotColor}`} />{cd.shortLabel}
                          </span>
                          {getStatusBadge(ev.status)}
                          {ev.meta.severity === "critical" && (
                            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-lg text-[10px] font-extrabold bg-rose-100 text-rose-700 border border-rose-200">
                              <AlertTriangle className="w-2.5 h-2.5" />CRITICAL
                            </span>
                          )}
                        </div>
                        <h3 className="text-sm font-bold text-gray-900 leading-snug">{ev.title}</h3>
                        <p className="text-xs text-gray-500 mt-0.5 line-clamp-2">{ev.description}</p>
                      </div>
                      <div className="flex items-center gap-1 shrink-0">
                        {ev.amount !== undefined && <span className="px-2.5 py-1 rounded-xl bg-emerald-50 text-emerald-700 text-xs font-black border border-emerald-100">${ev.amount.toFixed(2)}</span>}
                        <button onClick={() => setInspectEvent(ev)} className="w-8 h-8 flex items-center justify-center rounded-xl bg-gray-50 hover:bg-emerald-50 border border-gray-100 text-gray-400 hover:text-emerald-600 transition-colors cursor-pointer"><Eye className="w-3.5 h-3.5" /></button>
                      </div>
                    </div>
                    <div className="mt-2.5 flex items-center gap-3 flex-wrap text-[11px] text-gray-400">
                      <span className="flex items-center gap-1"><Calendar className="w-3 h-3" />{ev.timestamp}</span>
                      <span className="flex items-center gap-1"><User className="w-3 h-3" />{ev.staff.name} · {ev.staff.role}</span>
                      {ev.customer && <span className="flex items-center gap-1"><MapPin className="w-3 h-3" />{ev.customer.name}{ev.customer.addressOrTable && ` · ${ev.customer.addressOrTable}`}</span>}
                      {ev.impact && <span className="flex items-center gap-1 text-emerald-600 font-semibold"><ArrowUpRight className="w-3 h-3" />{ev.impact}</span>}
                      <button onClick={() => handleCopyId(ev.meta.referenceId)} className="ml-auto flex items-center gap-1 px-2 py-0.5 rounded-lg bg-gray-100 hover:bg-gray-200 text-gray-500 hover:text-gray-700 font-mono text-[10px] transition-colors cursor-pointer">
                        {copiedId === ev.meta.referenceId ? <Check className="w-2.5 h-2.5 text-emerald-500" /> : <Copy className="w-2.5 h-2.5" />}{ev.meta.referenceId}
                      </button>
                    </div>
                    {ev.meta.itemsList && ev.meta.itemsList.length > 0 && (
                      <div className="mt-2 flex flex-wrap gap-1.5">
                        {ev.meta.itemsList.slice(0, 3).map((item, idx) => (
                          <span
                            key={idx}
                            className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-lg text-[10px] font-semibold border ${
                              ev.category === "sales_success"
                                ? "bg-emerald-50/80 border-emerald-200 text-emerald-800"
                                : "bg-gray-50 border-gray-100 text-gray-600"
                            }`}
                          >
                            {ev.category === "sales_success" && (
                              <Check className="w-2.5 h-2.5 text-emerald-600 stroke-[3]" />
                            )}
                            x{item.quantity} {item.name}{item.unitPrice ? ` · $${item.unitPrice.toFixed(2)}` : ""}
                          </span>
                        ))}
                        {ev.meta.itemsList.length > 3 && <span className="text-[10px] text-gray-400 px-1.5 self-center">+{ev.meta.itemsList.length - 3} more</span>}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        /* Table View */
        <div className="bg-white rounded-2xl border border-gray-100 shadow-xs overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-xs">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-100">
                  {["Category", "Reference", "Event Title", "Status", "Amount", "Staff", "Time", ""].map((h) => (
                    <th key={h} className="px-4 py-3 text-left font-black text-gray-500 uppercase tracking-wider text-[10px]">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {filteredEvents.length === 0 ? (
                  <tr><td colSpan={8} className="px-4 py-10 text-center text-gray-400 text-xs">No audit records match your current filters.</td></tr>
                ) : filteredEvents.map((ev) => {
                  const cd = getCategoryDetails(ev.category);
                  const Icon = cd.icon;
                  return (
                    <tr key={ev.id} className="hover:bg-gray-50/70 transition-colors">
                      <td className="px-4 py-3"><span className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded-lg text-[10px] font-extrabold border ${cd.badgeBg}`}><Icon className="w-3 h-3" />{cd.shortLabel}</span></td>
                      <td className="px-4 py-3 font-mono text-[10px] text-gray-500">{ev.meta.referenceId}</td>
                      <td className="px-4 py-3 font-semibold text-gray-800 max-w-[240px] truncate">{ev.title}</td>
                      <td className="px-4 py-3">{getStatusBadge(ev.status)}</td>
                      <td className="px-4 py-3 font-bold text-gray-700">{ev.amount !== undefined ? `$${ev.amount.toFixed(2)}` : "—"}</td>
                      <td className="px-4 py-3 text-gray-500">{ev.staff.name}</td>
                      <td className="px-4 py-3 text-gray-400">{ev.timeAgo}</td>
                      <td className="px-4 py-3"><button onClick={() => setInspectEvent(ev)} className="p-1.5 rounded-lg hover:bg-emerald-50 text-gray-400 hover:text-emerald-600 transition-colors cursor-pointer"><Eye className="w-3.5 h-3.5" /></button></td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Inspect Modal */}
      {inspectEvent && (
        <div onClick={() => setInspectEvent(null)} className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
          <div onClick={(e) => e.stopPropagation()} className="w-full max-w-xl bg-white rounded-3xl shadow-2xl border border-gray-100 overflow-hidden text-gray-800">
            <div className="p-5 bg-slate-900 text-white flex items-start justify-between gap-3">
              <div className="flex items-start gap-3">
                {(() => { const cd = getCategoryDetails(inspectEvent.category); const Icon = cd.icon; return (
                  <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center shrink-0"><Icon className="w-5 h-5 text-emerald-400" /></div>
                ); })()}
                <div>
                  <p className="text-[10px] font-extrabold text-slate-400 uppercase tracking-widest">{getCategoryDetails(inspectEvent.category).label}</p>
                  <h3 className="text-base font-black text-white leading-snug mt-0.5">{inspectEvent.title}</h3>
                  <div className="flex items-center gap-2 mt-1 flex-wrap">{getStatusBadge(inspectEvent.status)}<span className="text-[10px] text-slate-400 font-mono">{inspectEvent.timestamp}</span></div>
                </div>
              </div>
              <button onClick={() => setInspectEvent(null)} className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-gray-400 hover:text-white flex items-center justify-center transition-colors cursor-pointer shrink-0"><X className="w-4 h-4" /></button>
            </div>
            <div className="p-5 sm:p-6 space-y-4 max-h-[65vh] overflow-y-auto">
              <div>
                <p className="text-[10px] font-extrabold text-gray-400 uppercase tracking-widest mb-1">Description</p>
                <p className="text-sm text-gray-700 leading-relaxed">{inspectEvent.description}</p>
              </div>
              {inspectEvent.impact && (
                <div className="flex items-center gap-2 px-3 py-2.5 bg-emerald-50 border border-emerald-100 rounded-xl">
                  <ArrowUpRight className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span className="text-xs font-bold text-emerald-800">{inspectEvent.impact}</span>
                </div>
              )}
              <div className="grid grid-cols-2 gap-3">
                {[
                  { label: "Reference ID", value: inspectEvent.meta.referenceId, mono: true },
                  { label: "Event Log ID", value: inspectEvent.id, mono: true },
                  ...(inspectEvent.amount !== undefined ? [{ label: "Amount", value: `$${inspectEvent.amount.toFixed(2)}`, mono: false }] : []),
                  ...(inspectEvent.meta.stationOrTerminal ? [{ label: "Station / Terminal", value: inspectEvent.meta.stationOrTerminal, mono: false }] : []),
                  ...(inspectEvent.meta.paymentMethod ? [{ label: "Payment Method", value: inspectEvent.meta.paymentMethod, mono: false }] : []),
                  ...(inspectEvent.meta.source ? [{ label: "Source", value: inspectEvent.meta.source, mono: false }] : []),
                ].map((d) => (
                  <div key={d.label} className="p-3 bg-gray-50 rounded-xl border border-gray-100">
                    <p className="text-[10px] font-extrabold text-gray-400 uppercase tracking-wider mb-0.5">{d.label}</p>
                    <p className={`text-xs font-bold text-gray-800 ${d.mono ? "font-mono" : ""}`}>{d.value}</p>
                  </div>
                ))}
              </div>
              <div className="p-3 bg-gray-50 rounded-xl border border-gray-100 flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-slate-200 flex items-center justify-center shrink-0"><User className="w-4 h-4 text-slate-600" /></div>
                <div>
                  <p className="text-[10px] font-extrabold text-gray-400 uppercase tracking-wider">Staff</p>
                  <p className="text-xs font-bold text-gray-800">{inspectEvent.staff.name}</p>
                  <p className="text-[10px] text-gray-500">{inspectEvent.staff.role}</p>
                </div>
              </div>
              {inspectEvent.customer && (
                <div className="p-3 bg-gray-50 rounded-xl border border-gray-100">
                  <p className="text-[10px] font-extrabold text-gray-400 uppercase tracking-wider mb-2">Customer / Table</p>
                  <div className="space-y-1 text-xs">
                    <div className="flex items-center gap-2"><User className="w-3.5 h-3.5 text-gray-400" /><span className="font-bold text-gray-800">{inspectEvent.customer.name}</span></div>
                    {inspectEvent.customer.phone && <div className="flex items-center gap-2 text-gray-500"><span>📞</span><span>{inspectEvent.customer.phone}</span></div>}
                    {inspectEvent.customer.email && <div className="flex items-center gap-2 text-gray-500"><span>✉</span><span>{inspectEvent.customer.email}</span></div>}
                    {inspectEvent.customer.addressOrTable && <div className="flex items-center gap-2 text-gray-500"><MapPin className="w-3.5 h-3.5 text-gray-400" /><span>{inspectEvent.customer.addressOrTable}</span></div>}
                  </div>
                </div>
              )}
              {inspectEvent.meta.itemsList && inspectEvent.meta.itemsList.length > 0 && (
                <div>
                  <p className="text-[10px] font-extrabold text-gray-400 uppercase tracking-widest mb-2">Items Involved</p>
                  <div className="space-y-1.5">
                    {inspectEvent.meta.itemsList.map((item, idx) => (
                      <div key={idx} className="flex items-center justify-between px-3 py-2 bg-gray-50 rounded-xl border border-gray-100 text-xs">
                        <div><span className="font-bold text-gray-800">{item.name}</span>{item.sku && <span className="ml-1.5 font-mono text-[10px] text-gray-400">({item.sku})</span>}</div>
                        <div className="flex items-center gap-3 text-gray-500"><span>x{item.quantity}</span>{item.unitPrice && <span className="font-bold text-gray-700">${item.unitPrice.toFixed(2)}</span>}</div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
              {inspectEvent.meta.notes && (
                <div className="p-3 bg-amber-50 border border-amber-100 rounded-xl">
                  <p className="text-[10px] font-extrabold text-amber-600 uppercase tracking-wider mb-1 flex items-center gap-1"><ShieldCheck className="w-3 h-3" />Internal Notes</p>
                  <p className="text-xs text-amber-900 leading-relaxed">{inspectEvent.meta.notes}</p>
                </div>
              )}
            </div>
            <div className="p-4 sm:p-5 bg-gray-50 border-t border-gray-100 flex items-center justify-between gap-2">
              <button onClick={() => { handleCopyId(inspectEvent.id); showToast(`Copied ${inspectEvent.id} to clipboard.`); }} className="px-3.5 py-2 rounded-xl border border-gray-200 hover:bg-white text-gray-700 text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer">
                <Copy className="w-3.5 h-3.5" /><span>Copy Event ID</span>
              </button>
              <button onClick={() => setInspectEvent(null)} className="px-5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold transition-colors cursor-pointer">Close</button>
            </div>
          </div>
        </div>
      )}

      {/* Add Event Modal */}
      {isAddModalOpen && (
        <AddAuditEventModal isOpen={isAddModalOpen} onClose={() => setIsAddModalOpen(false)} onSave={handleAddNewEvent} />
      )}
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// SUB-COMPONENT: ADD AUDIT EVENT MODAL
// ─────────────────────────────────────────────────────────────────────────────
interface AddAuditEventModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (event: HistoryEvent) => void;
}

function AddAuditEventModal({ isOpen, onClose, onSave }: AddAuditEventModalProps) {
  const [category, setCategory] = useState<HistoryEvent["category"]>("inventory_adj");
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [referenceId, setReferenceId] = useState("");
  const [status, setStatus] = useState<HistoryStatus>("Completed");
  const [staffName, setStaffName] = useState("Sarah Connor");
  const [staffRole, setStaffRole] = useState("Super Admin");
  const [customerName, setCustomerName] = useState("");
  const [addressOrTable, setAddressOrTable] = useState("");
  const [amount, setAmount] = useState("");
  const [station, setStation] = useState("");
  const [notes, setNotes] = useState("");

  if (!isOpen) return null;

  const CATS: { id: HistoryEvent["category"]; label: string; icon: React.ElementType }[] = [
    { id: "sales_success", label: "Successful Sale (Clean)", icon: PackageCheck },
    { id: "inventory_adj", label: "Inv. Adjustment & Wastage", icon: PackageMinus },
    { id: "price_override", label: "Price & Discount Override", icon: BadgePercent },
    { id: "order_mod", label: "Order Modification & Cancellation", icon: Edit3 },
    { id: "fulfillment", label: "Fulfillment & Delivery Override", icon: Truck },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) { alert("Please enter an event title."); return; }
    const cleanRef = referenceId.trim() || `${category.substring(0, 3).toUpperCase()}-${Math.floor(1000 + Math.random() * 9000)}`;
    const newEvent: HistoryEvent = {
      id: `HIST-${category.toUpperCase()}-${Math.floor(1000 + Math.random() * 9000)}`,
      category,
      title: title.trim(),
      description: description.trim() || `Event logged by ${staffName}.`,
      timestamp: new Date().toLocaleString("en-US", { month: "short", day: "numeric", year: "numeric", hour: "2-digit", minute: "2-digit" }),
      rawTime: Date.now(),
      timeAgo: "Just now",
      status,
      amount: amount ? parseFloat(amount) : undefined,
      impact: amount ? `$${parseFloat(amount).toFixed(2)} recorded` : "Manually logged entry",
      staff: { name: staffName.trim() || "Staff", role: staffRole.trim() || "Operations" },
      customer: customerName.trim() ? { name: customerName.trim(), addressOrTable: addressOrTable.trim() || undefined } : undefined,
      meta: { referenceId: cleanRef, stationOrTerminal: station.trim() || "Admin Console", notes: notes.trim() || undefined, source: "Admin Recorded" },
    };
    onSave(newEvent);
  };

  return (
    <div onClick={onClose} className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
      <div onClick={(e) => e.stopPropagation()} className="w-full max-w-lg bg-white rounded-3xl shadow-2xl border border-gray-100 overflow-hidden text-gray-800">
        <div className="p-5 sm:p-6 bg-slate-900 text-white flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 flex items-center justify-center"><Plus className="w-5 h-5 stroke-[2.5]" /></div>
            <div>
              <h3 className="text-base font-black text-white">Record Audit Event</h3>
              <p className="text-xs text-slate-400">Log a Successful Sale, Inventory Adjustment, Price Override, Order Mod, or Delivery event.</p>
            </div>
          </div>
          <button onClick={onClose} className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-gray-400 hover:text-white flex items-center justify-center transition-colors cursor-pointer"><X className="w-4 h-4" /></button>
        </div>
        <form onSubmit={handleSubmit} className="p-6 space-y-4 max-h-[75vh] overflow-y-auto text-xs">
          <div className="space-y-1.5">
            <label className="font-bold text-gray-700 block uppercase tracking-wider text-[11px]">Select Event Category *</label>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {CATS.map((c) => {
                const Icon = c.icon;
                const isSelected = category === c.id;
                return (
                  <button key={c.id} type="button" onClick={() => setCategory(c.id)}
                    className={`p-2.5 rounded-xl border text-center flex flex-col items-center justify-center gap-1.5 transition-all cursor-pointer ${isSelected ? "bg-slate-900 text-white border-slate-900 font-bold shadow-xs" : "bg-gray-50 text-gray-600 border-gray-200 hover:bg-gray-100"}`}
                  >
                    <Icon className={`w-4 h-4 ${isSelected ? "text-emerald-400" : "text-gray-400"}`} />
                    <span className="text-[11px] leading-tight text-center">{c.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
          <div className="space-y-1">
            <label className="font-bold text-gray-700 block uppercase tracking-wider text-[11px]">Event Title *</label>
            <input type="text" required value={title} onChange={(e) => setTitle(e.target.value)} placeholder="e.g. Wagyu Wastage 3kg / Promo 20% Applied / Order Cancelled" className="w-full px-3 py-2 rounded-xl bg-gray-50 border border-gray-200 text-xs focus:outline-none focus:bg-white focus:border-emerald-500 font-semibold" />
          </div>
          <div className="space-y-1">
            <label className="font-bold text-gray-700 block uppercase tracking-wider text-[11px]">Detailed Description</label>
            <textarea rows={2} value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Provide exact narrative or items involved..." className="w-full px-3 py-2 rounded-xl bg-gray-50 border border-gray-200 text-xs focus:outline-none focus:bg-white focus:border-emerald-500" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="space-y-1">
              <label className="font-bold text-gray-700 block uppercase tracking-wider text-[11px]">Reference ID</label>
              <input type="text" value={referenceId} onChange={(e) => setReferenceId(e.target.value)} placeholder="e.g. INV-ADJ-005 / DISC-PROMO-01" className="w-full px-3 py-2 rounded-xl bg-gray-50 border border-gray-200 text-xs font-mono" />
            </div>
            <div className="space-y-1">
              <label className="font-bold text-gray-700 block uppercase tracking-wider text-[11px]">Status</label>
              <select value={status} onChange={(e) => setStatus(e.target.value as any)} className="w-full px-3 py-2 rounded-xl bg-gray-50 border border-gray-200 text-xs font-semibold cursor-pointer">
                <option value="Completed">Completed</option><option value="In Progress">In Progress</option><option value="Pending">Pending / Scheduled</option><option value="Warning">Warning / Alert</option><option value="Cancelled">Cancelled</option>
              </select>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="space-y-1">
              <label className="font-bold text-gray-700 block uppercase tracking-wider text-[11px]">Staff Name</label>
              <input type="text" value={staffName} onChange={(e) => setStaffName(e.target.value)} className="w-full px-3 py-2 rounded-xl bg-gray-50 border border-gray-200 text-xs" />
            </div>
            <div className="space-y-1">
              <label className="font-bold text-gray-700 block uppercase tracking-wider text-[11px]">Staff Role</label>
              <input type="text" value={staffRole} onChange={(e) => setStaffRole(e.target.value)} className="w-full px-3 py-2 rounded-xl bg-gray-50 border border-gray-200 text-xs" />
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="space-y-1">
              <label className="font-bold text-gray-700 block uppercase tracking-wider text-[11px]">Customer / Table</label>
              <input type="text" value={customerName} onChange={(e) => setCustomerName(e.target.value)} placeholder="e.g. Table 04 / Alex" className="w-full px-3 py-2 rounded-xl bg-gray-50 border border-gray-200 text-xs" />
            </div>
            <div className="space-y-1">
              <label className="font-bold text-gray-700 block uppercase tracking-wider text-[11px]">Station / Terminal</label>
              <input type="text" value={station} onChange={(e) => setStation(e.target.value)} placeholder="e.g. POS Counter #1" className="w-full px-3 py-2 rounded-xl bg-gray-50 border border-gray-200 text-xs" />
            </div>
            <div className="space-y-1">
              <label className="font-bold text-gray-700 block uppercase tracking-wider text-[11px]">Amount ($)</label>
              <input type="number" step="0.01" value={amount} onChange={(e) => setAmount(e.target.value)} placeholder="0.00" className="w-full px-3 py-2 rounded-xl bg-gray-50 border border-gray-200 text-xs font-mono" />
            </div>
          </div>
          <div className="space-y-1">
            <label className="font-bold text-gray-700 block uppercase tracking-wider text-[11px]">Internal Notes</label>
            <input type="text" value={notes} onChange={(e) => setNotes(e.target.value)} placeholder="e.g. HACCP verified / Approved by F&B Director" className="w-full px-3 py-2 rounded-xl bg-gray-50 border border-gray-200 text-xs" />
          </div>
          <div className="pt-3 border-t border-gray-100 flex items-center justify-end gap-2">
            <button type="button" onClick={onClose} className="px-4 py-2.5 rounded-xl border border-gray-200 text-gray-600 hover:bg-gray-50 text-xs font-bold transition-colors cursor-pointer">Cancel</button>
            <button type="submit" className="px-5 py-2.5 rounded-xl bg-[#05a363] hover:bg-emerald-700 text-white text-xs font-black transition-all shadow-md cursor-pointer flex items-center gap-1.5 active:scale-95">
              <Check className="w-4 h-4 stroke-[2.5]" /><span>Commit Entry to Audit Log</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
