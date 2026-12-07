export type AdminRoleOption =
  | "Owner / Super Admin"
  | "Operations & Menu Manager"
  | "Kitchen Staff / Chef"
  | "Delivery Dispatcher & Rider"
  | "Inventory & Warehouse Controller"
  | "Customer / Storefront Client";

export interface RolePermissionScope {
  tierCode: string;
  badge: string;
  badgeColor: string;
  allowedTabs: string[];
  canLook: { en: string; km: string }[];
  canHandle: { en: string; km: string }[];
  canDo: { en: string; km: string }[];
  restricted: { en: string; km: string }[];
}

export interface RoleConfigItem {
  role: AdminRoleOption;
  defaultEmail: string;
  defaultPass: string;
  defaultName: string;
  title: string;
  subtitle: string;
  description: string;
  color: string;
  isExternalCustomer?: boolean;
  permissions: RolePermissionScope;
}

export const ALL_ROLES: AdminRoleOption[] = [
  "Owner / Super Admin",
  "Operations & Menu Manager",
  "Kitchen Staff / Chef",
  "Delivery Dispatcher & Rider",
  "Inventory & Warehouse Controller",
  "Customer / Storefront Client",
];

export const ROLE_CONFIGS_DATA: Record<AdminRoleOption, RoleConfigItem> = {
  "Owner / Super Admin": {
    role: "Owner / Super Admin",
    defaultEmail: "admin@tastybyte.com",
    defaultPass: "admin123",
    defaultName: "Sarah Connor (Owner / CTO)",
    title: "Owner / Super Admin",
    subtitle: "Root Access & Financial Audits",
    description:
      "Designed for the Restaurant Owner / Founder or CTO / Tech Lead. Complete control over financial audits, payment gateway reconciliation, multi-store architecture, and staff credentials.",
    color: "from-purple-600 to-indigo-600 text-purple-400 border-purple-500/40",
    permissions: {
      tierCode: "ROOT_SUPER_ADMIN",
      badge: "Master Root (Unrestricted)",
      badgeColor: "bg-purple-950/80 text-purple-300 border-purple-700/60",
      allowedTabs: [
        "dashboard",
        "pos",
        "dishes",
        "categories",
        "product",
        "orders",
        "history",
        "customers",
        "analytics",
        "station",
        "reports",
        "roles",
        "settings",
      ],
      canLook: [
        { en: "Gross Revenue, Net Profit ($277k / $35k) & Bank Reconciliations", km: "Gross Revenue, Net Profit ($277k / $35k) & Bank Reconciliations" },
        { en: "Hourly Rush Heatmaps, Multi-Channel Fees & P&L Statements", km: "Hourly Rush Heatmaps, Multi-Channel Fees & P&L Statements" },
        { en: "Master Audit Trails of Price Overrides, Voids & Cash Reversals", km: "Master Audit Trails of Price Overrides, Voids & Cash Reversals" },
        { en: "Staff Login Access Logs, 2FA Credentials & Global RBAC Matrix", km: "Staff Login Access Logs, 2FA Credentials & Global RBAC Matrix" },
      ],
      canHandle: [
        { en: "Bank Gateway APIs (ABA PAY KHQR, Wing, Visa/Mastercard)", km: "Bank Gateway APIs (ABA PAY KHQR, Wing, Visa/Mastercard)" },
        { en: "Create, Modify, or Revoke Staff Accounts & Role Credentials", km: "Create, Modify, or Revoke Staff Accounts & Role Credentials" },
        { en: "Global Master Dish Catalog, Base Prices & Multi-Store Settings", km: "Global Master Dish Catalog, Base Prices & Multi-Store Settings" },
        { en: "Approve High-Value Refunds, Chargebacks & End-of-Day Shifts", km: "Approve High-Value Refunds, Chargebacks & End-of-Day Shifts" },
      ],
      canDo: [
        { en: "Full unrestricted Read/Write across all 13 management modules", km: "Full unrestricted Read/Write across all 13 management modules" },
        { en: "1-Click Switch View into any employee's specialized dashboard", km: "1-Click Switch View into any employee's specialized dashboard" },
        { en: "Export Activity Log to CSV and Print audit records (Owner exclusive)", km: "Export Activity Log to CSV and Print audit records (Owner exclusive)" },
      ],
      restricted: [],
    },
  },
  "Operations & Menu Manager": {
    role: "Operations & Menu Manager",
    defaultEmail: "manager@tastybyte.com",
    defaultPass: "manager123",
    defaultName: "Marco Pierre (Operations Lead)",
    title: "Operations & Menu Manager",
    subtitle: "Daily Menus, Pricing & In-Store Stock",
    description:
      "Manages daily store operations: dish catalog, dynamic pricing, discount campaigns, order escalations, refunds, and daily in-store ingredient stock supervision.",
    color: "from-blue-600 to-cyan-600 text-blue-400 border-blue-500/40",
    permissions: {
      tierCode: "OPS_MENU_DIRECTOR",
      badge: "Daily Ops & Menu Lead",
      badgeColor: "bg-blue-950/80 text-blue-300 border-blue-700/60",
      allowedTabs: [
        "dashboard",
        "pos",
        "dishes",
        "categories",
        "product",
        "orders",
        "history",
        "customers",
        "station",
        "reports",
        "roles",
      ],
      canLook: [
        { en: "Today's Gross Sales ($1,845.50), Guest Count & Top Selling Dish", km: "Today's Gross Sales ($1,845.50), Guest Count & Top Selling Dish" },
        { en: "Kitchen Active Orders Overview & Real-Time Cooking Tickets", km: "Kitchen Active Orders Overview & Real-Time Cooking Tickets" },
        { en: "Full Menu Items Catalog, Kitchen Stations & Customer Feedback", km: "Full Menu Items Catalog, Kitchen Stations & Customer Feedback" },
        { en: "Daily Dine-in vs Online Delivery Sales Breakdown", km: "Daily Dine-in vs Online Delivery Sales Breakdown" },
      ],
      canHandle: [
        { en: "Add New Dishes, Upload Photos, Set Food Categories & Stations", km: "Add New Dishes, Upload Photos, Set Food Categories & Stations" },
        { en: "Update Dish Prices, Promo Markdowns & Happy Hour Campaigns", km: "Update Dish Prices, Promo Markdowns & Happy Hour Campaigns" },
        { en: "1-Click Toggle: In Stock vs Out of Stock (86 Item Availability)", km: "1-Click Toggle: In Stock vs Out of Stock (86 Item Availability)" },
        { en: "Resolve Customer Order Disputes, Item Substitutions & Minor Refunds", km: "Resolve Customer Order Disputes, Item Substitutions & Minor Refunds" },
      ],
      canDo: [
        { en: "Launch Promotional Hero Banners & Off-Peak Discount Codes", km: "Launch Promotional Hero Banners & Off-Peak Discount Codes" },
        { en: "Prioritize Kitchen Line Orders during High-Volume Rushes", km: "Prioritize Kitchen Line Orders during High-Volume Rushes" },
      ],
      restricted: [
        { en: "Bank Gateway API Credentials & Root System Architecture", km: "Bank Gateway API Credentials & Root System Architecture" },
        { en: "Staff Account Role Deletions & Global Security Grants", km: "Staff Account Role Deletions & Global Security Grants" },
        { en: "Activity Log Export / Print (Owner only — read-only for all other roles)", km: "Activity Log Export / Print (Owner only — read-only for all other roles)" },
      ],
    },
  },
  "Kitchen Staff / Chef": {
    role: "Kitchen Staff / Chef",
    defaultEmail: "chef@tastybyte.com",
    defaultPass: "kitchen123",
    defaultName: "Chef Kenji (Head Chef)",
    title: "Kitchen Staff / Chef",
    subtitle: "Station / Kitchen Display System (KDS)",
    description:
      "Restricted to the Station / Kitchen Display System (KDS) view to accept incoming live orders, update cooking statuses (Preparing, Ready for Dispatch), and manage 86 stockouts.",
    color: "from-amber-600 to-orange-600 text-amber-400 border-amber-500/40",
    permissions: {
      tierCode: "KDS_STATION_CHEF",
      badge: "KDS & Line Cooking",
      badgeColor: "bg-amber-950/80 text-amber-300 border-amber-700/60",
      allowedTabs: ["dashboard", "station", "orders"],
      canLook: [
        { en: "Live Kitchen Display System (KDS) Order Tickets & Timers", km: "Live Kitchen Display System (KDS) Order Tickets & Timers" },
        { en: "Customer Allergy Warnings (Shellfish, Peanuts) & Custom Notes", km: "Customer Allergy Warnings (Shellfish, Peanuts) & Custom Notes" },
        { en: "Station Recipe Cards, Portion Benchmarks & Mise-en-place Guides", km: "Station Recipe Cards, Portion Benchmarks & Mise-en-place Guides" },
      ],
      canHandle: [
        { en: "Mark Items as 'Started' or 'Done' on their own station only", km: "Mark Items as 'Started' or 'Done' on their own station only" },
        { en: "Trigger Station Kitchen Stockouts ('86' Empty Item Alert)", km: "Trigger Station Kitchen Stockouts ('86' Empty Item Alert)" },
        { en: "Ping station terminal to notify waiters & delivery expediter", km: "Ping station terminal to notify waiters & delivery expediter" },
      ],
      canDo: [
        { en: "Flag High-Priority Allergen Safety Isolation Protocols", km: "Flag High-Priority Allergen Safety Isolation Protocols" },
        { en: "View own station's active order tickets in real time", km: "View own station's active order tickets in real time" },
      ],
      restricted: [
        { en: "Prices, Payments, Financial Data & Gateway Reconciliations", km: "Prices, Payments, Financial Data & Gateway Reconciliations" },
        { en: "Customer Phone Numbers, Emails & Private Contact Details", km: "Customer Phone Numbers, Emails & Private Contact Details" },
        { en: "Moving Staff Between Stations & Checking In New Staff (Operations / Owner only)", km: "Moving Staff Between Stations & Checking In New Staff (Operations / Owner only)" },
      ],
    },
  },
  "Delivery Dispatcher & Rider": {
    role: "Delivery Dispatcher & Rider",
    defaultEmail: "dispatch@tastybyte.com",
    defaultPass: "rider123",
    defaultName: "Alex Ryder (Dispatch Lead)",
    title: "Delivery Dispatcher & Rider",
    subtitle: "POS Dispatch & 3rd-Party Fleet",
    description:
      "Manages the Point of Sale (POS) and live dispatch board: assigns in-house riders, tracks live orders, and coordinates handoffs with 3rd-party delivery drivers (Grab/Foodpanda).",
    color: "from-emerald-600 to-teal-600 text-emerald-400 border-emerald-500/40",
    permissions: {
      tierCode: "LOGISTICS_DISPATCH_LEAD",
      badge: "POS & Logistics Dispatch",
      badgeColor: "bg-emerald-950/80 text-emerald-300 border-emerald-700/60",
      allowedTabs: ["dashboard", "pos", "orders", "history", "station"],
      canLook: [
        { en: "Live Dispatch Board & Real-Time GPS Courier Radar Map", km: "Live Dispatch Board & Real-Time GPS Courier Radar Map" },
        { en: "Ready for Delivery Queue (Cooked dishes packed at expediter)", km: "Ready for Delivery Queue (Cooked dishes packed at expediter)" },
        { en: "Courier Status Roster (Available vs On Delivery, Trips Today)", km: "Courier Status Roster (Available vs On Delivery, Trips Today)" },
        { en: "Customer Delivery Addresses, Phone Numbers & Route ETA", km: "Customer Delivery Addresses, Phone Numbers & Route ETA" },
      ],
      canHandle: [
        { en: "1-Click Assign Available In-House Riders or 3rd-Party Fleets", km: "1-Click Assign Available In-House Riders or 3rd-Party Fleets" },
        { en: "Update Live Delivery Status: Dispatched, In Transit, Delivered", km: "Update Live Delivery Status: Dispatched, In Transit, Delivered" },
        { en: "Manage Delivery Route Rerouting & Tamper-Proof Seal Verification", km: "Manage Delivery Route Rerouting & Tamper-Proof Seal Verification" },
        { en: "Log Failed Delivery Attempts, Customer No-Shows & Courier Recalls", km: "Log Failed Delivery Attempts, Customer No-Shows & Courier Recalls" },
      ],
      canDo: [
        { en: "Instant Courier Dispatching & Direct Voice/SMS Calling", km: "Instant Courier Dispatching & Direct Voice/SMS Calling" },
        { en: "Print Thermal Package Labels & Delivery Packing Slips", km: "Print Thermal Package Labels & Delivery Packing Slips" },
      ],
      restricted: [
        { en: "Menu Food Selling Pricing, Commissary Costs & Financial P&L", km: "Menu Food Selling Pricing, Commissary Costs & Financial P&L" },
      ],
    },
  },
  "Inventory & Warehouse Controller": {
    role: "Inventory & Warehouse Controller",
    defaultEmail: "stock@tastybyte.com",
    defaultPass: "stock123",
    defaultName: "David Vance (Warehouse Lead)",
    title: "Inventory & Warehouse Controller",
    subtitle: "Central Commissary, Raw Stock & POs",
    description:
      "Designed for central commissaries or multi-branch warehouses. Focuses on bulk ingredient procurement, supplier purchase orders (POs), and spoilage waste logs.",
    color: "from-rose-600 to-red-600 text-rose-400 border-rose-500/40",
    permissions: {
      tierCode: "COMMISSARY_INVENTORY_LEAD",
      badge: "Commissary & Warehouse Stock",
      badgeColor: "bg-rose-950/80 text-rose-300 border-rose-700/60",
      allowedTabs: ["dashboard", "product", "dishes", "categories", "reports", "history"],
      canLook: [
        { en: "Low Stock Alerts (Red Critical & Amber Warning Thresholds)", km: "Low Stock Alerts (Red Critical & Amber Warning Thresholds)" },
        { en: "Central Stock Level Table (Meat, Dairy, Broths, Produce, Packaging)", km: "Central Stock Level Table (Meat, Dairy, Broths, Produce, Packaging)" },
        { en: "Cold Chiller & Dry Storage Inventory Allocation Logs", km: "Cold Chiller & Dry Storage Inventory Allocation Logs" },
        { en: "Stock In / Out Audit Logbook & Supplier PO Delivery History", km: "Stock In / Out Audit Logbook & Supplier PO Delivery History" },
      ],
      canHandle: [
        { en: "Log Incoming Supplier Purchase Orders (POs) & Replenish Stock", km: "Log Incoming Supplier Purchase Orders (POs) & Replenish Stock" },
        { en: "Adjust Raw Ingredient Counts & Reconcile Physical Variances", km: "Adjust Raw Ingredient Counts & Reconcile Physical Variances" },
        { en: "Record HACCP Discards & Cold Room Freezer Spoilage Logs", km: "Record HACCP Discards & Cold Room Freezer Spoilage Logs" },
        { en: "Update Minimum Safety Reorder Thresholds per Ingredient", km: "Update Minimum Safety Reorder Thresholds per Ingredient" },
      ],
      canDo: [
        { en: "1-Click Emergency Reorder PO Generation for Suppliers", km: "1-Click Emergency Reorder PO Generation for Suppliers" },
        { en: "Export Commissary Stock Inventory Spreadsheets (CSV)", km: "Export Commissary Stock Inventory Spreadsheets (CSV)" },
      ],
      restricted: [
        { en: "Frontend Selling Prices, Private Customer Data, POS Cash Drawers", km: "Frontend Selling Prices, Private Customer Data, POS Cash Drawers" },
      ],
    },
  },
  "Customer / Storefront Client": {
    role: "Customer / Storefront Client",
    defaultEmail: "client@tastybyte.com",
    defaultPass: "client123",
    defaultName: "Elena Rostova (Storefront Shopper)",
    title: "Customer / Storefront Client",
    subtitle: "Consumer Ordering & Loyalty Points",
    description:
      "Public diner browsing the menu, placing orders, and earning points. Has full access to consumer shopping, adding to cart, and real-time live order tracking.",
    color: "from-violet-600 to-pink-600 text-violet-400 border-violet-500/40",
    isExternalCustomer: true,
    permissions: {
      tierCode: "STOREFRONT_CONSUMER",
      badge: "Storefront Shopper Tier",
      badgeColor: "bg-purple-900/60 text-purple-300 border-purple-700/60",
      allowedTabs: ["dashboard", "orders", "history"],
      canLook: [
        { en: "Public Digital Food Menu, Photos, Ingredients & Descriptions", km: "Public Digital Food Menu, Photos, Ingredients & Descriptions" },
        { en: "Active Promos, Discount Coupons & Loyalty Reward Points", km: "Active Promos, Discount Coupons & Loyalty Reward Points" },
        { en: "Live 4-Step Order Tracker with Real-Time Progress Bar", km: "Live 4-Step Order Tracker with Real-Time Progress Bar" },
        { en: "Assigned Courier Name, Vehicle & Estimated Time of Arrival", km: "Assigned Courier Name, Vehicle & Estimated Time of Arrival" },
      ],
      canHandle: [
        { en: "Add / Remove Dishes to Cart with Dynamic Quantity Selectors", km: "Add / Remove Dishes to Cart with Dynamic Quantity Selectors" },
        { en: "Enter Delivery Destination Address & Special Cooking Instructions", km: "Enter Delivery Destination Address & Special Cooking Instructions" },
        { en: "Select Payment Method: KHQR, ABA Pay, Credit Card, or Cash (COD)", km: "Select Payment Method: KHQR, ABA Pay, Credit Card, or Cash (COD)" },
        { en: "Manage Personal Profile (Name, Phone Number, Delivery Address)", km: "Manage Personal Profile (Name, Phone Number, Delivery Address)" },
      ],
      canDo: [
        { en: "Place Instant Online Food Orders with Real-Time Status Tracking", km: "Place Instant Online Food Orders with Real-Time Status Tracking" },
        { en: "Call or Message Assigned Delivery Rider directly from Tracker", km: "Call or Message Assigned Delivery Rider directly from Tracker" },
      ],
      restricted: [
        { en: "Strictly Zero Access to Restaurant Back-Office Systems or Staff Tools", km: "Strictly Zero Access to Restaurant Back-Office Systems or Staff Tools" },
      ],
    },
  },
};

export function getRoleConfig(roleName?: string): RoleConfigItem {
  if (!roleName) return ROLE_CONFIGS_DATA["Owner / Super Admin"];
  for (const roleKey of ALL_ROLES) {
    if (roleName.toLowerCase().includes(roleKey.toLowerCase()) || roleKey.toLowerCase().includes(roleName.toLowerCase())) {
      return ROLE_CONFIGS_DATA[roleKey];
    }
  }
  return ROLE_CONFIGS_DATA["Owner / Super Admin"];
}

