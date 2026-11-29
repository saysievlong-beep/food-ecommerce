"use client";

import React, { useState, useEffect } from "react";
import {
  ShieldCheck,
  CheckCircle2,
  XCircle,
  Lock,
  UserCheck,
  ChefHat,
  Users,
  UserPlus,
  Crown,
  Search,
  Filter,
  Trash2,
  Edit3,
  Phone,
  Mail,
  Building,
  Key,
  Truck,
  Package,
  ShoppingBag,
  Store,
  ExternalLink,
  Info,
  AlertTriangle,
  Award,
  Sparkles,
  ArrowRight,
  X,
  Check,
} from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";

export type AdminRole =
  | "Owner / Super Admin"
  | "Operations & Menu Manager"
  | "Kitchen Staff / Chef"
  | "Delivery Dispatcher & Rider"
  | "Inventory & Warehouse Controller"
  | "Customer / Storefront Client"
  | "Super Admin / Owner"
  | "Store / Branch Manager"
  | "Inventory & Procurement Controller"
  | "Super Admin"
  | "Store Manager"
  | "Kitchen / Chef Staff"
  | "Dispatch & Riders"
  | "Inventory Controller"
  | "Storefront Client"
  | "Restaurant Manager"
  | "Kitchen Dispatcher"
  | "Member"
  | "VIP Customer";

export interface AdminUser {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: AdminRole;
  department: string;
  joinedDate: string;
  status: "Active" | "Suspended";
  avatarUrl: string;
  // Customer-specific fields for storefront tier
  loyaltyTier?: "Regular" | "Silver" | "Gold" | "VIP";
  rewardPoints?: number;
  totalOrders?: number;
  totalSpent?: number;
}

const INITIAL_USERS: AdminUser[] = [
  {
    id: "usr-1",
    name: "Sarah Connor",
    email: "admin@tastybyte.com",
    phone: "+855 12 888 999",
    role: "Owner / Super Admin",
    department: "Executive HQ & Financials (Owner / Founder)",
    joinedDate: "Jan 2024",
    status: "Active",
    avatarUrl:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=120&q=80",
  },
  {
    id: "usr-2",
    name: "Khun Phan",
    email: "khunphan792@gmail.com",
    phone: "+855 12 999 888",
    role: "Owner / Super Admin",
    department: "System Architecture & Security (CTO / Tech Lead)",
    joinedDate: "Feb 2024",
    status: "Active",
    avatarUrl:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=120&q=80",
  },
  {
    id: "usr-3",
    name: "Marco Pierre",
    email: "marco.pierre@tastybyte.com",
    phone: "+855 92 443 211",
    role: "Operations & Menu Manager",
    department: "Floor Operations, Daily Menus & Promos",
    joinedDate: "Mar 2024",
    status: "Active",
    avatarUrl:
      "https://images.unsplash.com/photo-1577219491135-ce391730fb2c?auto=format&fit=crop&w=120&q=80",
  },
  {
    id: "usr-4",
    name: "Chef Kenji Sato",
    email: "kenji.s@tastybyte.com",
    phone: "+855 88 554 321",
    role: "Kitchen Staff / Chef",
    department: "Station / KDS Kitchen Line",
    joinedDate: "Apr 2024",
    status: "Active",
    avatarUrl:
      "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=120&q=80",
  },
  {
    id: "usr-5",
    name: "Alex Ryder",
    email: "alex.ryder@tastybyte.com",
    phone: "+855 77 112 334",
    role: "Delivery Dispatcher & Rider",
    department: "POS Board & Fleet Coordination",
    joinedDate: "May 2024",
    status: "Active",
    avatarUrl:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=120&q=80",
  },
  {
    id: "usr-6",
    name: "David Vance",
    email: "david.v@tastybyte.com",
    phone: "+855 10 778 899",
    role: "Inventory & Warehouse Controller",
    department: "Central Commissary & Supplier POs",
    joinedDate: "Jun 2024",
    status: "Active",
    avatarUrl:
      "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=120&q=80",
  },
  {
    id: "usr-7",
    name: "Elena Rostova",
    email: "elena.r@example.com",
    phone: "+855 12 345 678",
    role: "Customer / Storefront Client",
    department: "Storefront Shopper (Zero Admin Access)",
    joinedDate: "Jan 2025",
    status: "Active",
    avatarUrl:
      "https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&w=120&q=80",
    loyaltyTier: "Gold",
    rewardPoints: 340,
    totalOrders: 14,
    totalSpent: 420.5,
  },
  {
    id: "usr-8",
    name: "Jessica Lee",
    email: "jessica.l@example.com",
    phone: "+855 93 221 445",
    role: "Customer / Storefront Client",
    department: "Storefront Shopper (Zero Admin Access)",
    joinedDate: "Feb 2025",
    status: "Active",
    avatarUrl:
      "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=120&q=80",
    loyaltyTier: "VIP",
    rewardPoints: 520,
    totalOrders: 26,
    totalSpent: 785.0,
  },
];

interface RolesTabProps {
  currentRole: string;
  onSwitchRole: (role: string) => void;
  adminEmail: string;
}

