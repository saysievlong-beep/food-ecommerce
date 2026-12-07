"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ShieldCheck,
  ChefHat,
  Lock,
  Mail,
  Eye,
  EyeOff,
  ArrowRight,
  Store,
  CheckCircle2,
  AlertCircle,
  Truck,
  Package,
  ShoppingBag,
  Sparkles,
  Check,
  Layers,
  ChevronDown,
  ChevronUp,
  KeyRound,
  ShieldAlert,
  Timer,
  X,
  RefreshCw,
} from "lucide-react";
import { useAuth } from "../../context/AuthContext";

export type AdminRoleOption =
  | "Owner / Super Admin"
  | "Operations & Menu Manager"
  | "Kitchen Staff / Chef"
  | "Delivery Dispatcher & Rider"
  | "Inventory & Warehouse Controller"
  | "Customer / Storefront Client";

interface RolePermissionScope {
  tierCode: string;
  badge: string;
  badgeColor: string;
  canLook: string[];
  canHandle: string[];
  canDo: string[];
  restricted: string[];
}

interface RoleConfig {
  role: AdminRoleOption;
  defaultEmail: string;
  defaultPass: string;
  defaultName: string;
  title: string;
  subtitle: string;
  description: string;
  icon: typeof ShieldCheck;
  color: string;
  isExternalCustomer?: boolean;
  permissions: RolePermissionScope;
}

const ALL_ROLES: AdminRoleOption[] = [
  "Owner / Super Admin",
  "Operations & Menu Manager",
  "Kitchen Staff / Chef",
  "Delivery Dispatcher & Rider",
  "Inventory & Warehouse Controller",
  "Customer / Storefront Client",
];

