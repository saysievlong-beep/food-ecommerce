"use client";

import React, { useState, useMemo, useEffect } from "react";
import {
  Users,
  Mail,
  Phone,
  Award,
  DollarSign,
  Calendar,
  Search,
  Sparkles,
  Crown,
  ArrowRight,
  Check,
  Filter,
  RotateCcw,
  TrendingUp,
  X,
  MapPin,
  Eye,
  ShieldAlert,
  Ticket,
  Plus,
  Download,
  Lock,
  Unlock,
  Clock,
  ShoppingBag,
  AlertCircle,
  CheckCircle2,
  Copy,
  ChevronDown,
  Ban,
  FileSpreadsheet,
} from "lucide-react";

export interface CustomerOrderHistory {
  orderId: string;
  date: string;
  items: string;
  amount: number;
  status: "Delivered" | "Preparing" | "Cancelled";
  paymentMethod?: string;
}

export interface CustomerCoupon {
  code: string;
  title: string;
  discount: string;
  expiresAt: string;
}

export interface CustomerProfile {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: "Platinum VIP" | "Gold Member" | "Silver Member" | "Member";
  ordersCount: number;
  totalSpent: number;
  rewardPoints: number;
  joinedDate: string;
  status: "Active" | "VIP" | "Banned";
  address: string;
  lastOrderDate: string;
  orderHistory: CustomerOrderHistory[];
  activeCoupons?: CustomerCoupon[];
  banReason?: string;
}

interface CustomersTabProps {
  searchFilter?: string;
  userRole?: string;
}

const STORAGE_KEY = "tastybyte_admin_customers_v3";

const INITIAL_CUSTOMERS: CustomerProfile[] = [
  {
    id: "c1",
    name: "Alex Vance",
    email: "alex.vance@example.com",
    phone: "+855 12 345 678",
    role: "Gold Member",
    ordersCount: 18,
    totalSpent: 485.5,
    rewardPoints: 240,
    joinedDate: "Jan 2025",
    status: "VIP",
    address: "#142 St 240, Daun Penh, Phnom Penh",
    lastOrderDate: "Today, 12:45 PM",
    activeCoupons: [
      { code: "VIPGOLD10", title: "10% VIP Loyalty Discount", discount: "10%", expiresAt: "Nov 30, 2026" },
    ],
    orderHistory: [
      { orderId: "#TB-35089", date: "Today, 12:45 PM", items: "1x Quattro Formaggi Bianca", amount: 20.9, status: "Delivered", paymentMethod: "Cash" },
      { orderId: "#TB-29104", date: "Nov 11, 2026", items: "2x Truffle Burrata Margherita", amount: 37.0, status: "Delivered", paymentMethod: "ABA KHQR" },
      { orderId: "#TB-18452", date: "Nov 04, 2026", items: "1x Salmon Aburi Nigiri Set (8pcs)", amount: 19.5, status: "Delivered", paymentMethod: "Visa Card" },
      { orderId: "#TB-09210", date: "Oct 28, 2026", items: "1x Pepperoni Diavola Crisp", amount: 17.0, status: "Delivered", paymentMethod: "ABA KHQR" },
    ],
  },
  {
    id: "c2",
    name: "Sarah Connor",
    email: "sarah.c@sky.net",
    phone: "+855 92 110 220",
    role: "Gold Member",
    ordersCount: 24,
    totalSpent: 620.0,
    rewardPoints: 310,
    joinedDate: "Feb 2025",
    status: "VIP",
    address: "#55 Norodom Blvd, Sangkat Boeung Keng Kang 1, Phnom Penh",
    lastOrderDate: "Yesterday, 07:15 PM",
    activeCoupons: [
      { code: "FREESHIPVIP", title: "Free Express Courier Delivery", discount: "Free Delivery", expiresAt: "Dec 15, 2026" },
    ],
    orderHistory: [
      { orderId: "#TB-34980", date: "Yesterday, 07:15 PM", items: "2x Truffle Wagyu Melt Burger", amount: 33.0, status: "Delivered", paymentMethod: "ABA KHQR" },
      { orderId: "#TB-31045", date: "Nov 09, 2026", items: "1x Tom Yum Goong Deluxe (Tiger Prawns)", amount: 12.5, status: "Delivered", paymentMethod: "Cash" },
      { orderId: "#TB-22180", date: "Oct 31, 2026", items: "1x Double Smoked Bacon Smashburger", amount: 15.0, status: "Delivered", paymentMethod: "Visa Card" },
    ],
  },
  {
    id: "c3",
    name: "David Kim",
    email: "david.kim@seoul.kr",
    phone: "+855 77 443 322",
    role: "Silver Member",
    ordersCount: 9,
    totalSpent: 215.0,
    rewardPoints: 95,
    joinedDate: "Mar 2025",
    status: "Active",
    address: "#88 St 310, Boeung Keng Kang 2, Phnom Penh",
    lastOrderDate: "Nov 08, 2026",
    orderHistory: [
      { orderId: "#TB-28512", date: "Nov 08, 2026", items: "1x Salmon Aburi Nigiri Set (8pcs)", amount: 19.5, status: "Delivered", paymentMethod: "ABA KHQR" },
      { orderId: "#TB-19400", date: "Oct 22, 2026", items: "1x Truffle Burrata Margherita", amount: 18.5, status: "Delivered", paymentMethod: "Card" },
    ],
  },
  {
    id: "c4",
    name: "Linnea Berg",
    email: "linnea.berg@nord.se",
    phone: "+855 81 556 877",
    role: "Member",
    ordersCount: 5,
    totalSpent: 110.25,
    rewardPoints: 40,
    joinedDate: "Apr 2025",
    status: "Active",
    address: "Villa 12, Borey Peng Huoth, Sen Sok, Phnom Penh",
    lastOrderDate: "Nov 02, 2026",
    orderHistory: [
      { orderId: "#TB-24109", date: "Nov 02, 2026", items: "1x Slow Simmered French Onion Soup", amount: 10.0, status: "Delivered", paymentMethod: "ABA KHQR" },
      { orderId: "#TB-14201", date: "Oct 15, 2026", items: "1x Creamy Wild Mushroom Bisque", amount: 9.5, status: "Delivered", paymentMethod: "Cash" },
    ],
  },
  {
    id: "c5",
    name: "Michael Scott",
    email: "m.scott@dunder.com",
    phone: "+855 10 998 877",
    role: "Gold Member",
    ordersCount: 32,
    totalSpent: 890.0,
    rewardPoints: 440,
    joinedDate: "Jan 2025",
    status: "VIP",
    address: "Penthouse 4B, De Castle Diamond, Toul Kork, Phnom Penh",
    lastOrderDate: "Today, 11:10 AM",
    activeCoupons: [
      { code: "SCOTT15", title: "$15 Off Large Office Orders", discount: "$15.00 Off", expiresAt: "Nov 25, 2026" },
    ],
    orderHistory: [
      { orderId: "#TB-35102", date: "Today, 11:10 AM", items: "3x Pepperoni Diavola Crisp", amount: 51.0, status: "Delivered", paymentMethod: "Visa Card" },
      { orderId: "#TB-33410", date: "Nov 10, 2026", items: "2x Truffle Wagyu Melt Burger", amount: 33.0, status: "Delivered", paymentMethod: "ABA KHQR" },
    ],
  },
  {
    id: "c6",
    name: "Elena Rostova",
    email: "elena.r@voyager.io",
    phone: "+855 95 882 114",
    role: "Platinum VIP",
    ordersCount: 46,
    totalSpent: 1420.0,
    rewardPoints: 780,
    joinedDate: "Dec 2024",
    status: "VIP",
    address: "The Bridge Tower A, Unit 2801, Tonle Bassac, Phnom Penh",
    lastOrderDate: "Today, 01:55 PM",
    activeCoupons: [
      { code: "PLATINUM20", title: "20% Exclusive Gourmet Pass", discount: "20%", expiresAt: "Dec 31, 2026" },
    ],
    orderHistory: [
      { orderId: "#TB-66575", date: "Today, 01:55 PM", items: "1x Truffle Burrata Margherita", amount: 19.98, status: "Delivered", paymentMethod: "Credit Card (Visa - 4242)" },
      { orderId: "#TB-35012", date: "Yesterday, 08:30 PM", items: "2x Salmon Aburi Nigiri Set (8pcs)", amount: 39.0, status: "Delivered", paymentMethod: "Credit Card" },
      { orderId: "#TB-32119", date: "Nov 10, 2026", items: "1x Quattro Formaggi Bianca, 1x Red Wine", amount: 34.0, status: "Delivered", paymentMethod: "Credit Card" },
    ],
  },
  {
    id: "c7",
    name: "Kenji Sato",
    email: "k.sato@tokyofood.jp",
    phone: "+855 88 331 445",
    role: "Silver Member",
    ordersCount: 14,
    totalSpent: 345.5,
    rewardPoints: 165,
    joinedDate: "May 2025",
    status: "Active",
    address: "#23 Russian Federation Blvd, Toul Kork, Phnom Penh",
    lastOrderDate: "Oct 25, 2026",
    orderHistory: [
      { orderId: "#TB-20150", date: "Oct 25, 2026", items: "1x Salmon Aburi Nigiri Set (8pcs)", amount: 19.5, status: "Delivered", paymentMethod: "ABA KHQR" },
      { orderId: "#TB-15020", date: "Oct 12, 2026", items: "1x Tom Yum Goong Deluxe (Tiger Prawns)", amount: 12.5, status: "Delivered", paymentMethod: "Cash" },
    ],
  },
];