export default function RolesTab({
  currentRole,
  onSwitchRole,
  adminEmail,
}: RolesTabProps) {
  // Multilingual hook
  const { selectedCountry, t } = useLanguage();

  // 3 distinct subviews: Staff Directory, Customer Accounts, Permissions Matrix
  const [activeSubView, setActiveSubView] = useState<"staff" | "customers" | "permissions">("staff");

  const [users, setUsers] = useState<AdminUser[]>(() => {
    if (typeof window !== "undefined") {
      try {
        const stored = localStorage.getItem("tastybyte_admin_users_v2");
        if (stored) return JSON.parse(stored);
      } catch {
        // ignore
      }
    }
    return INITIAL_USERS;
  });

  const [searchQuery, setSearchQuery] = useState("");
  const [roleFilter, setRoleFilter] = useState<string>("All");
  const [statusFilter, setStatusFilter] = useState<string>("All");

  // Add account modal state
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [newName, setNewName] = useState("");
  const [newEmail, setNewEmail] = useState("");
  const [newPhone, setNewPhone] = useState("");
  const [newRole, setNewRole] = useState<AdminUser["role"]>("Operations & Menu Manager");
  const [newDepartment, setNewDepartment] = useState("Floor Operations & Menu Strategy");
  const [newStatus, setNewStatus] = useState<AdminUser["status"]>("Active");

  // Edit account modal state
  const [editingUser, setEditingUser] = useState<AdminUser | null>(null);

  useEffect(() => {
    if (!isAddModalOpen && !editingUser) return;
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
  }, [isAddModalOpen, editingUser]);

  // Success toast
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Save to local storage
  useEffect(() => {
    try {
      localStorage.setItem("tastybyte_admin_users_v2", JSON.stringify(users));
    } catch {
      // ignore
    }
  }, [users]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  // Helper to get role display name in English
  const getRoleDisplayName = (role: string) => {
    if (role.includes("Owner") || role.includes("Super Admin")) return "👑 Owner / Super Admin (CTO)";
    if (role.includes("Operations") || role.includes("Store") || role.includes("Branch")) return "🏪 Operations & Menu Manager";
    if (role.includes("Kitchen") || role.includes("Chef")) return "👨‍🍳 Kitchen Staff / Chef";
    if (role.includes("Delivery") || role.includes("Dispatch") || role.includes("Rider")) return "🛵 Delivery Dispatcher & Rider";
    if (role.includes("Inventory") || role.includes("Warehouse") || role.includes("Procurement")) return "📦 Inventory & Warehouse Controller";
    if (role.includes("Customer") || role.includes("Storefront") || role.includes("Member") || role.includes("VIP")) return "🛍️ Customer / Storefront (No Admin)";
    return role;
  };

  const getDepartmentDisplayName = (dept: string) => {
    return dept;
  };

  // Segregate internal staff vs external customers
  const isCustomerRole = (role: string) =>
    role === "Customer / Storefront Client" ||
    role === "Storefront Client" ||
    role === "Member" ||
    role === "VIP Customer";

  const staffMembers = users.filter((u) => !isCustomerRole(u.role));
  const customerMembers = users.filter((u) => isCustomerRole(u.role));

  // Role Counts
  const ownerCount = users.filter(
    (u) =>
      u.role === "Owner / Super Admin" ||
      u.role === "Super Admin / Owner" ||
      u.role === "Super Admin"
  ).length;

  const managerCount = users.filter(
    (u) =>
      u.role === "Operations & Menu Manager" ||
      u.role === "Store / Branch Manager" ||
      u.role === "Store Manager" ||
      u.role === "Restaurant Manager"
  ).length;

  const kitchenCount = users.filter(
    (u) => u.role === "Kitchen Staff / Chef" || u.role === "Kitchen / Chef Staff"
  ).length;

  const dispatchCount = users.filter(
    (u) =>
      u.role === "Delivery Dispatcher & Rider" ||
      u.role === "Dispatch & Riders" ||
      u.role === "Kitchen Dispatcher"
  ).length;

  const inventoryCount = users.filter(
    (u) =>
      u.role === "Inventory & Warehouse Controller" ||
      u.role === "Inventory & Procurement Controller" ||
      u.role === "Inventory Controller"
  ).length;

  const customerCount = customerMembers.length;
  const operationsStaffCount = managerCount + kitchenCount + dispatchCount + inventoryCount;

  // Add User Handler
  const handleAddUser = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim() || !newEmail.trim()) return;

    const isCustomer = isCustomerRole(newRole);

    const newUser: AdminUser = {
      id: `usr-${Date.now()}`,
      name: newName.trim(),
      email: newEmail.trim(),
      phone: newPhone.trim() || "+855 12 000 000",
      role: newRole,
      department:
        newDepartment.trim() ||
        (isCustomer
          ? "Storefront Shopper (Zero Admin)"
          : "Operations HQ"),
      joinedDate: new Date().toLocaleDateString("en-US", { month: "short", year: "numeric" }),
      status: newStatus,
      avatarUrl:
        "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=120&q=80",
      ...(isCustomer ? { loyaltyTier: "Regular", rewardPoints: 0, totalOrders: 0, totalSpent: 0 } : {}),
    };

    setUsers((prev) => [newUser, ...prev]);
    setIsAddModalOpen(false);
    setNewName("");
    setNewEmail("");
    setNewPhone("");
    showToast(`Added ${newUser.name} as ${newUser.role}`);
  };

  // Quick role change
  const handleQuickRoleChange = (userId: string, newRoleValue: AdminUser["role"]) => {
    setUsers((prev) =>
      prev.map((u) => (u.id === userId ? { ...u, role: newRoleValue } : u))
    );
    showToast(`Role updated to ${newRoleValue}`);
  };

  // Toggle user status
  const handleToggleStatus = (userId: string) => {
    setUsers((prev) =>
      prev.map((u) => {
        if (u.id === userId) {
          const next = u.status === "Active" ? "Suspended" : "Active";
          showToast(`Account status changed to ${next}`);
          return { ...u, status: next };
        }
        return u;
      })
    );
  };

  // Delete user
  const handleDeleteUser = (userId: string, userName: string) => {
    const confirmMsg = `Are you sure you want to remove account for ${userName}?`;
    if (confirm(confirmMsg)) {
      setUsers((prev) => prev.filter((u) => u.id !== userId));
      showToast(`Removed account ${userName}`);
    }
  };

  // Save edited user
  const handleSaveEditUser = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingUser) return;
    setUsers((prev) =>
      prev.map((u) => (u.id === editingUser.id ? editingUser : u))
    );
    setEditingUser(null);
    showToast(`Updated details for ${editingUser.name}`);
  };

  // Filtered staff list
  const filteredStaff = staffMembers.filter((u) => {
    const matchesSearch =
      u.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      u.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      u.phone.toLowerCase().includes(searchQuery.toLowerCase()) ||
      u.role.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesRole =
      roleFilter === "All" ||
      (roleFilter === "Owner / Super Admin" &&
        (u.role === "Owner / Super Admin" ||
          u.role === "Super Admin / Owner" ||
          u.role === "Super Admin")) ||
      (roleFilter === "Operations & Menu Manager" &&
        (u.role === "Operations & Menu Manager" ||
          u.role === "Store / Branch Manager" ||
          u.role === "Store Manager" ||
          u.role === "Restaurant Manager")) ||
      (roleFilter === "Kitchen Staff / Chef" &&
        (u.role === "Kitchen Staff / Chef" || u.role === "Kitchen / Chef Staff")) ||
      (roleFilter === "Delivery Dispatcher & Rider" &&
        (u.role === "Delivery Dispatcher & Rider" ||
          u.role === "Dispatch & Riders" ||
          u.role === "Kitchen Dispatcher")) ||
      (roleFilter === "Inventory & Warehouse Controller" &&
        (u.role === "Inventory & Warehouse Controller" ||
          u.role === "Inventory & Procurement Controller" ||
          u.role === "Inventory Controller")) ||
      (roleFilter === "Operations Staff" &&
        !u.role.includes("Super Admin") &&
        !u.role.includes("Owner")) ||
      u.role === roleFilter;

    const matchesStatus = statusFilter === "All" || u.status === statusFilter;
    return matchesSearch && matchesRole && matchesStatus;
  });

  // Filtered customer list
  const filteredCustomers = customerMembers.filter((u) => {
    const matchesSearch =
      u.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      u.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      u.phone.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === "All" || u.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  // 6 Tailored Roles with multilingual descriptions
  const rolesDefinitions = [
    {
      name: "Owner / Super Admin",
      title: "Owner / Super Admin",
      subtitle: "Root Access, Financial Reconciliation & Tech Architecture",
      badge: "Root Control",
      badgeColor: "bg-purple-100 text-purple-800 border-purple-200",
      description: "Designed specifically for the Restaurant Owner / Founder or CTO / Tech Lead. Possesses total control over financial audits, payment reconciliation, multi-store architecture, database security, and staff role assignments.",
      icon: Crown,
      iconColor: "text-purple-600 bg-purple-50",
      tier: "Internal Staff",
      recommendedHolder: "Restaurant Owner or Chief Technology Officer (CTO)",
    },
    {
      name: "Operations & Menu Manager",
      title: "Operations & Menu Manager",
      subtitle: "Daily Menus, Pricing, Promos & In-Store Stock",
      badge: "Daily Operations",
      badgeColor: "bg-blue-100 text-blue-800 border-blue-200",
      description: "Focuses on day-to-day restaurant operations: manages dishes, updates dynamic pricing, creates discount vouchers/promotions, approves refunds, and supervises daily in-store ingredient stock (absorbing SME inventory duties).",
      icon: Store,
      iconColor: "text-blue-600 bg-blue-50",
      tier: "Internal Staff",
      recommendedHolder: "Operations Manager & Menu Strategist",
    },
    {
      name: "Kitchen Staff / Chef",
      title: "Kitchen Staff / Chef",
      subtitle: "Station / KDS Live Queue & Prep Times",
      badge: "KDS & Kitchen",
      badgeColor: "bg-amber-100 text-amber-800 border-amber-200",
      description: "Restricted mainly to the Station / Kitchen Display System (KDS) view to accept incoming live orders, update cooking statuses (e.g., Preparing, Ready for Dispatch), and manage kitchen-specific item stockouts (86).",
      icon: ChefHat,
      iconColor: "text-amber-600 bg-amber-50",
      tier: "Internal Staff",
      recommendedHolder: "Head Chef & Kitchen Line Cooks",
    },
    {
      name: "Delivery Dispatcher & Rider",
      title: "Delivery Dispatcher & Rider",
      subtitle: "POS Board, Fleet Dispatch & 3rd-Party Handoffs",
      badge: "POS & Dispatch",
      badgeColor: "bg-emerald-100 text-emerald-800 border-emerald-200",
      description: "Manages the Point of Sale (POS) and live dispatch board: assigns in-house riders, tracks live deliveries, and coordinates order handoffs with 3rd-party logistics drivers (GrabFood, Foodpanda, WOWNOW).",
      icon: Truck,
      iconColor: "text-emerald-600 bg-emerald-50",
      tier: "Internal Staff",
      recommendedHolder: "Front-of-House Dispatcher & Delivery Fleet Lead",
    },
    {
      name: "Inventory & Warehouse Controller",
      title: "Inventory & Warehouse Controller",
      subtitle: "Central Commissary, Raw Stock & Supplier POs",
      badge: "Central Stock & POs",
      badgeColor: "bg-rose-100 text-rose-800 border-rose-200",
      description: "Designed for central commissary hubs, central warehouses, or multi-branch storage. Tracks bulk raw ingredients, supplier purchase orders (POs), and spoilage waste logs. (Note: For single outlets, this is merged into Operations Manager).",
      icon: Package,
      iconColor: "text-rose-600 bg-rose-50",
      tier: "Internal Staff",
      recommendedHolder: "Central Commissary & Warehouse Stock Controller",
    },
    {
      name: "Customer / Storefront Client",
      title: "Customer / Storefront Client",
      subtitle: "Consumer Ordering & Loyalty Points",
      badge: "External Client (No Admin)",
      badgeColor: "bg-slate-100 text-slate-800 border-slate-200",
      description: "Public end consumer browsing the menu, placing orders, earning loyalty points, and managing their own profile. Strictly isolated from the admin dashboard with zero administrative or POS privileges.",
      icon: ShoppingBag,
      iconColor: "text-violet-600 bg-violet-50",
      tier: "External Shopper",
      recommendedHolder: "Public Shoppers & Registered Diners",
    },
  ];

  // Granular Permissions Matrix with multilingual descriptions
  const permissions = [
    {
      feature: "Financial analytics, audit logs & reconciliation",
      owner: true,
      manager: false,
      chef: false,
      dispatcher: false,
      inventory: false,
      customer: false,
    },
    {
      feature: "Global system credentials & staff role management",
      owner: true,
      manager: false,
      chef: false,
      dispatcher: false,
      inventory: false,
      customer: false,
    },
    {
      feature: "Daily food catalog, dish uploads & pricing updates",
      owner: true,
      manager: true,
      chef: false,
      dispatcher: false,
      inventory: false,
      customer: false,
    },
    {
      feature: "Promotional campaigns, discounts & voucher codes",
      owner: true,
      manager: true,
      chef: false,
      dispatcher: false,
      inventory: false,
      customer: false,
    },
    {
      feature: "Customer order escalations & refund approvals",
      owner: true,
      manager: true,
      chef: false,
      dispatcher: false,
      inventory: false,
      customer: false,
    },
    {
      feature: "Station / Kitchen Display System (KDS) live queue",
      owner: true,
      manager: true,
      chef: true,
      dispatcher: false,
      inventory: false,
      customer: false,
    },
    {
      feature: "Update cooking stages (Preparing, Ready for Dispatch)",
      owner: true,
      manager: true,
      chef: true,
      dispatcher: false,
      inventory: false,
      customer: false,
    },
    {
      feature: "Mark kitchen items 86 (Out of Stock / Sold Out)",
      owner: true,
      manager: true,
      chef: true,
      dispatcher: false,
      inventory: false,
      customer: false,
    },
    {
      feature: "Manage POS counter & live dispatch board",
      owner: true,
      manager: true,
      chef: false,
      dispatcher: true,
      inventory: false,
      customer: false,
    },
    {
      feature: "In-house rider assignment & 3rd-party handoff (Grab/Foodpanda)",
      owner: true,
      manager: true,
      chef: false,
      dispatcher: true,
      inventory: false,
      customer: false,
    },
    {
      feature: "Daily in-store ingredient stock check & spoilage logs",
      owner: true,
      manager: true,
      chef: false,
      dispatcher: false,
      inventory: true,
      customer: false,
    },
    {
      feature: "Central warehouse commissary & supplier purchase orders (PO)",
      owner: true,
      manager: false,
      chef: false,
      dispatcher: false,
      inventory: true,
      customer: false,
    },
    {
      feature: "Browse storefront menu, cart, checkout & loyalty rewards",
      owner: true,
      manager: true,
      chef: false,
      dispatcher: false,
      inventory: false,
      customer: true,
    },
  ];

  const roleFilterTabs = [
    {
      id: "All",
      label: "All Staff",
      count: staffMembers.length,
      icon: Users,
    },
    {
      id: "Owner / Super Admin",
      label: "Owner / CTO",
      count: ownerCount,
      icon: Crown,
    },
    {
      id: "Operations & Menu Manager",
      label: "Operations & Menu",
      count: managerCount,
      icon: Store,
    },
    {
      id: "Kitchen Staff / Chef",
      label: "Kitchen Chef",
      count: kitchenCount,
      icon: ChefHat,
    },
    {
      id: "Delivery Dispatcher & Rider",
      label: "Dispatcher & Riders",
      count: dispatchCount,
      icon: Truck,
    },
    {
      id: "Inventory & Warehouse Controller",
      label: "Warehouse & Stock",
      count: inventoryCount,
      icon: Package,
    },
  ];

  return (
    <div className="space-y-5 animate-fadeIn">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed top-20 right-4 sm:right-8 z-50 bg-slate-900 text-white text-xs px-4 py-2.5 rounded-2xl shadow-2xl border border-slate-700 flex items-center gap-2 animate-modalPop">
          <CheckCircle2 className="w-4 h-4 text-emerald-400" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Top Session Header Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-slate-850 to-slate-900 rounded-3xl p-4 sm:p-6 text-white border border-slate-800 shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="flex items-center gap-3.5 min-w-0">
          <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-2xl bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 flex items-center justify-center shrink-0 shadow-inner">
            <ShieldCheck className="w-5 h-5 sm:w-6 sm:h-6" />
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-[11px] uppercase font-bold text-slate-400 tracking-wider">
                "Staff & Role Management"
              </span>
              <span className="text-[10px] bg-emerald-500/20 text-emerald-300 font-bold px-2 py-0.5 rounded-full border border-emerald-500/30">
                "Verified Backoffice"
              </span>
            </div>
            <h2 className="text-base sm:text-lg font-black text-white mt-0.5 truncate">
              "Active Terminal Session: "
              <strong className="text-emerald-400">{getRoleDisplayName(currentRole)}</strong>
            </h2>
            <p className="text-xs text-slate-400 mt-0.5 flex items-center gap-1.5 truncate">
              <Mail className="w-3 h-3 text-slate-400 shrink-0" />
              <span className="truncate">{adminEmail}</span>
            </p>
          </div>
        </div>

        {/* 3 Subview Switcher Pills: Staff Directory | Customer Accounts | Permissions Matrix */}
        <div className="flex items-center gap-1 bg-slate-800/90 p-1.5 rounded-2xl border border-slate-700/80 w-full md:w-auto overflow-x-auto no-scrollbar">
          <button
            onClick={() => {
              setActiveSubView("staff");
              setRoleFilter("All");
            }}
            className={`flex-1 md:flex-none flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
              activeSubView === "staff"
                ? "bg-emerald-600 text-white shadow-md shadow-emerald-950/50"
                : "text-slate-400 hover:text-white"
            }`}
          >
            <Users className="w-3.5 h-3.5 shrink-0" />
            <span>{`Internal Staff (${staffMembers.length})`}</span>
          </button>
          <button
            onClick={() => {
              setActiveSubView("customers");
              setRoleFilter("All");
            }}
            className={`flex-1 md:flex-none flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
              activeSubView === "customers"
                ? "bg-blue-600 text-white shadow-md shadow-blue-950/50"
                : "text-slate-400 hover:text-white"
            }`}
          >
            <ShoppingBag className="w-3.5 h-3.5 shrink-0" />
            <span>{`Storefront Customers (${customerMembers.length})`}</span>
          </button>
          <button
            onClick={() => setActiveSubView("permissions")}
            className={`flex-1 md:flex-none flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
              activeSubView === "permissions"
                ? "bg-purple-600 text-white shadow-md shadow-purple-950/50"
                : "text-slate-400 hover:text-white"
            }`}
          >
            <Lock className="w-3.5 h-3.5 shrink-0" />
            <span>"Permissions Matrix"</span>
          </button>
        </div>
      </div>

      {/* 4 Interactive Quick Stat Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        {/* Card 1: Internal Staff */}
        <button
          type="button"
          onClick={() => {
            setActiveSubView("staff");
            setRoleFilter("All");
          }}
          className={`p-4 rounded-2xl border text-left transition-all cursor-pointer relative ${
            activeSubView === "staff" && roleFilter === "All"
              ? "bg-white border-emerald-500 ring-2 ring-emerald-500/20 shadow-md"
              : "bg-white border-slate-100 hover:border-slate-300 shadow-2xs hover:shadow-xs"
          }`}
        >
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
              "Internal Staff"
            </span>
            <div className="w-7 h-7 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center">
              <Users className="w-4 h-4" />
            </div>
          </div>
          <div className="text-xl sm:text-2xl font-black text-slate-900 mt-2">
            {staffMembers.length}
          </div>
          <div className="text-[11px] text-slate-500 font-semibold mt-1 flex items-center justify-between">
            <span>"Backoffice Operators"</span>
            {activeSubView === "staff" && roleFilter === "All" && (
              <span className="text-[10px] text-emerald-600 font-bold bg-emerald-50 px-1.5 py-0.5 rounded">
                "Active Tab"
              </span>
            )}
          </div>
        </button>

        {/* Card 2: Owners & Tech Leads */}
        <button
          type="button"
          onClick={() => {
            setActiveSubView("staff");
            setRoleFilter("Owner / Super Admin");
          }}
          className={`p-4 rounded-2xl border text-left transition-all cursor-pointer relative ${
            activeSubView === "staff" && roleFilter === "Owner / Super Admin"
              ? "bg-white border-purple-500 ring-2 ring-purple-500/20 shadow-md"
              : "bg-white border-slate-100 hover:border-purple-300 shadow-2xs hover:shadow-xs"
          }`}
        >
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
              "Owners / CTO"
            </span>
            <div className="w-7 h-7 rounded-lg bg-purple-50 text-purple-600 flex items-center justify-center">
              <Crown className="w-4 h-4" />
            </div>
          </div>
          <div className="text-xl sm:text-2xl font-black text-purple-900 mt-2">
            {ownerCount}
          </div>
          <div className="text-[11px] text-purple-600 font-bold mt-1 flex items-center justify-between">
            <span>"Root access & financials"</span>
            {roleFilter === "Owner / Super Admin" && (
              <span className="text-[10px] text-purple-700 bg-purple-100 px-1.5 py-0.5 rounded">
                "Filtered"
              </span>
            )}
          </div>
        </button>

        {/* Card 3: Floor, Kitchen & Fleet Ops */}
        <button
          type="button"
          onClick={() => {
            setActiveSubView("staff");
            setRoleFilter("Operations Staff");
          }}
          className={`p-4 rounded-2xl border text-left transition-all cursor-pointer relative ${
            activeSubView === "staff" && roleFilter === "Operations Staff"
              ? "bg-white border-amber-500 ring-2 ring-amber-500/20 shadow-md"
              : "bg-white border-slate-100 hover:border-amber-300 shadow-2xs hover:shadow-xs"
          }`}
        >
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
              "Ops, Chef & Fleet"
            </span>
            <div className="w-7 h-7 rounded-lg bg-amber-50 text-amber-600 flex items-center justify-center">
              <ChefHat className="w-4 h-4" />
            </div>
          </div>
          <div className="text-xl sm:text-2xl font-black text-amber-900 mt-2">
            {operationsStaffCount}
          </div>
          <div className="text-[11px] text-amber-600 font-bold mt-1 flex items-center justify-between">
            <span>"Menu, kitchen & dispatch"</span>
            {roleFilter === "Operations Staff" && (
              <span className="text-[10px] text-amber-700 bg-amber-100 px-1.5 py-0.5 rounded">
                "Filtered"
              </span>
            )}
          </div>
        </button>

        {/* Card 4: Storefront Shoppers (Isolated) */}
        <button
          type="button"
          onClick={() => {
            setActiveSubView("customers");
            setRoleFilter("All");
          }}
          className={`p-4 rounded-2xl border text-left transition-all cursor-pointer relative ${
            activeSubView === "customers"
              ? "bg-white border-blue-500 ring-2 ring-blue-500/20 shadow-md"
              : "bg-white border-slate-100 hover:border-blue-300 shadow-2xs hover:shadow-xs"
          }`}
        >
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
              "Storefront Clients"
            </span>
            <div className="w-7 h-7 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center">
              <ShoppingBag className="w-4 h-4" />
            </div>
          </div>
          <div className="text-xl sm:text-2xl font-black text-blue-900 mt-2">
            {customerCount}
          </div>
          <div className="text-[11px] text-blue-600 font-bold mt-1 flex items-center justify-between">
            <span>"Non-Admin Shoppers"</span>
            <span className="text-[9px] bg-blue-100 text-blue-700 px-1.5 py-0.5 rounded-full font-bold">
              "Zero Backoffice"
            </span>
          </div>
        </button>
      </div>

      {/* ══════════════════════════════════════════════════════════════════════
          SUBVIEW 1: INTERNAL RESTAURANT STAFF DIRECTORY
          ══════════════════════════════════════════════════════════════════════ */}
      {activeSubView === "staff" && (
        <div className="bg-white rounded-2xl border border-slate-200/90 shadow-2xs overflow-hidden">
          {/* Controls bar */}
          <div className="p-4 sm:p-5 border-b border-slate-100 space-y-3.5">
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
              <div className="relative flex-1 max-w-md">
                <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search staff by name, email, department..."
                  className="w-full pl-9 pr-8 py-2 bg-slate-50 text-xs text-slate-800 placeholder:text-slate-400 rounded-xl border border-slate-200 focus:border-emerald-500 focus:bg-white focus:ring-1 focus:ring-emerald-500 outline-none transition-all"
                />
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery("")}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 p-0.5 text-slate-400 hover:text-slate-600 rounded-md cursor-pointer"
                    title="Clear search"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>

              <button
                onClick={() => {
                  setNewRole("Operations & Menu Manager");
                  setNewDepartment("Floor Operations & Menu Strategy");
                  setIsAddModalOpen(true);
                }}
                className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-md shadow-emerald-950/20 transition-all cursor-pointer shrink-0"
              >
                <UserPlus className="w-4 h-4" />
                <span>"+ Add Staff Member"</span>
              </button>
            </div>

            {/* Filter Navigation Pills */}
            <div className="pt-2 border-t border-slate-100">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2">
                <div className="flex items-center gap-1.5">
                  <Filter className="w-3.5 h-3.5 text-slate-400" />
                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                    "Filter by Operating Role:"
                  </span>
                </div>

                <div className="flex items-center justify-between sm:justify-end gap-3 text-[11px] text-slate-500">
                  <span className="font-semibold">
                    <>Showing <strong className="text-slate-900">{filteredStaff.length}</strong> of {staffMembers.length} staff</>
                  </span>
                  {roleFilter !== "All" && (
                    <button
                      onClick={() => setRoleFilter("All")}
                      className="text-emerald-600 hover:text-emerald-700 font-bold text-xs underline cursor-pointer"
                    >
                      "Reset filter"
                    </button>
                  )}
                </div>
              </div>

              {/* Role Navigation Pills */}
              <div className="flex items-center gap-1.5 overflow-x-auto pb-1.5 pt-0.5 no-scrollbar scroll-smooth">
                {roleFilterTabs.map((tab) => {
                  const Icon = tab.icon;
                  const isActive = roleFilter === tab.id;
                  return (
                    <button
                      key={tab.id}
                      onClick={() => setRoleFilter(tab.id)}
                      className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-all shrink-0 cursor-pointer ${
                        isActive
                          ? "bg-slate-900 text-white shadow-xs"
                          : "bg-slate-100 text-slate-600 hover:bg-slate-200/80 hover:text-slate-900"
                      }`}
                    >
                      <Icon className={`w-3.5 h-3.5 ${isActive ? "text-emerald-400" : "text-slate-500"}`} />
                      <span className="whitespace-nowrap">{tab.label}</span>
                      <span
                        className={`text-[10px] px-1.5 py-0.2 rounded-full font-extrabold ${
                          isActive
                            ? "bg-emerald-500 text-slate-950"
                            : "bg-slate-200 text-slate-700"
                        }`}
                      >
                        {tab.count}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Internal Staff Table */}
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 text-slate-400 font-bold uppercase tracking-wider text-[10px] border-b border-slate-100">
                <tr>
                  <th className="px-5 py-3.5">"Staff Name & Profile"</th>
                  <th className="px-4 py-3.5">"Operational Role"</th>
                  <th className="px-4 py-3.5">"Assigned Department / Responsibilities"</th>
                  <th className="px-4 py-3.5">"Contact Details"</th>
                  <th className="px-4 py-3.5 text-center">"Status"</th>
                  <th className="px-5 py-3.5 text-right">"Actions"</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredStaff.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="text-center py-10 text-slate-400 text-xs">
                      "No staff members found matching your search."
                    </td>
                  </tr>
                ) : (
                  filteredStaff.map((u) => {
                    const isOwner =
                      u.role === "Owner / Super Admin" ||
                      u.role === "Super Admin / Owner" ||
                      u.role === "Super Admin";
                    const isManager =
                      u.role === "Operations & Menu Manager" ||
                      u.role === "Store / Branch Manager" ||
                      u.role === "Store Manager";
                    const isChef =
                      u.role === "Kitchen Staff / Chef" ||
                      u.role === "Kitchen / Chef Staff";
                    const isDispatcher =
                      u.role === "Delivery Dispatcher & Rider" ||
                      u.role === "Dispatch & Riders";
                    const isInventory =
                      u.role === "Inventory & Warehouse Controller" ||
                      u.role === "Inventory & Procurement Controller";

                    const roleColorClass = isOwner
                      ? "bg-purple-50 text-purple-700 border-purple-200"
                      : isManager
                      ? "bg-blue-50 text-blue-700 border-blue-200"
                      : isChef
                      ? "bg-amber-50 text-amber-700 border-amber-200"
                      : isDispatcher
                      ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                      : isInventory
                      ? "bg-rose-50 text-rose-700 border-rose-200"
                      : "bg-slate-50 text-slate-700 border-slate-200";

                    return (
                      <tr key={u.id} className="hover:bg-slate-50/70 transition-colors">
                        <td className="px-5 py-3.5">
                          <div className="flex items-center gap-3">
                            <div className="relative w-9 h-9 rounded-full overflow-hidden bg-slate-100 border border-slate-200 shrink-0">
                              {/* eslint-disable-next-line @next/next/no-img-element */}
                              <img
                                src={u.avatarUrl}
                                alt={u.name}
                                className="w-full h-full object-cover"
                              />
                            </div>
                            <div className="min-w-0">
                              <div className="font-extrabold text-slate-900 truncate flex items-center gap-1.5">
                                <span>{u.name}</span>
                                {isOwner && (
                                  <Crown className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                                )}
                              </div>
                              <div className="text-[11px] text-slate-400 truncate">
                                {u.email}
                              </div>
                            </div>
                          </div>
                        </td>

                        <td className="px-4 py-3.5">
                          <div className="relative inline-block">
                            <select
                              value={u.role}
                              onChange={(e) =>
                                handleQuickRoleChange(u.id, e.target.value as AdminUser["role"])
                              }
                              className={`text-[11px] font-bold px-2.5 py-1 rounded-lg border outline-none cursor-pointer transition-all ${roleColorClass}`}
                            >
                              <option value="Owner / Super Admin">{getRoleDisplayName("Owner / Super Admin")}</option>
                              <option value="Operations & Menu Manager">{getRoleDisplayName("Operations & Menu Manager")}</option>
                              <option value="Kitchen Staff / Chef">{getRoleDisplayName("Kitchen Staff / Chef")}</option>
                              <option value="Delivery Dispatcher & Rider">{getRoleDisplayName("Delivery Dispatcher & Rider")}</option>
                              <option value="Inventory & Warehouse Controller">{getRoleDisplayName("Inventory & Warehouse Controller")}</option>
                            </select>
                          </div>
                        </td>

                        <td className="px-4 py-3.5 text-slate-600 font-medium">
                          <div className="flex items-center gap-1.5 truncate max-w-[220px]">
                            <Building className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                            <span className="truncate">{getDepartmentDisplayName(u.department)}</span>
                          </div>
                        </td>

                        <td className="px-4 py-3.5 text-slate-600">
                          <div className="flex items-center gap-1 text-[11px]">
                            <Phone className="w-3 h-3 text-slate-400" />
                            <span>{u.phone}</span>
                          </div>
                        </td>

                        <td className="px-4 py-3.5 text-center">
                          <button
                            onClick={() => handleToggleStatus(u.id)}
                            className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold border transition-colors cursor-pointer ${
                              u.status === "Active"
                                ? "bg-emerald-50 text-emerald-700 border-emerald-200 hover:bg-emerald-100"
                                : "bg-rose-50 text-rose-700 border-rose-200 hover:bg-rose-100"
                            }`}
                            title="Click to toggle Active / Suspended status"
                          >
                            ● {u.status}
                          </button>
                        </td>

                        <td className="px-5 py-3.5 text-right">
                          <div className="flex items-center justify-end gap-1">
                            <button
                              onClick={() => setEditingUser(u)}
                              className="p-1.5 text-slate-400 hover:text-emerald-700 hover:bg-emerald-50 rounded-lg transition-colors cursor-pointer"
                              title="Edit staff details"
                            >
                              <Edit3 className="w-3.5 h-3.5" />
                            </button>
                            <button
                              onClick={() => handleDeleteUser(u.id, u.name)}
                              className="p-1.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors cursor-pointer"
                              title="Delete staff"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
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
      )}

      {/* ══════════════════════════════════════════════════════════════════════
          SUBVIEW 2: EXTERNAL STOREFRONT CUSTOMER ACCOUNTS (SEGREGATED)
          ══════════════════════════════════════════════════════════════════════ */}
      {activeSubView === "customers" && (
        <div className="space-y-4">
          {/* Strict Security & Tier Isolation Alert */}
          <div className="bg-blue-50/80 border border-blue-200 rounded-2xl p-4 sm:p-5 text-blue-900 flex items-start gap-3.5 shadow-xs">
            <div className="w-9 h-9 rounded-xl bg-blue-100 text-blue-700 flex items-center justify-center shrink-0">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div className="text-xs space-y-1">
              <div className="font-extrabold text-sm text-blue-950 flex items-center gap-2">
                <span>"Account Tier Isolation (Strict Consumer Boundary)"</span>
                <span className="text-[10px] bg-blue-200/80 text-blue-800 font-bold px-2 py-0.5 rounded-full">
                  "Zero Admin Privileges"
                </span>
              </div>
              <p className="text-blue-800 leading-relaxed">
                "External customers (Storefront Clients) are NOT administrative staff! These consumer accounts are strictly segregated from internal backoffice controls. They have zero access to financial reports, menu pricing overrides, the Kitchen Display System (KDS), or delivery fleet dispatch boards. Their privileges are restricted exclusively to ordering on the public storefront, earning loyalty points, and managing their personal profile."
              </p>
            </div>
          </div>

          {/* Customers Directory Card */}
          <div className="bg-white rounded-2xl border border-slate-200/90 shadow-2xs overflow-hidden">
            <div className="p-4 sm:p-5 border-b border-slate-100 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
              <div className="relative flex-1 max-w-md">
                <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search registered customers by name, phone or email..."
                  className="w-full pl-9 pr-8 py-2 bg-slate-50 text-xs text-slate-800 placeholder:text-slate-400 rounded-xl border border-slate-200 focus:border-blue-500 focus:bg-white focus:ring-1 focus:ring-blue-500 outline-none transition-all"
                />
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => {
                    setNewRole("Customer / Storefront Client");
                    setNewDepartment("Storefront Shopper (Zero Admin Access)");
                    setIsAddModalOpen(true);
                  }}
                  className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-md shadow-blue-950/20 transition-all cursor-pointer shrink-0"
                >
                  <UserPlus className="w-4 h-4" />
                  <span>"+ Register Customer"</span>
                </button>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-50 text-slate-400 font-bold uppercase tracking-wider text-[10px] border-b border-slate-100">
                  <tr>
                    <th className="px-5 py-3.5">"Customer Profile"</th>
                    <th className="px-4 py-3.5">"Loyalty Tier"</th>
                    <th className="px-4 py-3.5">"Reward Points"</th>
                    <th className="px-4 py-3.5">"Lifetime Orders & Spend"</th>
                    <th className="px-4 py-3.5 text-center">"Status"</th>
                    <th className="px-5 py-3.5 text-right">"Actions"</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {filteredCustomers.length === 0 ? (
                    <tr>
                      <td colSpan={6} className="text-center py-10 text-slate-400 text-xs">
                        "No customer accounts found."
                      </td>
                    </tr>
                  ) : (
                    filteredCustomers.map((c) => (
                      <tr key={c.id} className="hover:bg-slate-50/70 transition-colors">
                        <td className="px-5 py-3.5">
                          <div className="flex items-center gap-3">
                            <div className="relative w-9 h-9 rounded-full overflow-hidden bg-slate-100 border border-slate-200 shrink-0">
                              {/* eslint-disable-next-line @next/next/no-img-element */}
                              <img
                                src={c.avatarUrl}
                                alt={c.name}
                                className="w-full h-full object-cover"
                              />
                            </div>
                            <div className="min-w-0">
                              <div className="font-extrabold text-slate-900 truncate">
                                {c.name}
                              </div>
                              <div className="text-[11px] text-slate-400 truncate">
                                {c.email} · {c.phone}
                              </div>
                            </div>
                          </div>
                        </td>

                        <td className="px-4 py-3.5">
                          <span
                            className={`px-2.5 py-1 rounded-lg text-[10px] font-extrabold border ${
                              c.loyaltyTier === "VIP"
                                ? "bg-amber-50 text-amber-800 border-amber-200"
                                : c.loyaltyTier === "Gold"
                                ? "bg-yellow-50 text-yellow-800 border-yellow-200"
                                : "bg-slate-100 text-slate-700 border-slate-200"
                            }`}
                          >
                            ⭐ {c.loyaltyTier || "Regular"} "Member"
                          </span>
                        </td>

                        <td className="px-4 py-3.5 font-bold text-slate-800">
                          <div className="flex items-center gap-1.5">
                            <Award className="w-3.5 h-3.5 text-amber-500" />
                            <span>{c.rewardPoints ?? 150} "pts"</span>
                          </div>
                        </td>

                        <td className="px-4 py-3.5 font-medium text-slate-700">
                          <div>
                            <strong className="text-slate-900">{c.totalOrders ?? 8}</strong> "orders placed"
                          </div>
                          <div className="text-[11px] text-emerald-600 font-bold">
                            ${(c.totalSpent ?? 125.0).toFixed(2)} "total spent"
                          </div>
                        </td>

                        <td className="px-4 py-3.5 text-center">
                          <button
                            onClick={() => handleToggleStatus(c.id)}
                            className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold border transition-colors cursor-pointer ${
                              c.status === "Active"
                                ? "bg-emerald-50 text-emerald-700 border-emerald-200 hover:bg-emerald-100"
                                : "bg-rose-50 text-rose-700 border-rose-200 hover:bg-rose-100"
                            }`}
                            title="Click to toggle status"
                          >
                            ● {c.status}
                          </button>
                        </td>

                        <td className="px-5 py-3.5 text-right">
                          <div className="flex items-center justify-end gap-1">
                            <button
                              onClick={() => setEditingUser(c)}
                              className="p-1.5 text-slate-400 hover:text-blue-700 hover:bg-blue-50 rounded-lg transition-colors cursor-pointer"
                              title="Edit customer account"
                            >
                              <Edit3 className="w-3.5 h-3.5" />
                            </button>
                            <button
                              onClick={() => handleDeleteUser(c.id, c.name)}
                              className="p-1.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors cursor-pointer"
                              title="Delete customer"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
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

      {/* ══════════════════════════════════════════════════════════════════════
          SUBVIEW 3: ROLES ARCHITECTURE & PERMISSIONS MATRIX
          ══════════════════════════════════════════════════════════════════════ */}
      {activeSubView === "permissions" && (
        <div className="space-y-5">
          {/* Operational Clarification Note for SME vs Multi-Store */}
          <div className="bg-amber-50/70 border border-amber-200/80 rounded-2xl p-4 sm:p-5 text-amber-900 flex items-start gap-3.5">
            <Info className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
            <div className="text-xs space-y-1">
              <strong className="font-extrabold text-amber-950 block">
                "Operational Role Clarity for TastyByte"
              </strong>
              <p className="text-amber-800 leading-relaxed">
                - <strong>Owner / Super Admin</strong>: Explicitly designated for the <strong>Restaurant Owner / Founder or CTO</strong> holding root system and financial controls.<br />
                - <strong>Operations &amp; Menu Manager</strong>: Replaces generic Store Manager to focus on daily dish uploads, pricing, voucher campaigns, and in-store stock checking.<br />
                - <strong>Inventory Controller</strong>: Optional for single outlets (absorbed into Operations Manager). Activated for <strong>Central Commissary &amp; Warehouses</strong> in multi-store chains.<br />
                - <strong>Customer / Storefront Client</strong>: External consumer tier strictly sandboxed with zero admin backoffice access.
              </p>
            </div>
          </div>

          {/* 6 Role Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {rolesDefinitions.map((r) => {
              const Icon = r.icon;
              const isActive = currentRole === r.name;
              const isExternal = r.name.includes("Customer") || r.name.includes("Storefront");

              return (
                <div
                  key={r.name}
                  className={`bg-white rounded-2xl p-5 border transition-all duration-200 flex flex-col justify-between shadow-2xs ${
                    isActive
                      ? "border-emerald-500 ring-2 ring-emerald-500/20 shadow-md"
                      : "border-slate-200/90 hover:border-slate-300"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <div
                        className={`w-10 h-10 rounded-xl ${r.iconColor} flex items-center justify-center shrink-0`}
                      >
                        <Icon className="w-5 h-5" />
                      </div>
                      <span
                        className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${r.badgeColor}`}
                      >
                        {r.badge}
                      </span>
                    </div>

                    <h3 className="text-sm font-black text-slate-900 mt-3">{r.title}</h3>
                    <p className="text-[10px] font-semibold text-slate-400 mt-0.5">{r.subtitle}</p>

                    <p className="text-xs text-slate-600 mt-2 leading-relaxed">
                      {r.description}
                    </p>

                    <div className="mt-3 p-2 rounded-xl bg-slate-50 border border-slate-100 text-[11px] text-slate-500">
                      <strong className="text-slate-700">"Recommended Holder: "</strong> {r.recommendedHolder}
                    </div>
                  </div>

                  <div className="pt-4 mt-4 border-t border-slate-100 flex items-center justify-between">
                    {isActive ? (
                      <span className="text-xs font-bold text-emerald-700 flex items-center gap-1.5">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                        <span>"Active Session Role"</span>
                      </span>
                    ) : (
                      <button
                        onClick={() => {
                          onSwitchRole(r.name);
                          showToast(`Switched terminal session to ${r.name}`);
                        }}
                        className={`w-full py-2 rounded-xl font-bold text-xs transition-colors cursor-pointer ${
                          isExternal
                            ? "bg-slate-100 hover:bg-blue-50 hover:text-blue-800 text-slate-700"
                            : "bg-slate-100 hover:bg-emerald-50 hover:text-emerald-800 text-slate-800"
                        }`}
                      >
                        {isExternal ? "Switch to Shopper View" : `Switch to ${r.name}`}
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Granular Permission Matrix Table */}
          <div className="bg-white rounded-2xl border border-slate-200/90 shadow-2xs overflow-hidden">
            <div className="px-5 py-4 border-b border-slate-100 flex items-center justify-between">
              <div>
                <h3 className="text-sm font-extrabold text-slate-900">
                  "Granular Permission Matrix by Role"
                </h3>
                <p className="text-xs text-slate-500">
                  "Detailed privilege boundaries comparing internal operational roles vs external storefront consumer"
                </p>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs min-w-[780px]">
                <thead className="bg-slate-50 text-slate-500 font-bold uppercase tracking-wider text-[10px] border-b border-slate-100">
                  <tr>
                    <th className="px-5 py-3.5">"System Capability / Operational Area"</th>
                    <th className="px-3 py-3.5 text-center text-purple-700">"Owner / CTO"</th>
                    <th className="px-3 py-3.5 text-center text-blue-700">"Ops & Menu"</th>
                    <th className="px-3 py-3.5 text-center text-amber-700">"Kitchen Chef"</th>
                    <th className="px-3 py-3.5 text-center text-emerald-700">"Dispatcher"</th>
                    <th className="px-3 py-3.5 text-center text-rose-700">"Warehouse"</th>
                    <th className="px-3 py-3.5 text-center bg-slate-100/70 text-slate-600">
                      "Storefront Client (External)"
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {permissions.map((p, i) => (
                    <tr key={i} className="hover:bg-slate-50/80">
                      <td className="px-5 py-3.5 font-semibold text-slate-800">
                        {p.feature}
                      </td>
                      <td className="px-3 py-3.5 text-center">
                        {p.owner ? (
                          <CheckCircle2 className="w-4 h-4 text-emerald-600 mx-auto" />
                        ) : (
                          <XCircle className="w-4 h-4 text-slate-300 mx-auto" />
                        )}
                      </td>
                      <td className="px-3 py-3.5 text-center">
                        {p.manager ? (
                          <CheckCircle2 className="w-4 h-4 text-emerald-600 mx-auto" />
                        ) : (
                          <XCircle className="w-4 h-4 text-slate-300 mx-auto" />
                        )}
                      </td>
                      <td className="px-3 py-3.5 text-center">
                        {p.chef ? (
                          <CheckCircle2 className="w-4 h-4 text-emerald-600 mx-auto" />
                        ) : (
                          <XCircle className="w-4 h-4 text-slate-300 mx-auto" />
                        )}
                      </td>
                      <td className="px-3 py-3.5 text-center">
                        {p.dispatcher ? (
                          <CheckCircle2 className="w-4 h-4 text-emerald-600 mx-auto" />
                        ) : (
                          <XCircle className="w-4 h-4 text-slate-300 mx-auto" />
                        )}
                      </td>
                      <td className="px-3 py-3.5 text-center">
                        {p.inventory ? (
                          <CheckCircle2 className="w-4 h-4 text-emerald-600 mx-auto" />
                        ) : (
                          <XCircle className="w-4 h-4 text-slate-300 mx-auto" />
                        )}
                      </td>
                      <td className="px-3 py-3.5 text-center bg-slate-50/50">
                        {p.customer ? (
                          <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
                            <Check className="w-3 h-3" />
                            <span>"Allowed"</span>
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-slate-400">
                            <Lock className="w-3 h-3 text-slate-300" />
                            <span>"Locked"</span>
                          </span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* ══════════════════════════════════════════════════════════════════════
          MODAL: ADD NEW ACCOUNT (SEGREGATED INTERNAL VS EXTERNAL)
          ══════════════════════════════════════════════════════════════════════ */}
      {isAddModalOpen && (
        <div
          onClick={(e) => {
            if (e.target === e.currentTarget) setIsAddModalOpen(false);
          }}
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 animate-fadeIn overscroll-contain overflow-y-auto"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg bg-white rounded-3xl p-6 border border-slate-100 shadow-2xl animate-modalPop overscroll-contain my-auto"
          >
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center">
                  <UserPlus className="w-4 h-4" />
                </div>
                <h3 className="text-sm font-bold text-slate-900">
                  {newRole === "Customer / Storefront Client"
                    ? "Register Customer Account"
                    : "Add Staff Member & Assign Role"}
                </h3>
              </div>
              <button
                onClick={() => setIsAddModalOpen(false)}
                className="p-1 text-slate-400 hover:text-slate-700 rounded-lg cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleAddUser} className="mt-4 space-y-3.5 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-bold text-slate-600 mb-1">
                    "Full Name *"
                  </label>
                  <input
                    type="text"
                    value={newName}
                    onChange={(e) => setNewName(e.target.value)}
                    placeholder="e.g. Sokha Seng"
                    required
                    className="w-full px-3 py-2 border border-slate-200 rounded-xl focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 outline-none text-slate-800"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-slate-600 mb-1">
                    "Email Address *"
                  </label>
                  <input
                    type="email"
                    value={newEmail}
                    onChange={(e) => setNewEmail(e.target.value)}
                    placeholder="e.g. sokha@tastybyte.com"
                    required
                    className="w-full px-3 py-2 border border-slate-200 rounded-xl focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 outline-none text-slate-800"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-bold text-slate-600 mb-1">
                    "Phone Number"
                  </label>
                  <input
                    type="tel"
                    value={newPhone}
                    onChange={(e) => setNewPhone(e.target.value)}
                    placeholder="+855 12 345 678"
                    className="w-full px-3 py-2 border border-slate-200 rounded-xl focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 outline-none text-slate-800"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-slate-600 mb-1">
                    "Account Role Category *"
                  </label>
                  <select
                    value={newRole}
                    onChange={(e) => setNewRole(e.target.value as AdminUser["role"])}
                    className="w-full px-3 py-2 border border-slate-200 rounded-xl focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 outline-none text-slate-800 font-bold"
                  >
                    <optgroup label="🛡️ Internal Restaurant Staff">
                      <option value="Owner / Super Admin">{getRoleDisplayName("Owner / Super Admin")}</option>
                      <option value="Operations & Menu Manager">{getRoleDisplayName("Operations & Menu Manager")}</option>
                      <option value="Kitchen Staff / Chef">{getRoleDisplayName("Kitchen Staff / Chef")}</option>
                      <option value="Delivery Dispatcher & Rider">{getRoleDisplayName("Delivery Dispatcher & Rider")}</option>
                      <option value="Inventory & Warehouse Controller">{getRoleDisplayName("Inventory & Warehouse Controller")}</option>
                    </optgroup>
                    <optgroup label="🛍️ External Storefront Client">
                      <option value="Customer / Storefront Client">{getRoleDisplayName("Customer / Storefront Client")}</option>
                    </optgroup>
                  </select>
                </div>
              </div>

              {newRole === "Customer / Storefront Client" ? (
                <div className="p-3 bg-blue-50 border border-blue-200 rounded-xl text-blue-800 text-[11px]">
                  <strong>"Note: "</strong>
                  "Creating a Customer account grants access exclusively to the public consumer storefront. This user cannot log into the admin dashboard or POS terminal."
                </div>
              ) : (
                <div>
                  <label className="block text-[11px] font-bold text-slate-600 mb-1">
                    "Department / Work Station"
                  </label>
                  <input
                    type="text"
                    value={newDepartment}
                    onChange={(e) => setNewDepartment(e.target.value)}
                    placeholder="e.g. Station A (Grill) / Floor Ops"
                    className="w-full px-3 py-2 border border-slate-200 rounded-xl focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 outline-none text-slate-800"
                  />
                </div>
              )}

              <div>
                <label className="block text-[11px] font-bold text-slate-600 mb-1">
                  "Account Status"
                </label>
                <div className="flex items-center gap-3">
                  <label className="flex items-center gap-1.5 cursor-pointer">
                    <input
                      type="radio"
                      name="status"
                      checked={newStatus === "Active"}
                      onChange={() => setNewStatus("Active")}
                    />
                    <span className="font-semibold text-emerald-700">"Active"</span>
                  </label>
                  <label className="flex items-center gap-1.5 cursor-pointer">
                    <input
                      type="radio"
                      name="status"
                      checked={newStatus === "Suspended"}
                      onChange={() => setNewStatus("Suspended")}
                    />
                    <span className="font-semibold text-rose-700">"Suspended"</span>
                  </label>
                </div>
              </div>

              <div className="pt-3 flex items-center justify-end gap-2 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setIsAddModalOpen(false)}
                  className="px-4 py-2 rounded-xl text-slate-500 hover:bg-slate-100 font-semibold cursor-pointer"
                >
                  "Cancel"
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold shadow-md shadow-emerald-950/20 cursor-pointer"
                >
                  "Create Account"
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ══════════════════════════════════════════════════════════════════════
          MODAL: EDIT ACCOUNT
          ══════════════════════════════════════════════════════════════════════ */}
      {editingUser && (
        <div
          onClick={(e) => {
            if (e.target === e.currentTarget) setEditingUser(null);
          }}
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 animate-fadeIn overscroll-contain overflow-y-auto"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg bg-white rounded-3xl p-6 border border-slate-100 shadow-2xl animate-modalPop overscroll-contain my-auto"
          >
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center">
                  <Edit3 className="w-4 h-4" />
                </div>
                <h3 className="text-sm font-bold text-slate-900">
                  {`Edit Account: ${editingUser.name}`}
                </h3>
              </div>
              <button
                onClick={() => setEditingUser(null)}
                className="p-1 text-slate-400 hover:text-slate-700 rounded-lg cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSaveEditUser} className="mt-4 space-y-3.5 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-bold text-slate-600 mb-1">
                    "Full Name"
                  </label>
                  <input
                    type="text"
                    value={editingUser.name}
                    onChange={(e) => setEditingUser({ ...editingUser, name: e.target.value })}
                    required
                    className="w-full px-3 py-2 border border-slate-200 rounded-xl focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 outline-none text-slate-800"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-slate-600 mb-1">
                    "Email Address"
                  </label>
                  <input
                    type="email"
                    value={editingUser.email}
                    onChange={(e) => setEditingUser({ ...editingUser, email: e.target.value })}
                    required
                    className="w-full px-3 py-2 border border-slate-200 rounded-xl focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 outline-none text-slate-800"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-bold text-slate-600 mb-1">
                    "Phone Number"
                  </label>
                  <input
                    type="tel"
                    value={editingUser.phone}
                    onChange={(e) => setEditingUser({ ...editingUser, phone: e.target.value })}
                    className="w-full px-3 py-2 border border-slate-200 rounded-xl focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 outline-none text-slate-800"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-slate-600 mb-1">
                    "Role Category"
                  </label>
                  <select
                    value={editingUser.role}
                    onChange={(e) =>
                      setEditingUser({ ...editingUser, role: e.target.value as AdminUser["role"] })
                    }
                    className="w-full px-3 py-2 border border-slate-200 rounded-xl focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 outline-none text-slate-800 font-bold"
                  >
                    <optgroup label="🛡️ Internal Restaurant Staff">
                      <option value="Owner / Super Admin">{getRoleDisplayName("Owner / Super Admin")}</option>
                      <option value="Operations & Menu Manager">{getRoleDisplayName("Operations & Menu Manager")}</option>
                      <option value="Kitchen Staff / Chef">{getRoleDisplayName("Kitchen Staff / Chef")}</option>
                      <option value="Delivery Dispatcher & Rider">{getRoleDisplayName("Delivery Dispatcher & Rider")}</option>
                      <option value="Inventory & Warehouse Controller">{getRoleDisplayName("Inventory & Warehouse Controller")}</option>
                    </optgroup>
                    <optgroup label="🛍️ External Storefront Client">
                      <option value="Customer / Storefront Client">{getRoleDisplayName("Customer / Storefront Client")}</option>
                    </optgroup>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-600 mb-1">
                  "Department / Location"
                </label>
                <input
                  type="text"
                  value={editingUser.department}
                  onChange={(e) =>
                    setEditingUser({ ...editingUser, department: e.target.value })
                  }
                  className="w-full px-3 py-2 border border-slate-200 rounded-xl focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 outline-none text-slate-800"
                />
              </div>

              <div className="pt-3 flex items-center justify-end gap-2 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setEditingUser(null)}
                  className="px-4 py-2 rounded-xl text-slate-500 hover:bg-slate-100 font-semibold cursor-pointer"
                >
                  "Cancel"
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold shadow-md shadow-emerald-950/20 cursor-pointer"
                >
                  "Save Changes"
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}