const ROLE_CONFIGS: Record<AdminRoleOption, RoleConfig> = {
  "Owner / Super Admin": {
    role: "Owner / Super Admin",
    defaultEmail: "admin@tastybyte.com",
    defaultPass: "admin123",
    defaultName: "Sarah Connor (Owner / CTO)",
    title: "Owner / Super Admin",
    subtitle: "Root Access & Financial Audits",
    description:
      "Designed for the Restaurant Owner / Founder or CTO / Tech Lead. Complete control over financial audits, payment gateway reconciliation, multi-store architecture, and staff credentials.",
    icon: ShieldCheck,
    color: "from-purple-600 to-indigo-600 text-purple-400 border-purple-500/40",
    permissions: {
      tierCode: "ROOT_SUPER_ADMIN",
      badge: "Master Root (Unrestricted)",
      badgeColor: "bg-purple-950/80 text-purple-300 border-purple-700/60",
      canLook: [
        "Gross Revenue, Net Profit ($277k / $35k) & Bank Reconciliations",
        "Hourly Rush Heatmaps, Multi-Channel Fees & P&L Statements",
        "Master Audit Trails of Price Overrides, Voids & Cash Reversals",
        "Staff Login Access Logs, 2FA Credentials & Global RBAC Matrix",
      ],
      canHandle: [
        "Bank Gateway APIs (ABA PAY KHQR, Wing, Visa/Mastercard)",
        "Create, Modify, or Revoke Staff Accounts & Role Credentials",
        "Global Master Dish Catalog, Base Prices & Multi-Store Settings",
        "Approve High-Value Refunds, Chargebacks & End-of-Day Shifts",
      ],
      canDo: [
        "Full unrestricted Read/Write across all 13 management modules",
        "1-Click Switch View into any employee's specialized dashboard",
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
    icon: Store,
    color: "from-blue-600 to-cyan-600 text-blue-400 border-blue-500/40",
    permissions: {
      tierCode: "OPS_MENU_DIRECTOR",
      badge: "Daily Ops & Menu Lead",
      badgeColor: "bg-blue-950/80 text-blue-300 border-blue-700/60",
      canLook: [
        "Today's Gross Sales ($1,845.50), Guest Count & Top Selling Dish",
        "Kitchen Active Orders Overview & Real-Time Cooking Tickets",
        "Full Menu Items Catalog, Kitchen Stations & Customer Feedback",
        "Daily Dine-in vs Online Delivery Sales Breakdown",
      ],
      canHandle: [
        "Add New Dishes, Upload Photos, Set Food Categories & Stations",
        "Update Dish Prices, Promo Markdowns & Happy Hour Campaigns",
        "1-Click Toggle: In Stock vs Out of Stock (86 Item Availability)",
        "Resolve Customer Order Disputes, Item Substitutions & Minor Refunds",
      ],
      canDo: [
        "Launch Promotional Hero Banners & Off-Peak Discount Codes",
        "Prioritize Kitchen Line Orders during High-Volume Rushes",
      ],
      restricted: [
        "Bank Gateway API Credentials & Root System Architecture",
        "Staff Account Role Deletions & Global Security Grants",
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
    icon: ChefHat,
    color: "from-amber-600 to-orange-600 text-amber-400 border-amber-500/40",
    permissions: {
      tierCode: "KDS_STATION_CHEF",
      badge: "KDS & Line Cooking",
      badgeColor: "bg-amber-950/80 text-amber-300 border-amber-700/60",
      canLook: [
        "Live Kitchen Display System (KDS) Order Tickets & Timers",
        "Customer Allergy Warnings (Shellfish, Peanuts) & Custom Notes",
        "Station Recipe Cards, Portion Benchmarks & Mise-en-place Guides",
      ],
      canHandle: [
        "Update Order Cooking Status: Confirmed -> Preparing -> Ready",
        "Trigger Station Kitchen Stockouts ('86' Empty Item Alert)",
        "Reassign Line Tickets between Station A (Grill), B (Hotpot), C (Bar)",
      ],
      canDo: [
        "Sound Dispatch Ready Chime to Notify Waiters & Delivery Expediter",
        "Flag High-Priority Allergen Safety Isolation Protocols",
      ],
      restricted: [
        "Financial Sales Accounting, Gateway Reconciliations, Item Prices",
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
    icon: Truck,
    color: "from-emerald-600 to-teal-600 text-emerald-400 border-emerald-500/40",
    permissions: {
      tierCode: "LOGISTICS_DISPATCH_LEAD",
      badge: "POS & Logistics Dispatch",
      badgeColor: "bg-emerald-950/80 text-emerald-300 border-emerald-700/60",
      canLook: [
        "Live Dispatch Board & Real-Time GPS Courier Radar Map",
        "Ready for Delivery Queue (Cooked dishes packed at expediter)",
        "Courier Status Roster (Available vs On Delivery, Trips Today)",
        "Customer Delivery Addresses, Phone Numbers & Route ETA",
      ],
      canHandle: [
        "1-Click Assign Available In-House Riders or 3rd-Party Fleets",
        "Update Live Delivery Status: Dispatched, In Transit, Delivered",
        "Manage Delivery Route Rerouting & Tamper-Proof Seal Verification",
        "Log Failed Delivery Attempts, Customer No-Shows & Courier Recalls",
      ],
      canDo: [
        "Instant Courier Dispatching & Direct Voice/SMS Calling",
        "Print Thermal Package Labels & Delivery Packing Slips",
      ],
      restricted: [
        "Menu Food Selling Pricing, Commissary Costs & Financial P&L",
      ],
    },
  },
  "Inventory & Warehouse Controller": {
    role: "Inventory & Warehouse Controller",
    defaultEmail: "inventory@tastybyte.com",
    defaultPass: "stock123",
    defaultName: "David Vance (Warehouse Lead)",
    title: "Inventory & Warehouse Controller",
    subtitle: "Central Commissary, Raw Stock & POs",
    description:
      "Designed for central commissaries or multi-branch warehouses. Focuses on bulk ingredient procurement, supplier purchase orders (POs), and spoilage waste logs.",
    icon: Package,
    color: "from-rose-600 to-red-600 text-rose-400 border-rose-500/40",
    permissions: {
      tierCode: "COMMISSARY_INVENTORY_LEAD",
      badge: "Commissary & Warehouse Stock",
      badgeColor: "bg-rose-950/80 text-rose-300 border-rose-700/60",
      canLook: [
        "Low Stock Alerts (Red Critical & Amber Warning Thresholds)",
        "Central Stock Level Table (Meat, Dairy, Broths, Produce, Packaging)",
        "Cold Chiller & Dry Storage Inventory Allocation Logs",
        "Stock In / Out Audit Logbook & Supplier PO Delivery History",
      ],
      canHandle: [
        "Log Incoming Supplier Purchase Orders (POs) & Replenish Stock",
        "Adjust Raw Ingredient Counts & Reconcile Physical Variances",
        "Record HACCP Discards & Cold Room Freezer Spoilage Logs",
        "Update Minimum Safety Reorder Thresholds per Ingredient",
      ],
      canDo: [
        "1-Click Emergency Reorder PO Generation for Suppliers",
        "Export Commissary Stock Inventory Spreadsheets (CSV)",
      ],
      restricted: [
        "Frontend Selling Prices, Private Customer Data, POS Cash Drawers",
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
    icon: ShoppingBag,
    color: "from-violet-600 to-pink-600 text-violet-400 border-violet-500/40",
    isExternalCustomer: true,
    permissions: {
      tierCode: "STOREFRONT_CONSUMER",
      badge: "Storefront Shopper Tier",
      badgeColor: "bg-purple-900/60 text-purple-300 border-purple-700/60",
      canLook: [
        "Public Digital Food Menu, Photos, Ingredients & Descriptions",
        "Active Promos, Discount Coupons & Loyalty Reward Points",
        "Live 4-Step Order Tracker with Real-Time Progress Bar",
        "Assigned Courier Name, Vehicle & Estimated Time of Arrival",
      ],
      canHandle: [
        "Add / Remove Dishes to Cart with Dynamic Quantity Selectors",
        "Enter Delivery Destination Address & Special Cooking Instructions",
        "Select Payment Method: KHQR, ABA Pay, Credit Card, or Cash (COD)",
        "Manage Personal Profile (Name, Phone Number, Delivery Address)",
      ],
      canDo: [
        "Place Instant Online Food Orders with Real-Time Status Tracking",
        "Call or Message Assigned Delivery Rider directly from Tracker",
      ],
      restricted: [
        "Strictly Zero Access to Restaurant Back-Office Systems or Staff Tools",
      ],
    },
  },
};

export default function AdminLoginPage() {
  const router = useRouter();
  const { login } = useAuth();

  const [selectedRole, setSelectedRole] = useState<AdminRoleOption>("Owner / Super Admin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [successAnimation, setSuccessAnimation] = useState(false);
  const [showFullPermissions, setShowFullPermissions] = useState(true);

  // Step 1: CSRF token state
  const [csrfToken, setCsrfToken] = useState("");
  // Step 4: Rate limit countdown timer
  const [lockoutRemaining, setLockoutRemaining] = useState<number | null>(null);

  // Step 6: Optional password reset with expiring token
  const [showResetModal, setShowResetModal] = useState(false);
  const [resetEmail, setResetEmail] = useState("");
  const [resetStatus, setResetStatus] = useState<string | null>(null);
  const [isResetLoading, setIsResetLoading] = useState(false);

  // Fetch CSRF token on mount
  useEffect(() => {
    fetch("/api/auth/csrf")
      .then((res) => res.json())
      .then((data) => {
        if (data.csrfToken) {
          setCsrfToken(data.csrfToken);
        }
      })
      .catch(() => {
        // Fallback token generator
        setCsrfToken(Math.random().toString(36).substring(2));
      });
  }, []);

  // Handle Rate Limiting Countdown
  useEffect(() => {
    if (lockoutRemaining === null || lockoutRemaining <= 0) return;
    const interval = setInterval(() => {
      setLockoutRemaining((prev) => {
        if (prev === null || prev <= 1) {
          setErrorMessage("");
          return null;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [lockoutRemaining]);

  const activeConfig = ROLE_CONFIGS[selectedRole] || ROLE_CONFIGS["Owner / Super Admin"];
  const IconComponent = activeConfig.icon;

  const handleSelectRole = (role: AdminRoleOption) => {
    setSelectedRole(role);
    setErrorMessage("");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage("");

    // ── Step 2: Browser UX Validation ──
    const trimmedEmail = email.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!trimmedEmail || !emailRegex.test(trimmedEmail) || !password || password.length < 5) {
      setErrorMessage("Invalid email or password");
      return;
    }

    if (lockoutRemaining && lockoutRemaining > 0) {
      setErrorMessage(
        `Rate limit enforced: Please wait ${Math.floor(lockoutRemaining / 60)}m ${
          lockoutRemaining % 60
        }s before trying again.`
      );
      return;
    }

    setIsLoading(true);

    try {
      // ── Step 1, 3, 4, 5: POST to secure route with CSRF & hashed verification ──
      const response = await fetch("/api/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "X-CSRF-Token": csrfToken,
        },
        body: JSON.stringify({
          email: trimmedEmail,
          password: password,
          csrf_token: csrfToken,
          rememberMe: rememberMe,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        setIsLoading(false);
        if (response.status === 429) {
          const retrySec = data.retryAfter || 900;
          setLockoutRemaining(retrySec);
          setErrorMessage(
            data.error ||
              "Too many failed login attempts. Please wait 15 minutes before retrying."
          );
        } else {
          // Step 4 & Requirement 7: Generic error "Invalid email or password"
          setErrorMessage("Invalid email or password");
        }
        return;
      }

      // Refresh CSRF Token if new one provided
      if (data.csrfToken) {
        setCsrfToken(data.csrfToken);
      }

      // Step 5: Regenerated session is automatically preserved via HttpOnly cookie
      login(
        data.user.email,
        data.user.name || activeConfig.defaultName,
        "+855 12 888 999",
        "Operations HQ, Phnom Penh",
        false,
        data.user.role || selectedRole
      );

      try {
        localStorage.setItem(
          "tastybyte_admin_session",
          JSON.stringify({
            role: data.user.role || selectedRole,
            email: data.user.email,
            name: data.user.name || activeConfig.defaultName,
            loginTime: new Date().toISOString(),
          })
        );
      } catch {
        // ignore storage errors
      }

      setIsLoading(false);
      setSuccessAnimation(true);

      setTimeout(() => {
        router.push("/admin");
      }, 600);
    } catch {
      setIsLoading(false);
      setErrorMessage("Invalid email or password");
    }
  };

  const handleRequestPasswordReset = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!resetEmail || !resetEmail.includes("@")) {
      setResetStatus("Please enter a valid email address.");
      return;
    }
    setIsResetLoading(true);
    setResetStatus(null);
    try {
      const res = await fetch("/api/auth/reset-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: resetEmail.trim() }),
      });
      const data = await res.json();
      setIsResetLoading(false);
      setResetStatus(
        data.message ||
          "Password reset link generated. Check your inbox (valid for 15 minutes)."
      );
    } catch {
      setIsResetLoading(false);
      setResetStatus("Unable to request password reset. Please try again.");
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col justify-between relative overflow-hidden font-sans">
      {/* Background glowing decorations */}
      <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-emerald-600/15 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] bg-teal-600/15 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute top-[40%] right-[15%] w-[350px] h-[350px] bg-indigo-600/10 rounded-full blur-[100px] pointer-events-none" />

      {/* Top Navbar */}
      <header className="relative z-10 w-full max-w-7xl mx-auto px-6 py-6 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3 text-white group">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-emerald-600 to-teal-400 flex items-center justify-center text-white shadow-lg shadow-emerald-950/50 group-hover:scale-105 transition-transform">
            <ChefHat className="w-5 h-5" />
          </div>
          <div>
            <div className="font-extrabold text-base tracking-tight flex items-center gap-1.5">
              <span>TastyByte</span>
              <span className="text-[10px] uppercase font-black bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 px-1.5 py-0.5 rounded-sm">
                Portal
              </span>
            </div>
            <p className="text-[11px] text-slate-400">Operations &amp; Admin Hub</p>
          </div>
        </Link>

        <Link
          href="/"
          className="flex items-center gap-2 text-xs font-semibold text-slate-400 hover:text-white transition-colors bg-slate-900/80 px-3.5 py-2 rounded-xl border border-slate-800 hover:border-slate-700"
        >
          <Store className="w-3.5 h-3.5 text-emerald-400" />
          <span>Back to Storefront</span>
        </Link>
      </header>

      {/* Main Login Form Container */}
      <main className="relative z-10 flex-1 flex items-center justify-center px-4 py-8">
        <div className="w-full max-w-2xl bg-slate-900/95 backdrop-blur-2xl rounded-3xl border border-slate-800 shadow-2xl p-6 sm:p-8 animate-fadeIn">
          {/* Form Header */}
          <div className="text-center space-y-1.5 mb-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 text-xs font-bold border border-emerald-500/20 mb-1">
              <Lock className="w-3.5 h-3.5" />
              <span>Admin Authentication Gate</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
              Sign In to Admin Panel
            </h1>
            <p className="text-xs text-slate-400 max-w-md mx-auto">
              Select your administrative access role to inspect granted permissions, manage authorized data, and enter the TastyByte console.
            </p>
          </div>

          {/* Role Selection Tabs */}
          <div className="space-y-2 mb-5">
            <div className="flex items-center justify-between">
              <label className="text-xs font-black text-slate-300 uppercase tracking-wider">
                Select Admin Role
              </label>
              <span className="text-[11px] text-emerald-400 font-bold">
                5 Staff + 1 Customer Tier
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {ALL_ROLES.map((role) => {
                const cfg = ROLE_CONFIGS[role];
                const Icon = cfg.icon;
                const isSelected = selectedRole === role;
                const isCustomer = cfg.isExternalCustomer;

                return (
                  <button
                    type="button"
                    key={role}
                    onClick={() => handleSelectRole(role)}
                    className={`p-3 rounded-2xl border text-center transition-all cursor-pointer flex flex-col items-center gap-1.5 touch-manipulation active:scale-[0.98] ${
                      isSelected
                        ? isCustomer
                          ? "bg-slate-800/90 border-purple-500 text-white shadow-lg shadow-purple-950/40 ring-2 ring-purple-500/30"
                          : "bg-slate-800/90 border-emerald-500 text-white shadow-lg shadow-emerald-950/40 ring-2 ring-emerald-500/30"
                        : isCustomer
                        ? "bg-slate-950/40 border-slate-800/80 text-purple-400/80 hover:text-purple-300 hover:border-purple-800/60"
                        : "bg-slate-950/60 border-slate-800 text-slate-400 hover:text-slate-200 hover:border-slate-700"
                    }`}
                  >
                    <Icon
                      className={`w-5 h-5 ${
                        isSelected
                          ? isCustomer
                            ? "text-purple-400"
                            : "text-emerald-400"
                          : isCustomer
                          ? "text-purple-400/70"
                          : "text-slate-500"
                      }`}
                    />
                    <div className="text-center w-full">
                      <span className="text-xs font-black leading-tight block truncate">
                        {cfg.title}
                      </span>
                      <span className="text-[10px] text-slate-400 truncate block mt-0.5 font-normal">
                        {cfg.subtitle}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* ── ROLE PERMISSIONS & DATA GOVERNANCE CARD ── */}
            <div
              className={`mt-3 p-4 sm:p-5 rounded-2xl border transition-all ${
                activeConfig.isExternalCustomer
                  ? "bg-purple-950/20 border-purple-800/60 text-purple-200"
                  : "bg-slate-950/90 border-slate-800 text-slate-300"
              }`}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-start gap-3">
                  <div
                    className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 shadow-inner ${
                      activeConfig.isExternalCustomer
                        ? "bg-purple-500/20 text-purple-300 border border-purple-500/30"
                        : "bg-emerald-500/20 text-emerald-400 border border-emerald-500/30"
                    }`}
                  >
                    <IconComponent className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="font-black text-white text-sm">
                        {activeConfig.title}
                      </span>
                      {activeConfig.permissions.badge && (
                        <span
                          className={`text-[10px] font-black px-2.5 py-0.5 rounded-full border ${activeConfig.permissions.badgeColor}`}
                        >
                          {activeConfig.permissions.badge}
                        </span>
                      )}
                      {activeConfig.permissions.tierCode && (
                        <span className="text-[10px] font-mono text-slate-400">
                          {activeConfig.permissions.tierCode}
                        </span>
                      )}
                    </div>
                    <p
                      className={`text-xs font-semibold mt-0.5 ${
                        activeConfig.isExternalCustomer ? "text-purple-300" : "text-emerald-400"
                      }`}
                    >
                      {activeConfig.subtitle}
                    </p>
                    <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                      {activeConfig.description}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setShowFullPermissions(!showFullPermissions)}
                  className="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-[11px] font-bold transition-all flex items-center gap-1 shrink-0 cursor-pointer"
                >
                  <span>{showFullPermissions ? "Hide" : "Details"}</span>
                  {showFullPermissions ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                </button>
              </div>

              {/* Granular Permissions Matrix Grid */}
              {showFullPermissions && (
                <div className="mt-4 pt-3.5 border-t border-slate-800/80 space-y-3 animate-fadeIn">
                  {/* Row 1: Can Look / View Data */}
                  <div className="p-3 bg-slate-900/80 rounded-xl border border-slate-800">
                    <div className="flex items-center gap-1.5 text-xs font-black text-emerald-400 uppercase tracking-wider mb-2">
                      <Eye className="w-3.5 h-3.5" />
                      <span>1. Can Look / View Data</span>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-xs">
                      {activeConfig.permissions.canLook.map((perm, idx) => (
                        <div key={idx} className="flex items-start gap-1.5 text-slate-300">
                          <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                          <span>{perm}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Row 2: Can Handle Data */}
                  <div className="p-3 bg-slate-900/80 rounded-xl border border-slate-800">
                    <div className="flex items-center gap-1.5 text-xs font-black text-blue-400 uppercase tracking-wider mb-2">
                      <Layers className="w-3.5 h-3.5" />
                      <span>2. Can Handle &amp; Edit Data</span>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-xs">
                      {activeConfig.permissions.canHandle.map((perm, idx) => (
                        <div key={idx} className="flex items-start gap-1.5 text-slate-300">
                          <Check className="w-3.5 h-3.5 text-blue-400 shrink-0 mt-0.5" />
                          <span>{perm}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Row 3: What They Can Do */}
                  <div className="p-3 bg-slate-900/80 rounded-xl border border-slate-800">
                    <div className="flex items-center gap-1.5 text-xs font-black text-amber-400 uppercase tracking-wider mb-2">
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>3. Authorized Actions &amp; Tasks</span>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-xs">
                      {activeConfig.permissions.canDo.map((perm, idx) => (
                        <div key={idx} className="flex items-start gap-1.5 text-slate-300">
                          <Check className="w-3.5 h-3.5 text-amber-400 shrink-0 mt-0.5" />
                          <span>{perm}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Row 4: Security Boundaries / Restrictions */}
                  {activeConfig.permissions.restricted.length > 0 && (
                    <div className="p-3 bg-rose-950/20 rounded-xl border border-rose-900/40">
                      <div className="flex items-center gap-1.5 text-xs font-black text-rose-400 uppercase tracking-wider mb-1.5">
                        <Lock className="w-3.5 h-3.5" />
                        <span>4. Security Boundaries &amp; Restrictions</span>
                      </div>
                      <div className="space-y-1 text-xs">
                        {activeConfig.permissions.restricted.map((perm, idx) => (
                          <div key={idx} className="flex items-start gap-1.5 text-rose-300/90">
                            <span className="text-rose-500 font-bold shrink-0">✕</span>
                            <span>{perm}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Error Message Alert */}
          {errorMessage && (
            <div className="mb-4 p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs font-semibold flex items-center gap-2 animate-shake">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{errorMessage}</span>
            </div>
          )}

          {/* Success Notification */}
          {successAnimation && (
            <div className="mb-4 p-3 rounded-xl bg-emerald-500/15 border border-emerald-500/40 text-emerald-300 text-xs font-bold flex items-center gap-2 animate-fadeIn">
              <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-400" />
              <span>Identity verified! Launching TastyByte Admin Panel...</span>
            </div>
          )}

          {/* The Login Form - Step 1: POST method, label htmlFor, autocomplete, and CSRF */}
          <form
            method="post"
            action="/api/auth/login"
            onSubmit={handleSubmit}
            className="space-y-4"
            noValidate
          >
            {/* Step 1: Hidden CSRF Token */}
            <input type="hidden" name="csrf_token" value={csrfToken} />

            {/* Email Field with explicit label and autocomplete="username" */}
            <div>
              <label
                htmlFor="admin-email"
                className="block text-xs font-black text-slate-300 uppercase tracking-wider mb-1.5"
              >
                Admin Email / Username
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500" />
                <input
                  id="admin-email"
                  name="email"
                  type="email"
                  autoComplete="username"
                  required
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    setErrorMessage("");
                  }}
                  placeholder="name@restaurant.com"
                  className="w-full pl-10 pr-4 py-2.5 bg-slate-950/80 text-white rounded-xl border border-slate-700 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 text-xs font-medium outline-none transition-all placeholder:text-slate-600"
                />
              </div>
            </div>

            {/* Password Field with explicit label and autocomplete="current-password" */}
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label
                  htmlFor="admin-password"
                  className="text-xs font-black text-slate-300 uppercase tracking-wider"
                >
                  Password
                </label>
                <button
                  type="button"
                  onClick={() => {
                    setResetEmail(email);
                    setShowResetModal(true);
                    setResetStatus(null);
                  }}
                  className="text-[11px] text-emerald-400 hover:text-emerald-300 hover:underline cursor-pointer"
                >
                  Forgot Password?
                </button>
              </div>
              <div className="relative">
                <Lock className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500" />
                <input
                  id="admin-password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="current-password"
                  required
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    setErrorMessage("");
                  }}
                  placeholder="••••••••"
                  className="w-full pl-10 pr-10 py-2.5 bg-slate-950/80 text-white rounded-xl border border-slate-700 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 text-xs font-medium outline-none transition-all placeholder:text-slate-600 font-mono"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300 cursor-pointer p-1"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {/* Options: Remember me */}
            <div className="flex items-center justify-between text-xs pt-1">
              <label className="flex items-center gap-2 cursor-pointer text-slate-400 hover:text-slate-200">
                <input
                  type="checkbox"
                  name="rememberMe"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="w-4 h-4 rounded bg-slate-800 border-slate-700 text-emerald-600 focus:ring-emerald-500 focus:ring-offset-slate-900 cursor-pointer"
                />
                <span>Remember this terminal</span>
              </label>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isLoading || successAnimation || Boolean(lockoutRemaining && lockoutRemaining > 0)}
              className="w-full py-3 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-500 hover:from-emerald-500 hover:to-teal-400 text-white text-xs font-black shadow-lg shadow-emerald-950/50 transition-all duration-200 active:scale-98 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60"
            >
              {isLoading ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin" />
                  <span>Verifying Credentials &amp; Permissions...</span>
                </>
              ) : successAnimation ? (
                <>
                  <CheckCircle2 className="w-4 h-4 text-white" />
                  <span>Access Granted!</span>
                </>
              ) : lockoutRemaining && lockoutRemaining > 0 ? (
                <>
                  <Timer className="w-4 h-4 text-amber-300 animate-pulse" />
                  <span>Locked: Retry in {lockoutRemaining}s</span>
                </>
              ) : (
                <>
                  <span>Enter as {selectedRole}</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>

          {/* Quick Demo Autofill Bar - Only visible in development */}
          {process.env.NODE_ENV === "development" && (
            <div className="mt-6 pt-5 border-t border-slate-800/80 text-center">
              <span className="text-[11px] font-black text-slate-500 uppercase tracking-wider block mb-2">
                Quick 1-Click Role Login Presets (Dev Only)
              </span>
              <div className="flex items-center justify-center gap-1.5 flex-wrap">
                {ALL_ROLES.map((role) => (
                  <button
                    key={role}
                    type="button"
                    onClick={() => {
                      handleSelectRole(role);
                      setEmail(ROLE_CONFIGS[role].defaultEmail);
                      setPassword(ROLE_CONFIGS[role].defaultPass);
                    }}
                    className={`text-[10px] sm:text-[11px] px-2.5 py-1 rounded-lg border transition-colors cursor-pointer ${
                      selectedRole === role
                        ? "bg-emerald-600 text-white border-emerald-500 font-bold"
                        : "bg-slate-800/80 hover:bg-slate-800 text-slate-300 hover:text-white border-slate-700/80"
                    }`}
                  >
                    {ROLE_CONFIGS[role].title}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* ── STEP 6 OPTIONAL: PASSWORD RESET WITH EXPIRING TOKEN MODAL ── */}
        {showResetModal && (
          <div
            onClick={(e) => {
              if (e.target === e.currentTarget) setShowResetModal(false);
            }}
            className="fixed inset-0 z-50 bg-black/75 backdrop-blur-xs flex items-center justify-center p-4 animate-fadeIn overscroll-contain overflow-y-auto"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-md bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-2xl space-y-4 animate-modalPop text-white my-auto"
            >
              <div className="flex items-center justify-between pb-3 border-b border-slate-800">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center">
                    <KeyRound className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-white">Reset Account Password</h3>
                    <p className="text-[11px] text-slate-400">Issues 15-minute expiring token</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setShowResetModal(false)}
                  className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {resetStatus && (
                <div className="p-3 rounded-xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 text-xs flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5 text-emerald-400" />
                  <span>{resetStatus}</span>
                </div>
              )}

              <form onSubmit={handleRequestPasswordReset} className="space-y-3">
                <div>
                  <label
                    htmlFor="reset-email"
                    className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-1"
                  >
                    Registered Email Address
                  </label>
                  <input
                    id="reset-email"
                    name="email"
                    type="email"
                    autoComplete="username"
                    required
                    value={resetEmail}
                    onChange={(e) => setResetEmail(e.target.value)}
                    placeholder="admin@tastybyte.com"
                    className="w-full px-3.5 py-2.5 bg-slate-950 text-white rounded-xl border border-slate-700 text-xs focus:border-emerald-500 focus:outline-none"
                  />
                </div>

                <div className="flex items-center gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setShowResetModal(false)}
                    className="flex-1 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-bold transition-all cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={isResetLoading}
                    className="flex-1 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold shadow-md transition-all cursor-pointer flex items-center justify-center gap-1.5"
                  >
                    {isResetLoading ? (
                      <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                    ) : (
                      <span>Send Reset Token</span>
                    )}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="relative z-10 w-full max-w-7xl mx-auto px-6 py-4 text-center text-xs text-slate-500 border-t border-slate-900">
        TastyByte Operations HQ • Role-Based Admin Panel • Secure Cloud RBAC
      </footer>
    </div>
  );
}