type ActiveFilterMode = "all" | "vip" | "points";

// PII Masking helper: mask email and phone by default
const maskEmail = (email: string): string => {
  if (!email || !email.includes("@")) return "***";
  const [user, domain] = email.split("@");
  if (user.length <= 2) return `${user}***@${domain}`;
  return `${user.slice(0, 2)}***@${domain}`;
};

const maskPhone = (phone: string): string => {
  if (!phone) return "***";
  const trimmed = phone.trim();
  // Transform e.g. "+855 12 345 678" -> "+855 12 *** 678"
  return trimmed.replace(/(\+\d{3}\s*\d{2})\s*[\d\s-]{3,6}(\d{3})/, "$1 *** $2");
};

export default function CustomersTab({
  searchFilter = "",
  userRole = "Owner / Super Admin",
}: CustomersTabProps) {
  // Persistent Customer State
  const [customers, setCustomers] = useState<CustomerProfile[]>(() => {
    if (typeof window !== "undefined") {
      try {
        const saved = localStorage.getItem(STORAGE_KEY);
        if (saved) return JSON.parse(saved);
      } catch {
        // ignore
      }
    }
    return INITIAL_CUSTOMERS;
  });

  const persistCustomers = (updated: CustomerProfile[]) => {
    setCustomers(updated);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    } catch {
      // ignore
    }
  };

  // Filter States
  const [activeFilter, setActiveFilter] = useState<ActiveFilterMode>("all");
  const [tierFilter, setTierFilter] = useState<string>("all");
  const [lastOrderFilter, setLastOrderFilter] = useState<string>("all");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [localSearch, setLocalSearch] = useState<string>("");

  // PII Privacy Masking Toggle (Default: TRUE as requested)
  const [isPiiMasked, setIsPiiMasked] = useState<boolean>(true);

  // Selected Customer for Profile View / Actions
  const [selectedCustomer, setSelectedCustomer] = useState<CustomerProfile | null>(null);

  // Modals
  const [isAddPointsOpen, setIsAddPointsOpen] = useState(false);
  const [pointsCustomer, setPointsCustomer] = useState<CustomerProfile | null>(null);
  const [pointsAmount, setPointsAmount] = useState<number>(50);
  const [pointsReason, setPointsReason] = useState<string>("Loyalty Milestone Reward");

  const [isCouponModalOpen, setIsCouponModalOpen] = useState(false);
  const [couponCustomer, setCouponCustomer] = useState<CustomerProfile | null>(null);
  const [selectedCouponCode, setSelectedCouponCode] = useState<string>("VIPOFF15");
  const [couponExpiryDays, setCouponExpiryDays] = useState<number>(14);

  const [isBanModalOpen, setIsBanModalOpen] = useState(false);
  const [banCustomer, setBanCustomer] = useState<CustomerProfile | null>(null);
  const [banReason, setBanReason] = useState<string>("Chargeback / Payment Dispute Fraud");

  // Toast Notification
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const triggerToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3200);
  };

  // Sync external search filter
  useEffect(() => {
    if (searchFilter) {
      setLocalSearch(searchFilter);
    }
  }, [searchFilter]);

  // Keep selectedCustomer updated if customers change
  useEffect(() => {
    if (selectedCustomer) {
      const refreshed = customers.find((c) => c.id === selectedCustomer.id);
      if (refreshed) setSelectedCustomer(refreshed);
    }
  }, [customers]);

  // Filtered Customers Computation
  const filtered = useMemo(() => {
    const q = (localSearch || searchFilter).trim().toLowerCase();

    return customers.filter((c) => {
      // Search text
      if (q) {
        const matchName = c.name.toLowerCase().includes(q);
        const matchEmail = c.email.toLowerCase().includes(q);
        const matchPhone = c.phone.includes(q);
        const matchId = c.id.toLowerCase().includes(q);
        const matchAddress = c.address.toLowerCase().includes(q);
        if (!matchName && !matchEmail && !matchPhone && !matchId && !matchAddress) {
          return false;
        }
      }

      // Card Filter Mode
      if (activeFilter === "vip") {
        if (c.status !== "VIP" && !c.role.includes("Gold") && !c.role.includes("Platinum")) {
          return false;
        }
      }

      // Member Tier Filter
      if (tierFilter !== "all") {
        if (c.role !== tierFilter) return false;
      }

      // Last Order Date Filter
      if (lastOrderFilter === "today") {
        if (!c.lastOrderDate.toLowerCase().includes("today")) return false;
      } else if (lastOrderFilter === "recent") {
        if (
          !c.lastOrderDate.toLowerCase().includes("today") &&
          !c.lastOrderDate.toLowerCase().includes("yesterday") &&
          !c.lastOrderDate.includes("Nov 1") &&
          !c.lastOrderDate.includes("Nov 0")
        ) {
          return false;
        }
      } else if (lastOrderFilter === "older") {
        if (!c.lastOrderDate.includes("Oct") && !c.lastOrderDate.includes("Sep")) {
          return false;
        }
      }

      // Status Filter
      if (statusFilter !== "all") {
        if (statusFilter === "banned" && c.status !== "Banned") return false;
        if (statusFilter === "active" && c.status !== "Active" && c.status !== "VIP") return false;
        if (statusFilter === "vip" && c.status !== "VIP") return false;
      }

      return true;
    }).sort((a, b) => {
      if (activeFilter === "points") {
        return b.rewardPoints - a.rewardPoints;
      }
      return 0;
    });
  }, [customers, localSearch, searchFilter, activeFilter, tierFilter, lastOrderFilter, statusFilter]);

  const handleCardClick = (mode: ActiveFilterMode) => {
    if (activeFilter === mode && mode !== "all") {
      setActiveFilter("all");
    } else {
      setActiveFilter(mode);
    }
  };

  // ACTION 1: Add Points
  const handleConfirmAddPoints = () => {
    if (!pointsCustomer) return;
    const added = Number(pointsAmount) || 0;
    if (added <= 0) return;

    const updated = customers.map((c) => {
      if (c.id === pointsCustomer.id) {
        return {
          ...c,
          rewardPoints: c.rewardPoints + added,
        };
      }
      return c;
    });

    persistCustomers(updated);
    triggerToast(`⭐ Added +${added} loyalty points to ${pointsCustomer.name}! (${pointsReason})`);
    setIsAddPointsOpen(false);
    setPointsCustomer(null);
  };

  // ACTION 2: Send Coupon
  const COUPON_PRESETS: Record<string, { title: string; discount: string }> = {
    VIPOFF15: { title: "$15 Off Large Order", discount: "$15.00 Off" },
    WELCOME10: { title: "10% Loyalty Discount", discount: "10% Off" },
    FREESHIP: { title: "Free Express Delivery", discount: "Free Delivery" },
    DESSERTGIFT: { title: "Complimentary Chef's Dessert", discount: "Free Dessert" },
  };

  const handleConfirmSendCoupon = () => {
    if (!couponCustomer) return;
    const template = COUPON_PRESETS[selectedCouponCode] || COUPON_PRESETS.VIPOFF15;

    const expDate = new Date();
    expDate.setDate(expDate.getDate() + couponExpiryDays);
    const expDateString = expDate.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });

    const newCoupon: CustomerCoupon = {
      code: `${selectedCouponCode}-${Math.floor(100 + Math.random() * 900)}`,
      title: template.title,
      discount: template.discount,
      expiresAt: expDateString,
    };

    const updated = customers.map((c) => {
      if (c.id === couponCustomer.id) {
        const existing = c.activeCoupons || [];
        return {
          ...c,
          activeCoupons: [newCoupon, ...existing],
        };
      }
      return c;
    });

    persistCustomers(updated);
    triggerToast(`🎟 Sent coupon [${newCoupon.code}] (${template.title}) to ${couponCustomer.name}!`);
    setIsCouponModalOpen(false);
    setCouponCustomer(null);
  };

  // ACTION 3: Ban / Unban Customer
  const handleToggleBan = (targetCustomer: CustomerProfile) => {
    if (targetCustomer.status === "Banned") {
      // Unban directly
      const updated = customers.map((c) => {
        if (c.id === targetCustomer.id) {
          const restoredStatus: "Active" | "VIP" = c.role.includes("Gold") || c.role.includes("Platinum") ? "VIP" : "Active";
          return {
            ...c,
            status: restoredStatus,
            banReason: undefined,
          };
        }
        return c;
      });
      persistCustomers(updated);
      triggerToast(`✅ Unbanned ${targetCustomer.name}. Customer account restored to active status.`);
    } else {
      // Open ban confirmation modal
      setBanCustomer(targetCustomer);
      setIsBanModalOpen(true);
    }
  };

  const handleConfirmBan = () => {
    if (!banCustomer) return;
    const updated = customers.map((c) => {
      if (c.id === banCustomer.id) {
        return {
          ...c,
          status: "Banned" as const,
          banReason: banReason,
        };
      }
      return c;
    });
    persistCustomers(updated);
    triggerToast(`🚫 Banned ${banCustomer.name} (${banReason}). Customer is suspended from ordering.`);
    setIsBanModalOpen(false);
    setBanCustomer(null);
  };

  // ACTION 4: Export CSV (With Email & Phone Masked by Default)
  const handleExportCSV = () => {
    let csv = "ID,Name,Email,Phone,Member Tier,Orders Placed,Total Spent (USD),Reward Points,Address,Last Order Date,Status\n";

    filtered.forEach((c) => {
      const emailVal = isPiiMasked ? maskEmail(c.email) : c.email;
      const phoneVal = isPiiMasked ? maskPhone(c.phone) : c.phone;
      const cleanAddress = (c.address || "").replace(/"/g, '""');

      csv += `"${c.id}","${c.name}","${emailVal}","${phoneVal}","${c.role}",${c.ordersCount},${c.totalSpent.toFixed(2)},${c.rewardPoints},"${cleanAddress}","${c.lastOrderDate}","${c.status}"\n`;
    });

    const encodedUri = encodeURI(`data:text/csv;charset=utf-8,${csv}`);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute(
      "download",
      `TastyByte_Customers_${isPiiMasked ? "PII_Masked" : "Full"}_${new Date().toISOString().slice(0, 10)}.csv`
    );
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    triggerToast(`📥 Exported ${filtered.length} customers (${isPiiMasked ? "🔒 PII Masked" : "🔓 Unmasked"}) to CSV!`);
  };

  return (
    <div className="space-y-5 animate-fadeIn">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 flex items-center gap-2.5 px-4 py-3 bg-slate-900 text-white rounded-2xl shadow-2xl border border-emerald-500/40 animate-in fade-in slide-in-from-bottom-4 duration-200">
          <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
          <span className="text-xs sm:text-sm font-semibold">{toastMessage}</span>
        </div>
      )}

      {/* ── EXECUTIVE PURPOSE & ROLE HEADER ── */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl p-4 sm:p-5 border border-slate-200/80 dark:border-slate-800 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-full text-[11px] font-black uppercase tracking-wider bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border border-emerald-500/20 flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              <span>Customer CRM &amp; Loyalty Hub</span>
            </span>
            <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-purple-50 text-purple-700 border border-purple-200 dark:bg-purple-950/60 dark:text-purple-300 dark:border-purple-800 flex items-center gap-1">
              <span>👑</span>
              <span>Roles: Owner, Operations</span>
            </span>
            {isPiiMasked && (
              <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300 border border-slate-200 dark:border-slate-700 flex items-center gap-1">
                <Lock className="w-3 h-3 text-emerald-600" />
                <span>PII Protected (Masked by Default)</span>
              </span>
            )}
          </div>
          <h1 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white tracking-tight flex items-center gap-2">
            <span>Customer Directory &amp; Loyalty Program</span>
            <Sparkles className="w-5 h-5 text-emerald-600" />
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 max-w-2xl">
            Customer profiles, order histories, lifetime spending, reward points management, promotional coupon dispatch, and PII-masked compliance exports.
          </p>
        </div>

        {/* Quick Action Shortcuts */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setIsPiiMasked(!isPiiMasked)}
            className={`px-3 py-2 rounded-xl text-xs font-bold transition-all border cursor-pointer flex items-center gap-1.5 ${
              isPiiMasked
                ? "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:bg-slate-200"
                : "bg-amber-50 dark:bg-amber-950/60 text-amber-900 dark:text-amber-300 border-amber-300 dark:border-amber-700"
            }`}
            title="Toggle PII Masking"
          >
            {isPiiMasked ? <Lock className="w-3.5 h-3.5 text-emerald-600" /> : <Unlock className="w-3.5 h-3.5 text-amber-600" />}
            <span>{isPiiMasked ? "PII Masked" : "PII Revealed"}</span>
          </button>

          <button
            type="button"
            onClick={handleExportCSV}
            className="px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition-all shadow-xs flex items-center gap-1.5 cursor-pointer active:scale-95"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Export CSV</span>
          </button>
        </div>
      </div>

      {/* ── TOP KPI STAT CARDS (MATCHING SCREENSHOT) ── */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {/* Card 1: Registered Members */}
        <div
          role="button"
          tabIndex={0}
          onClick={() => handleCardClick("all")}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              handleCardClick("all");
            }
          }}
          aria-pressed={activeFilter === "all"}
          className={`group p-5 rounded-2xl border transition-all duration-200 cursor-pointer select-none text-left touch-manipulation relative overflow-hidden outline-none ${
            activeFilter === "all"
              ? "bg-gradient-to-b from-white to-emerald-50/40 dark:from-slate-900 dark:to-emerald-950/20 border-emerald-400 dark:border-emerald-500/60 ring-2 ring-emerald-500/40 shadow-lg shadow-emerald-500/10 scale-[1.01]"
              : "bg-white dark:bg-slate-900 border-slate-200/90 dark:border-slate-800 hover:border-emerald-300 dark:hover:border-emerald-500/50 hover:shadow-lg hover:shadow-emerald-500/10 hover:-translate-y-1 active:scale-[0.98]"
          }`}
        >
          <div
            className={`absolute top-0 left-0 right-0 bg-gradient-to-r from-emerald-500 via-teal-400 to-emerald-600 transition-all duration-300 ${
              activeFilter === "all" ? "h-2 shadow-xs shadow-emerald-500" : "h-1 group-hover:h-2"
            }`}
          />
          <div className="flex items-start justify-between gap-3">
            <div>
              <span className="text-[11px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider block">
                Registered Members
              </span>
              <div className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white mt-1 tracking-tight group-hover:text-emerald-700 dark:group-hover:text-emerald-300 transition-colors">
                1,842
              </div>
            </div>
            <div
              className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 transition-all duration-300 group-hover:scale-110 group-hover:rotate-3 ${
                activeFilter === "all"
                  ? "bg-emerald-500 text-white shadow-md shadow-emerald-500/30 ring-2 ring-emerald-300/60"
                  : "bg-emerald-50 text-emerald-600 dark:bg-emerald-950/60 dark:text-emerald-400 group-hover:bg-emerald-500 group-hover:text-white"
              }`}
            >
              <Users className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-3 pt-3 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between text-[11px]">
            <span className="text-emerald-600 dark:text-emerald-400 font-bold inline-flex items-center gap-1.5">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              +38 this week
            </span>
            {activeFilter === "all" ? (
              <span className="font-bold text-emerald-600 dark:text-emerald-400 inline-flex items-center gap-1 bg-emerald-50 dark:bg-emerald-950/60 px-2 py-0.5 rounded-md">
                <Check className="w-3 h-3" /> Showing All
              </span>
            ) : (
              <span className="font-medium text-slate-400 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 inline-flex items-center gap-0.5 opacity-70 group-hover:opacity-100 transition-all group-hover:translate-x-0.5">
                View all <ArrowRight className="w-3 h-3" />
              </span>
            )}
          </div>
        </div>

        {/* Card 2: VIP / Gold Customers */}
        <div
          role="button"
          tabIndex={0}
          onClick={() => handleCardClick("vip")}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              handleCardClick("vip");
            }
          }}
          aria-pressed={activeFilter === "vip"}
          className={`group p-5 rounded-2xl border transition-all duration-200 cursor-pointer select-none text-left touch-manipulation relative overflow-hidden outline-none ${
            activeFilter === "vip"
              ? "bg-gradient-to-b from-white to-amber-50/40 dark:from-slate-900 dark:to-amber-950/20 border-amber-400 dark:border-amber-500/60 ring-2 ring-amber-500/40 shadow-lg shadow-amber-500/10 scale-[1.01]"
              : "bg-white dark:bg-slate-900 border-slate-200/90 dark:border-slate-800 hover:border-amber-300 dark:hover:border-amber-500/50 hover:shadow-lg hover:shadow-amber-500/10 hover:-translate-y-1 active:scale-[0.98]"
          }`}
        >
          <div
            className={`absolute top-0 left-0 right-0 bg-gradient-to-r from-amber-500 via-orange-400 to-amber-600 transition-all duration-300 ${
              activeFilter === "vip" ? "h-2 shadow-xs shadow-amber-500" : "h-1 group-hover:h-2"
            }`}
          />
          <div className="flex items-start justify-between gap-3">
            <div>
              <span className="text-[11px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider block">
                VIP / Gold Customers
              </span>
              <div className="text-2xl sm:text-3xl font-black text-amber-600 dark:text-amber-400 mt-1 tracking-tight group-hover:text-amber-700 dark:group-hover:text-amber-300 transition-colors">
                324
              </div>
            </div>
            <div
              className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 transition-all duration-300 group-hover:scale-110 group-hover:rotate-6 ${
                activeFilter === "vip"
                  ? "bg-amber-500 text-white shadow-md shadow-amber-500/30 ring-2 ring-amber-300/60"
                  : "bg-amber-50 text-amber-600 dark:bg-amber-950/60 dark:text-amber-400 group-hover:bg-amber-500 group-hover:text-white"
              }`}
            >
              <Crown className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-3 pt-3 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between text-[11px]">
            <span className="text-slate-500 dark:text-slate-400 font-medium truncate max-w-[150px]">
              64% of total volume
            </span>
            {activeFilter === "vip" ? (
              <span className="font-bold text-amber-700 dark:text-amber-300 inline-flex items-center gap-1 bg-amber-100/80 dark:bg-amber-950/60 px-2 py-0.5 rounded-md border border-amber-200 dark:border-amber-800/40">
                <Check className="w-3 h-3" /> Filtered
              </span>
            ) : (
              <span className="font-medium text-slate-400 group-hover:text-amber-600 dark:group-hover:text-amber-400 inline-flex items-center gap-0.5 opacity-70 group-hover:opacity-100 transition-all group-hover:translate-x-0.5">
                Filter VIP <ArrowRight className="w-3 h-3" />
              </span>
            )}
          </div>
        </div>

        {/* Card 3: Loyalty Points Outstanding */}
        <div
          role="button"
          tabIndex={0}
          onClick={() => handleCardClick("points")}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              handleCardClick("points");
            }
          }}
          aria-pressed={activeFilter === "points"}
          className={`group p-5 rounded-2xl border transition-all duration-200 cursor-pointer select-none text-left touch-manipulation relative overflow-hidden outline-none ${
            activeFilter === "points"
              ? "bg-gradient-to-b from-white to-purple-50/40 dark:from-slate-900 dark:to-purple-950/20 border-purple-400 dark:border-purple-500/60 ring-2 ring-purple-500/40 shadow-lg shadow-purple-500/10 scale-[1.01]"
              : "bg-white dark:bg-slate-900 border-slate-200/90 dark:border-slate-800 hover:border-purple-300 dark:hover:border-purple-500/50 hover:shadow-lg hover:shadow-purple-500/10 hover:-translate-y-1 active:scale-[0.98]"
          }`}
        >
          <div
            className={`absolute top-0 left-0 right-0 bg-gradient-to-r from-purple-500 via-fuchsia-400 to-indigo-600 transition-all duration-300 ${
              activeFilter === "points" ? "h-2 shadow-xs shadow-purple-500" : "h-1 group-hover:h-2"
            }`}
          />
          <div className="flex items-start justify-between gap-3">
            <div>
              <span className="text-[11px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider block">
                Loyalty Points Outstanding
              </span>
              <div className="text-2xl sm:text-3xl font-black text-purple-600 dark:text-purple-400 mt-1 tracking-tight group-hover:text-purple-700 dark:group-hover:text-purple-300 transition-colors">
                42,850 <span className="text-sm font-bold text-purple-400">pts</span>
              </div>
            </div>
            <div
              className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 transition-all duration-300 group-hover:scale-110 group-hover:-rotate-6 ${
                activeFilter === "points"
                  ? "bg-purple-500 text-white shadow-md shadow-purple-500/30 ring-2 ring-purple-300/60"
                  : "bg-purple-50 text-purple-600 dark:bg-purple-950/60 dark:text-purple-400 group-hover:bg-purple-500 group-hover:text-white"
              }`}
            >
              <Sparkles className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-3 pt-3 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between text-[11px]">
            <span className="text-slate-500 dark:text-slate-400 font-medium">
              Avg 45 pts / member
            </span>
            {activeFilter === "points" ? (
              <span className="font-bold text-purple-700 dark:text-purple-300 inline-flex items-center gap-1 bg-purple-100/80 dark:bg-purple-950/60 px-2 py-0.5 rounded-md border border-purple-200 dark:border-purple-800/40">
                <TrendingUp className="w-3 h-3" /> Sorted
              </span>
            ) : (
              <span className="font-medium text-slate-400 group-hover:text-purple-600 dark:group-hover:text-purple-400 inline-flex items-center gap-0.5 opacity-70 group-hover:opacity-100 transition-all group-hover:translate-x-0.5">
                Sort points <ArrowRight className="w-3 h-3" />
              </span>
            )}
          </div>
        </div>
      </div>

      {/* ── TOOLBAR: SEARCH & FILTERS & PII MASKING & EXPORT ── */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl p-4 border border-slate-200/90 dark:border-slate-800 shadow-2xs space-y-3">
        <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-3">
          {/* Search Box */}
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              placeholder="Search by name, email, phone, ID, or address..."
              value={localSearch}
              onChange={(e) => setLocalSearch(e.target.value)}
              className="w-full pl-9 pr-8 py-2 bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 rounded-xl text-xs font-medium text-slate-800 dark:text-slate-100 placeholder-slate-400 outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 transition-all"
            />
            {localSearch && (
              <button
                type="button"
                onClick={() => setLocalSearch("")}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 p-1"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {/* Quick Filter Selectors */}
          <div className="flex flex-wrap items-center gap-2">
            {/* Filter 1: Member Tier */}
            <div className="relative">
              <select
                value={tierFilter}
                onChange={(e) => setTierFilter(e.target.value)}
                className="appearance-none bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl pl-3 pr-7 py-2 text-xs font-semibold text-slate-700 dark:text-slate-200 outline-none focus:border-emerald-500 cursor-pointer"
              >
                <option value="all">All Member Tiers</option>
                <option value="Platinum VIP">👑 Platinum VIP</option>
                <option value="Gold Member">⭐ Gold Member</option>
                <option value="Silver Member">🥈 Silver Member</option>
                <option value="Member">👤 Regular Member</option>
              </select>
              <ChevronDown className="w-3.5 h-3.5 text-slate-400 pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2" />
            </div>

            {/* Filter 2: Last Order Date */}
            <div className="relative">
              <select
                value={lastOrderFilter}
                onChange={(e) => setLastOrderFilter(e.target.value)}
                className="appearance-none bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl pl-3 pr-7 py-2 text-xs font-semibold text-slate-700 dark:text-slate-200 outline-none focus:border-emerald-500 cursor-pointer"
              >
                <option value="all">All Order Dates</option>
                <option value="today">Ordered Today</option>
                <option value="recent">Recent (Last 7 Days)</option>
                <option value="older">Older (&gt; 30 Days)</option>
              </select>
              <ChevronDown className="w-3.5 h-3.5 text-slate-400 pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2" />
            </div>

            {/* Filter 3: Customer Status */}
            <div className="relative">
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="appearance-none bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl pl-3 pr-7 py-2 text-xs font-semibold text-slate-700 dark:text-slate-200 outline-none focus:border-emerald-500 cursor-pointer"
              >
                <option value="all">All Statuses</option>
                <option value="active">Active Only</option>
                <option value="vip">VIP Only</option>
                <option value="banned">Banned / Suspended</option>
              </select>
              <ChevronDown className="w-3.5 h-3.5 text-slate-400 pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2" />
            </div>

            {/* PII Privacy Toggle Button */}
            <button
              type="button"
              onClick={() => setIsPiiMasked(!isPiiMasked)}
              title={isPiiMasked ? "PII is masked for privacy. Click to reveal." : "PII is visible. Click to mask."}
              className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold transition-all border cursor-pointer ${
                isPiiMasked
                  ? "bg-emerald-50 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300 border-emerald-300 dark:border-emerald-700"
                  : "bg-amber-50 text-amber-900 dark:bg-amber-950/60 dark:text-amber-300 border-amber-300 dark:border-amber-700"
              }`}
            >
              {isPiiMasked ? (
                <>
                  <Lock className="w-3.5 h-3.5 text-emerald-600" />
                  <span>PII Masked</span>
                </>
              ) : (
                <>
                  <Unlock className="w-3.5 h-3.5 text-amber-600" />
                  <span>PII Revealed</span>
                </>
              )}
            </button>

            {/* Export CSV Button (Masked by default) */}
            <button
              type="button"
              onClick={handleExportCSV}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold bg-emerald-600 hover:bg-emerald-700 text-white shadow-xs transition-colors cursor-pointer"
              title="Export Customer Directory to CSV"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Export CSV</span>
            </button>
          </div>
        </div>

        {/* Active Filters Pill Bar */}
        {(localSearch || tierFilter !== "all" || lastOrderFilter !== "all" || statusFilter !== "all" || activeFilter !== "all") && (
          <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-100 dark:border-slate-800 text-[11px]">
            <div className="flex flex-wrap items-center gap-1.5 text-slate-500 dark:text-slate-400">
              <span className="font-semibold">Active Criteria:</span>
              {activeFilter !== "all" && (
                <span className="bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 px-2 py-0.5 rounded-md font-bold">
                  Card: {activeFilter.toUpperCase()}
                </span>
              )}
              {tierFilter !== "all" && (
                <span className="bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300 px-2 py-0.5 rounded-md font-bold">
                  Tier: {tierFilter}
                </span>
              )}
              {lastOrderFilter !== "all" && (
                <span className="bg-blue-100 text-blue-800 dark:bg-blue-950 dark:text-blue-300 px-2 py-0.5 rounded-md font-bold">
                  Order: {lastOrderFilter}
                </span>
              )}
              {statusFilter !== "all" && (
                <span className="bg-purple-100 text-purple-800 dark:bg-purple-950 dark:text-purple-300 px-2 py-0.5 rounded-md font-bold">
                  Status: {statusFilter}
                </span>
              )}
              {localSearch && (
                <span className="bg-slate-200 text-slate-800 dark:bg-slate-800 dark:text-slate-300 px-2 py-0.5 rounded-md font-bold">
                  &ldquo;{localSearch}&rdquo;
                </span>
              )}
              <span>({filtered.length} matches)</span>
            </div>

            <button
              type="button"
              onClick={() => {
                setLocalSearch("");
                setTierFilter("all");
                setLastOrderFilter("all");
                setStatusFilter("all");
                setActiveFilter("all");
              }}
              className="inline-flex items-center gap-1 text-slate-500 hover:text-emerald-600 font-bold cursor-pointer"
            >
              <RotateCcw className="w-3 h-3" /> Reset Filters
            </button>
          </div>
        )}
      </div>

      {/* ── DIRECTORY TABLE ── */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/90 dark:border-slate-800 shadow-2xs overflow-hidden">
        <div className="px-5 py-4 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between gap-3 flex-wrap">
          <div>
            <h2 className="text-sm font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
              Customer Directory
              <span className="text-[10px] font-bold text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/60 px-2 py-0.5 rounded-full border border-emerald-200 dark:border-emerald-800">
                {filtered.length} Customers
              </span>
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Loyalty tiers, order history, points &amp; privacy-protected contact data
            </p>
          </div>

          <div className="text-[11px] text-slate-400 flex items-center gap-3">
            <span className="inline-flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-emerald-500" /> Active / VIP
            </span>
            <span className="inline-flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-rose-500" /> Banned
            </span>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 dark:bg-slate-800/60 text-slate-500 dark:text-slate-400 font-bold uppercase tracking-wider text-[10px] border-b border-slate-100 dark:border-slate-800">
              <tr>
                <th className="px-5 py-3.5">Customer</th>
                <th className="px-4 py-3.5">Contact Details</th>
                <th className="px-4 py-3.5">Member Tier</th>
                <th className="px-4 py-3.5">Orders Placed</th>
                <th className="px-4 py-3.5">Total Spent</th>
                <th className="px-4 py-3.5">Points Balance</th>
                <th className="px-4 py-3.5">Last Order / Joined</th>
                <th className="px-4 py-3.5">Status</th>
                <th className="px-5 py-3.5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800/80">
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={9} className="px-5 py-12 text-center text-slate-400">
                    <Users className="w-8 h-8 text-slate-300 mx-auto mb-2" />
                    <p className="font-semibold text-slate-600 dark:text-slate-300">No customers found</p>
                    <p className="text-xs text-slate-400 mt-0.5">Try adjusting your search criteria or resetting filters.</p>
                  </td>
                </tr>
              ) : (
                filtered.map((c) => {
                  const isBanned = c.status === "Banned";

                  return (
                    <tr
                      key={c.id}
                      className={`hover:bg-slate-50/80 dark:hover:bg-slate-800/50 transition-colors ${
                        isBanned ? "bg-rose-50/30 dark:bg-rose-950/20" : ""
                      }`}
                    >
                      {/* Customer Name & ID */}
                      <td className="px-5 py-3.5">
                        <div className="flex items-center gap-2.5">
                          <div
                            className={`w-9 h-9 rounded-full font-bold flex items-center justify-center shrink-0 shadow-2xs ${
                              isBanned
                                ? "bg-rose-100 text-rose-700 dark:bg-rose-950 dark:text-rose-300"
                                : c.role.includes("Platinum")
                                ? "bg-purple-100 text-purple-800 dark:bg-purple-950 dark:text-purple-300"
                                : c.role.includes("Gold")
                                ? "bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300"
                                : "bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300"
                            }`}
                          >
                            {c.name.charAt(0)}
                          </div>
                          <div>
                            <button
                              type="button"
                              onClick={() => setSelectedCustomer(c)}
                              className="font-bold text-slate-900 dark:text-white hover:text-emerald-600 dark:hover:text-emerald-400 text-left cursor-pointer transition-colors"
                            >
                              {c.name}
                            </button>
                            <span className="text-[10px] text-slate-400 block">
                              ID: {c.id}
                            </span>
                          </div>
                        </div>
                      </td>

                      {/* Contact Details (Masked by Default) */}
                      <td className="px-4 py-3.5">
                        <div className="text-slate-800 dark:text-slate-200 font-medium">
                          {isPiiMasked ? maskEmail(c.email) : c.email}
                        </div>
                        <div className="text-[11px] text-slate-400">
                          {isPiiMasked ? maskPhone(c.phone) : c.phone}
                        </div>
                      </td>

                      {/* Member Tier */}
                      <td className="px-4 py-3.5">
                        <span
                          className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold ${
                            c.role.includes("Platinum")
                              ? "bg-purple-100 text-purple-900 dark:bg-purple-950/70 dark:text-purple-300 border border-purple-300 dark:border-purple-800/60"
                              : c.role.includes("Gold")
                              ? "bg-amber-100 text-amber-900 dark:bg-amber-950/70 dark:text-amber-300 border border-amber-300 dark:border-amber-800/60"
                              : c.role.includes("Silver")
                              ? "bg-slate-200 text-slate-800 dark:bg-slate-800 dark:text-slate-300 border border-slate-300 dark:border-slate-700"
                              : "bg-emerald-50 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800/60"
                          }`}
                        >
                          <Award className="w-3 h-3" />
                          {c.role}
                        </span>
                      </td>

                      {/* Orders Placed */}
                      <td className="px-4 py-3.5 font-bold text-slate-800 dark:text-slate-200">
                        {c.ordersCount} orders
                      </td>

                      {/* Total Spent */}
                      <td className="px-4 py-3.5 font-extrabold text-emerald-700 dark:text-emerald-400">
                        ${c.totalSpent.toFixed(2)}
                      </td>

                      {/* Points Balance */}
                      <td className="px-4 py-3.5">
                        <span className="font-bold px-2 py-0.5 rounded-md border text-[11px] inline-flex items-center gap-1 text-amber-600 bg-amber-50 border-amber-200 dark:bg-amber-950/60 dark:text-amber-400 dark:border-amber-800/60">
                          ⭐ {c.rewardPoints} pts
                        </span>
                      </td>

                      {/* Last Order / Joined */}
                      <td className="px-4 py-3.5 text-slate-500 dark:text-slate-400">
                        <div className="font-semibold text-slate-700 dark:text-slate-200 text-[11px]">
                          {c.lastOrderDate}
                        </div>
                        <div className="text-[10px] text-slate-400">
                          Joined {c.joinedDate}
                        </div>
                      </td>

                      {/* Status */}
                      <td className="px-4 py-3.5">
                        {isBanned ? (
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-black bg-rose-100 text-rose-800 border border-rose-300 dark:bg-rose-950/60 dark:text-rose-300">
                            <Ban className="w-3 h-3 text-rose-600" /> Banned
                          </span>
                        ) : c.status === "VIP" ? (
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-black bg-amber-100 text-amber-800 border border-amber-300 dark:bg-amber-950/60 dark:text-amber-300">
                            <Crown className="w-3 h-3 text-amber-600" /> VIP
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-black bg-emerald-100 text-emerald-800 border border-emerald-300 dark:bg-emerald-950/60 dark:text-emerald-300">
                            <Check className="w-3 h-3 text-emerald-600" /> Active
                          </span>
                        )}
                      </td>

                      {/* Actions Column */}
                      <td className="px-5 py-3.5 text-right">
                        <div className="flex items-center justify-end gap-1.5">
                          {/* View Profile */}
                          <button
                            type="button"
                            onClick={() => setSelectedCustomer(c)}
                            title="View Full Customer Profile"
                            className="p-1.5 rounded-lg text-slate-500 hover:text-emerald-600 hover:bg-emerald-50 dark:hover:bg-slate-800 transition-colors cursor-pointer"
                          >
                            <Eye className="w-4 h-4" />
                          </button>

                          {/* Add Points */}
                          <button
                            type="button"
                            onClick={() => {
                              setPointsCustomer(c);
                              setPointsAmount(50);
                              setIsAddPointsOpen(true);
                            }}
                            title="Add Loyalty Points"
                            className="p-1.5 rounded-lg text-slate-500 hover:text-purple-600 hover:bg-purple-50 dark:hover:bg-slate-800 transition-colors cursor-pointer"
                          >
                            <Sparkles className="w-4 h-4" />
                          </button>

                          {/* Send Coupon */}
                          <button
                            type="button"
                            onClick={() => {
                              setCouponCustomer(c);
                              setIsCouponModalOpen(true);
                            }}
                            title="Send Promotional Coupon"
                            className="p-1.5 rounded-lg text-slate-500 hover:text-amber-600 hover:bg-amber-50 dark:hover:bg-slate-800 transition-colors cursor-pointer"
                          >
                            <Ticket className="w-4 h-4" />
                          </button>

                          {/* Ban / Unban */}
                          <button
                            type="button"
                            onClick={() => handleToggleBan(c)}
                            title={isBanned ? "Lift Ban & Reactivate" : "Ban Customer"}
                            className={`p-1.5 rounded-lg transition-colors cursor-pointer ${
                              isBanned
                                ? "text-emerald-600 hover:bg-emerald-100"
                                : "text-slate-400 hover:text-rose-600 hover:bg-rose-50"
                            }`}
                          >
                            {isBanned ? <Check className="w-4 h-4" /> : <Ban className="w-4 h-4" />}
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* ══════════════════════════════════════════════════════════
          MODAL 1: CUSTOMER PROFILE SLIDE-OVER / DETAIL MODAL
      ══════════════════════════════════════════════════════════ */}
      {selectedCustomer && (
        <div
          onClick={(e) => {
            if (e.target === e.currentTarget) setSelectedCustomer(null);
          }}
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-5 animate-fadeIn overscroll-contain overflow-y-auto"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200 dark:border-slate-800 shadow-2xl space-y-5 animate-modalPop max-h-[92vh] overflow-y-auto overscroll-contain my-auto"
          >
            {/* Header */}
            <div className="flex items-start justify-between pb-4 border-b border-slate-100 dark:border-slate-800 gap-3">
              <div className="flex items-center gap-3">
                <div
                  className={`w-12 h-12 rounded-2xl font-black text-lg flex items-center justify-center shrink-0 shadow-md ${
                    selectedCustomer.status === "Banned"
                      ? "bg-rose-100 text-rose-800 dark:bg-rose-950"
                      : selectedCustomer.role.includes("Platinum")
                      ? "bg-purple-100 text-purple-900 dark:bg-purple-950"
                      : "bg-emerald-100 text-emerald-900 dark:bg-emerald-950"
                  }`}
                >
                  {selectedCustomer.name.charAt(0)}
                </div>
                <div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <h3 className="text-lg font-black text-slate-900 dark:text-white">
                      {selectedCustomer.name}
                    </h3>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                      ID: {selectedCustomer.id}
                    </span>
                    {selectedCustomer.status === "Banned" ? (
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300">
                        Banned
                      </span>
                    ) : (
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">
                        Active VIP
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                    Member Tier: <span className="font-bold text-amber-600">{selectedCustomer.role}</span> · Member since {selectedCustomer.joinedDate}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setSelectedCustomer(null)}
                className="text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 p-1.5 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Banned Notice if Banned */}
            {selectedCustomer.status === "Banned" && (
              <div className="p-3.5 bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800 rounded-2xl flex items-center gap-3 text-xs text-rose-800 dark:text-rose-200">
                <ShieldAlert className="w-5 h-5 text-rose-600 shrink-0" />
                <div>
                  <span className="font-bold">Customer Account Suspended:</span>{" "}
                  {selectedCustomer.banReason || "Administrative restriction applied."}
                </div>
              </div>
            )}

            {/* Contact & Address Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 bg-slate-50 dark:bg-slate-800/50 p-4 rounded-2xl border border-slate-100 dark:border-slate-800 text-xs">
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-slate-700 dark:text-slate-200">
                  <Mail className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span className="font-semibold truncate">
                    {isPiiMasked ? maskEmail(selectedCustomer.email) : selectedCustomer.email}
                  </span>
                </div>
                <div className="flex items-center gap-2 text-slate-700 dark:text-slate-200">
                  <Phone className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span className="font-semibold">
                    {isPiiMasked ? maskPhone(selectedCustomer.phone) : selectedCustomer.phone}
                  </span>
                </div>
              </div>

              <div className="space-y-2 border-t sm:border-t-0 sm:border-l border-slate-200 dark:border-slate-700 pt-2 sm:pt-0 sm:pl-4">
                <div className="flex items-start gap-2 text-slate-700 dark:text-slate-200">
                  <MapPin className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold block text-slate-900 dark:text-white">Delivery Address:</span>
                    <span className="text-slate-600 dark:text-slate-300 font-medium">
                      {selectedCustomer.address}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Metrics Bar */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              <div className="bg-slate-50 dark:bg-slate-800/70 p-3 rounded-xl border border-slate-100 dark:border-slate-800 text-center">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Total Spent</span>
                <span className="text-base font-black text-emerald-700 dark:text-emerald-400">
                  ${selectedCustomer.totalSpent.toFixed(2)}
                </span>
              </div>
              <div className="bg-slate-50 dark:bg-slate-800/70 p-3 rounded-xl border border-slate-100 dark:border-slate-800 text-center">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Orders</span>
                <span className="text-base font-black text-slate-900 dark:text-white">
                  {selectedCustomer.ordersCount} orders
                </span>
              </div>
              <div className="bg-slate-50 dark:bg-slate-800/70 p-3 rounded-xl border border-slate-100 dark:border-slate-800 text-center">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Points Balance</span>
                <span className="text-base font-black text-purple-600 dark:text-purple-400">
                  {selectedCustomer.rewardPoints} pts
                </span>
              </div>
              <div className="bg-slate-50 dark:bg-slate-800/70 p-3 rounded-xl border border-slate-100 dark:border-slate-800 text-center">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Last Order</span>
                <span className="text-xs font-bold text-slate-800 dark:text-slate-200 truncate block mt-0.5">
                  {selectedCustomer.lastOrderDate}
                </span>
              </div>
            </div>

            {/* Active Coupons Section */}
            {selectedCustomer.activeCoupons && selectedCustomer.activeCoupons.length > 0 && (
              <div className="space-y-2">
                <h4 className="text-xs font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                  <Ticket className="w-3.5 h-3.5 text-amber-500" /> Active Loyalty Coupons ({selectedCustomer.activeCoupons.length})
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {selectedCustomer.activeCoupons.map((c, i) => (
                    <div
                      key={i}
                      className="p-3 bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800/60 rounded-xl flex items-center justify-between text-xs"
                    >
                      <div>
                        <span className="font-mono font-bold text-amber-900 dark:text-amber-200 bg-amber-100 dark:bg-amber-900/60 px-2 py-0.5 rounded-md border border-amber-300">
                          {c.code}
                        </span>
                        <p className="text-[11px] text-slate-600 dark:text-slate-400 mt-1 font-medium">{c.title}</p>
                      </div>
                      <span className="text-[10px] text-amber-700 dark:text-amber-300 font-bold">
                        Exp: {c.expiresAt}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Order History Table */}
            <div className="space-y-2">
              <h4 className="text-xs font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-emerald-600" /> Historical Orders ({selectedCustomer.orderHistory.length})
              </h4>
              <div className="border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden max-h-56 overflow-y-auto">
                <table className="w-full text-left text-xs">
                  <thead className="bg-slate-50 dark:bg-slate-800 text-slate-500 font-bold text-[10px] uppercase">
                    <tr>
                      <th className="px-3.5 py-2">Order ID</th>
                      <th className="px-3 py-2">Date</th>
                      <th className="px-3 py-2">Items</th>
                      <th className="px-3 py-2">Total</th>
                      <th className="px-3.5 py-2 text-right">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                    {selectedCustomer.orderHistory.map((oh, i) => (
                      <tr key={i} className="hover:bg-slate-50/60 dark:hover:bg-slate-800/40">
                        <td className="px-3.5 py-2 font-mono font-bold text-emerald-700 dark:text-emerald-400">
                          {oh.orderId}
                        </td>
                        <td className="px-3 py-2 text-slate-500 whitespace-nowrap">{oh.date}</td>
                        <td className="px-3 py-2 text-slate-700 dark:text-slate-300 truncate max-w-[180px]">
                          {oh.items}
                        </td>
                        <td className="px-3 py-2 font-black text-slate-900 dark:text-white">
                          ${oh.amount.toFixed(2)}
                        </td>
                        <td className="px-3.5 py-2 text-right">
                          <span className="inline-block px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-800">
                            {oh.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Profile Action Footer */}
            <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex flex-wrap items-center justify-between gap-2.5">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setPointsCustomer(selectedCustomer);
                    setPointsAmount(50);
                    setIsAddPointsOpen(true);
                  }}
                  className="px-3 py-1.5 rounded-xl bg-purple-600 hover:bg-purple-700 text-white text-xs font-bold transition-colors flex items-center gap-1.5 cursor-pointer shadow-xs"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>+ Add Points</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setCouponCustomer(selectedCustomer);
                    setIsCouponModalOpen(true);
                  }}
                  className="px-3 py-1.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-white text-xs font-bold transition-colors flex items-center gap-1.5 cursor-pointer shadow-xs"
                >
                  <Ticket className="w-3.5 h-3.5" />
                  <span>Send Coupon</span>
                </button>
              </div>

              <button
                type="button"
                onClick={() => handleToggleBan(selectedCustomer)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-colors flex items-center gap-1.5 cursor-pointer border ${
                  selectedCustomer.status === "Banned"
                    ? "bg-emerald-50 text-emerald-800 border-emerald-300 hover:bg-emerald-100"
                    : "bg-rose-50 text-rose-800 border-rose-300 hover:bg-rose-100"
                }`}
              >
                {selectedCustomer.status === "Banned" ? (
                  <>
                    <Check className="w-3.5 h-3.5" />
                    <span>Lift Ban</span>
                  </>
                ) : (
                  <>
                    <Ban className="w-3.5 h-3.5" />
                    <span>Ban Customer</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ══════════════════════════════════════════════════════════
          MODAL 2: ADD LOYALTY POINTS MODAL
      ══════════════════════════════════════════════════════════ */}
      {isAddPointsOpen && pointsCustomer && (
        <div
          onClick={(e) => {
            if (e.target === e.currentTarget) setIsAddPointsOpen(false);
          }}
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 animate-fadeIn overscroll-contain overflow-y-auto"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200 dark:border-slate-800 shadow-2xl space-y-4 animate-modalPop my-auto"
          >
            <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-purple-100 text-purple-700 flex items-center justify-center">
                  <Sparkles className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-sm font-black text-slate-900 dark:text-white">
                    Add Loyalty Points
                  </h3>
                  <p className="text-[11px] text-slate-500">
                    Award reward points to {pointsCustomer.name}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setIsAddPointsOpen(false)}
                className="text-slate-400 hover:text-slate-700 p-1"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Current Balance Banner */}
            <div className="p-3 bg-purple-50 dark:bg-purple-950/40 border border-purple-200 dark:border-purple-800 rounded-xl flex items-center justify-between text-xs">
              <span className="text-purple-800 dark:text-purple-300 font-medium">Current Balance:</span>
              <span className="font-black text-purple-900 dark:text-purple-200 text-sm">
                ⭐ {pointsCustomer.rewardPoints} pts
              </span>
            </div>

            {/* Amount Presets */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
                Quick Amount Presets
              </label>
              <div className="grid grid-cols-4 gap-2">
                {[50, 100, 250, 500].map((amt) => (
                  <button
                    key={amt}
                    type="button"
                    onClick={() => setPointsAmount(amt)}
                    className={`py-2 rounded-xl text-xs font-black transition-all cursor-pointer border ${
                      pointsAmount === amt
                        ? "bg-purple-600 text-white border-purple-600 shadow-sm"
                        : "bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-purple-300"
                    }`}
                  >
                    +{amt}
                  </button>
                ))}
              </div>
            </div>

            {/* Custom Amount Input */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
                Points to Credit
              </label>
              <input
                type="number"
                min={1}
                max={5000}
                value={pointsAmount}
                onChange={(e) => setPointsAmount(Number(e.target.value))}
                className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-bold text-slate-900 dark:text-white outline-none focus:border-purple-500"
              />
            </div>

            {/* Reason */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
                Reason for Credit
              </label>
              <select
                value={pointsReason}
                onChange={(e) => setPointsReason(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-200 outline-none focus:border-purple-500 cursor-pointer"
              >
                <option value="Loyalty Milestone Reward">Loyalty Milestone Reward</option>
                <option value="VIP Anniversary Gift">VIP Anniversary Gift</option>
                <option value="Order Delay / Service Gesture">Order Delay / Service Gesture</option>
                <option value="Promotional Campaign Bonus">Promotional Campaign Bonus</option>
                <option value="Manual Balance Correction">Manual Balance Correction</option>
              </select>
            </div>

            <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setIsAddPointsOpen(false)}
                className="px-4 py-2 rounded-xl text-xs font-bold text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800 cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleConfirmAddPoints}
                className="px-4 py-2 rounded-xl text-xs font-bold bg-purple-600 hover:bg-purple-700 text-white shadow-xs cursor-pointer"
              >
                Confirm +{pointsAmount} Points
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ══════════════════════════════════════════════════════════
          MODAL 3: SEND PROMOTIONAL COUPON MODAL
      ══════════════════════════════════════════════════════════ */}
      {isCouponModalOpen && couponCustomer && (
        <div
          onClick={(e) => {
            if (e.target === e.currentTarget) setIsCouponModalOpen(false);
          }}
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 animate-fadeIn overscroll-contain overflow-y-auto"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200 dark:border-slate-800 shadow-2xl space-y-4 animate-modalPop my-auto"
          >
            <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center">
                  <Ticket className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-sm font-black text-slate-900 dark:text-white">
                    Send Loyalty Coupon
                  </h3>
                  <p className="text-[11px] text-slate-500">
                    Dispatch promotional voucher to {couponCustomer.name}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setIsCouponModalOpen(false)}
                className="text-slate-400 hover:text-slate-700 p-1"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Coupon Template Selector */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
                Select Voucher Template
              </label>
              <div className="space-y-1.5">
                {Object.entries(COUPON_PRESETS).map(([code, t]) => (
                  <button
                    key={code}
                    type="button"
                    onClick={() => setSelectedCouponCode(code)}
                    className={`w-full p-3 rounded-xl border text-left transition-all cursor-pointer flex items-center justify-between ${
                      selectedCouponCode === code
                        ? "bg-amber-50 dark:bg-amber-950/40 border-amber-400 dark:border-amber-700 text-amber-900 dark:text-amber-200 ring-2 ring-amber-400/30"
                        : "bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 hover:border-amber-300"
                    }`}
                  >
                    <div>
                      <span className="font-mono font-bold text-xs bg-amber-100 dark:bg-amber-900/60 px-2 py-0.5 rounded-md border border-amber-300 dark:border-amber-700">
                        {code}
                      </span>
                      <span className="text-xs font-semibold ml-2 text-slate-800 dark:text-slate-200">
                        {t.title}
                      </span>
                    </div>
                    <span className="text-xs font-black text-amber-600 dark:text-amber-400">
                      {t.discount}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Expiration Days */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
                Validity Duration
              </label>
              <div className="grid grid-cols-3 gap-2">
                {[7, 14, 30].map((days) => (
                  <button
                    key={days}
                    type="button"
                    onClick={() => setCouponExpiryDays(days)}
                    className={`py-2 rounded-xl text-xs font-bold border transition-colors cursor-pointer ${
                      couponExpiryDays === days
                        ? "bg-amber-500 text-white border-amber-500 shadow-xs"
                        : "bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700"
                    }`}
                  >
                    {days} Days
                  </button>
                ))}
              </div>
            </div>

            <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setIsCouponModalOpen(false)}
                className="px-4 py-2 rounded-xl text-xs font-bold text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800 cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleConfirmSendCoupon}
                className="px-4 py-2 rounded-xl text-xs font-bold bg-amber-500 hover:bg-amber-600 text-white shadow-xs cursor-pointer"
              >
                Send Coupon to {couponCustomer.name}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ══════════════════════════════════════════════════════════
          MODAL 4: BAN CUSTOMER CONFIRMATION MODAL
      ══════════════════════════════════════════════════════════ */}
      {isBanModalOpen && banCustomer && (
        <div
          onClick={(e) => {
            if (e.target === e.currentTarget) setIsBanModalOpen(false);
          }}
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 animate-fadeIn overscroll-contain overflow-y-auto"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200 dark:border-slate-800 shadow-2xl space-y-4 animate-modalPop my-auto"
          >
            <div className="flex items-center gap-3 pb-3 border-b border-slate-100 dark:border-slate-800">
              <div className="w-10 h-10 rounded-2xl bg-rose-100 text-rose-700 flex items-center justify-center shrink-0">
                <Ban className="w-5 h-5 text-rose-600" />
              </div>
              <div>
                <h3 className="text-sm font-black text-rose-700 dark:text-rose-400">
                  Confirm Ban &amp; Suspension
                </h3>
                <p className="text-[11px] text-slate-500">
                  Restrict ordering privileges for {banCustomer.name}
                </p>
              </div>
            </div>

            <p className="text-xs text-slate-600 dark:text-slate-300">
              Are you sure you want to suspend <strong>{banCustomer.name}</strong> ({banCustomer.email})? This will immediately disable in-store ordering, loyalty point redemptions, and POS checkout for this customer.
            </p>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
                Reason for Suspension
              </label>
              <select
                value={banReason}
                onChange={(e) => setBanReason(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-200 outline-none focus:border-rose-500 cursor-pointer"
              >
                <option value="Chargeback / Payment Dispute Fraud">Chargeback / Payment Dispute Fraud</option>
                <option value="Abusive Behavior towards Staff / Riders">Abusive Behavior towards Staff / Riders</option>
                <option value="Repeated Last-Minute Order Cancellations">Repeated Last-Minute Order Cancellations</option>
                <option value="Suspicious / Spam Order Activity">Suspicious / Spam Order Activity</option>
                <option value="Administrative Policy Violation">Administrative Policy Violation</option>
              </select>
            </div>

            <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setIsBanModalOpen(false)}
                className="px-4 py-2 rounded-xl text-xs font-bold text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800 cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleConfirmBan}
                className="px-4 py-2 rounded-xl text-xs font-bold bg-rose-600 hover:bg-rose-700 text-white shadow-xs cursor-pointer"
              >
                Confirm Ban
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
