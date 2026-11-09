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
  MoreVertical,
  Radio,
  Check,
  X,
  Phone,
  Mail,
  Building,
  Key,
  Sparkles,
  Truck,
  Package,
  ShoppingBag,
  Store,
} from "lucide-react";

export interface AdminUser {
  id: string;
  name: string;
  email: string;
  phone: string;
  role:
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
  department: string;
  joinedDate: string;
  status: "Active" | "Suspended";
  avatarUrl: string;
}

const INITIAL_USERS: AdminUser[] = [
  {
    id: "usr-1",
    name: "Sarah Connor",
    email: "admin@tastybyte.com",
    phone: "+855 12 888 999",
    role: "Super Admin",
    department: "Operations HQ, Phnom Penh",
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
    role: "Super Admin",
    department: "Architecture & DevOps",
    joinedDate: "Feb 2024",
    status: "Active",
    avatarUrl:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=120&q=80",
  },
  {
    id: "usr-3",
    name: "Chef Marco Rossi",
    email: "marco.rossi@tastybyte.com",
    phone: "+855 92 443 211",
    role: "Restaurant Manager",
    department: "Executive Kitchen & Recipes",
    joinedDate: "Mar 2024",
    status: "Active",
    avatarUrl:
      "https://images.unsplash.com/photo-1577219491135-ce391730fb2c?auto=format&fit=crop&w=120&q=80",
  },
  {
    id: "usr-4",
    name: "Elena Chen",
    email: "elena.c@tastybyte.com",
    phone: "+855 88 554 321",
    role: "Restaurant Manager",
    department: "Inventory, Pricing & Promos",
    joinedDate: "Apr 2024",
    status: "Active",
    avatarUrl:
      "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=120&q=80",
  },
  {
    id: "usr-5",
    name: "Somnang Keo",
    email: "somnang.k@tastybyte.com",
    phone: "+855 77 112 334",
    role: "Kitchen Dispatcher",
    department: "Station A (Grill) & Couriers",
    joinedDate: "May 2024",
    status: "Active",
    avatarUrl:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=120&q=80",
  },
  {
    id: "usr-6",
    name: "Vanna Chhay",
    email: "vanna.c@tastybyte.com",
    phone: "+855 10 778 899",
    role: "Kitchen Dispatcher",
    department: "Station B (Pizza) & Wok Line",
    joinedDate: "Jun 2024",
    status: "Active",
    avatarUrl:
      "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=120&q=80",
  },
  {
    id: "usr-7",
    name: "Alex Vance",
    email: "alex.vance@example.com",
    phone: "+855 12 345 678",
    role: "VIP Customer",
    department: "Customer Storefront",
    joinedDate: "Jan 2025",
    status: "Active",
    avatarUrl:
      "https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&w=120&q=80",
  },
  {
    id: "usr-8",
    name: "Jessica Lee",
    email: "jessica.l@example.com",
    phone: "+855 93 221 445",
    role: "Member",
    department: "Customer Storefront",
    joinedDate: "Feb 2025",
    status: "Active",
    avatarUrl:
      "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=120&q=80",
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
  const [activeSubView, setActiveSubView] = useState<"users" | "permissions">("users");
  const [users, setUsers] = useState<AdminUser[]>(() => {
    if (typeof window !== "undefined") {
      try {
        const stored = localStorage.getItem("tastybyte_admin_users_v1");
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

  // Add user modal state
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [newName, setNewName] = useState("");
  const [newEmail, setNewEmail] = useState("");
  const [newPhone, setNewPhone] = useState("");
  const [newRole, setNewRole] = useState<AdminUser["role"]>("Restaurant Manager");
  const [newDepartment, setNewDepartment] = useState("Operations HQ, Phnom Penh");
  const [newStatus, setNewStatus] = useState<AdminUser["status"]>("Active");

  // Edit user modal state
  const [editingUser, setEditingUser] = useState<AdminUser | null>(null);

  // Success toast
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Save to local storage
  useEffect(() => {
    try {
      localStorage.setItem("tastybyte_admin_users_v1", JSON.stringify(users));
    } catch {
      // ignore
    }
  }, [users]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  // Add user handler
  const handleAddUser = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim() || !newEmail.trim()) return;

    const newUser: AdminUser = {
      id: `usr-${Date.now()}`,
      name: newName.trim(),
      email: newEmail.trim(),
      phone: newPhone.trim() || "+855 12 000 000",
      role: newRole,
      department: newDepartment.trim() || "Operations HQ",
      joinedDate: new Date().toLocaleDateString("en-US", { month: "short", year: "numeric" }),
      status: newStatus,
      avatarUrl: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=120&q=80",
    };

    setUsers((prev) => [newUser, ...prev]);
    setIsAddModalOpen(false);
    setNewName("");
    setNewEmail("");
    setNewPhone("");
    showToast(`Added ${newUser.name} with role ${newUser.role}`);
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
    if (confirm(`Are you sure you want to remove account for ${userName}?`)) {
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

  // Filtered users
  const filteredUsers = users.filter((u) => {
    const matchesSearch =
      u.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      u.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      u.phone.toLowerCase().includes(searchQuery.toLowerCase()) ||
      u.role.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesRole =
      roleFilter === "All" ||
      (roleFilter === "Admins" &&
        (u.role === "Super Admin" ||
          u.role === "Store Manager" ||
          u.role === "Restaurant Manager" ||
          u.role === "Kitchen / Chef Staff" ||
          u.role === "Kitchen Dispatcher" ||
          u.role === "Dispatch & Riders" ||
          u.role === "Inventory Controller")) ||
      (roleFilter === "Managers & Dispatch" &&
        (u.role === "Store Manager" ||
          u.role === "Restaurant Manager" ||
          u.role === "Kitchen / Chef Staff" ||
          u.role === "Kitchen Dispatcher" ||
          u.role === "Dispatch & Riders" ||
          u.role === "Inventory Controller")) ||
      (roleFilter === "Super Admin" && u.role === "Super Admin") ||
      (roleFilter === "Store Manager" &&
        (u.role === "Store Manager" || u.role === "Restaurant Manager")) ||
      (roleFilter === "Kitchen / Chef Staff" &&
        u.role === "Kitchen / Chef Staff") ||
      (roleFilter === "Dispatch & Riders" &&
        (u.role === "Dispatch & Riders" || u.role === "Kitchen Dispatcher")) ||
      (roleFilter === "Inventory Controller" &&
        u.role === "Inventory Controller") ||
      (roleFilter === "Customers" &&
        (u.role === "Member" ||
          u.role === "VIP Customer" ||
          u.role === "Storefront Client")) ||
      u.role === roleFilter;

    const matchesStatus = statusFilter === "All" || u.status === statusFilter;

    return matchesSearch && matchesRole && matchesStatus;
  });

  const rolesDefinitions = [
    {
      name: "Super Admins",
      subtitle: "Root Access & Full Privileges",
      badge: "Root Control",
      badgeColor: "bg-purple-100 text-purple-800 border-purple-200",
      description:
        "Full root control over dishes, financial analytics, customer records, database, and staff roles.",
      icon: Crown,
      iconColor: "text-purple-600 bg-purple-50",
    },
    {
      name: "Store Managers",
      subtitle: "Store Operations, Pricing & Reports",
      badge: "Store & Reports",
      badgeColor: "bg-blue-100 text-blue-800 border-blue-200",
      description:
        "Publishes dishes, manages kitchen pricing, stock levels, promotional coupons, and order satisfaction.",
      icon: Store,
      iconColor: "text-blue-600 bg-blue-50",
    },
    {
      name: "Kitchen / Chef Staff",
      subtitle: "Order Tickets & Cooking Progress",
      badge: "Kitchen Ops",
      badgeColor: "bg-amber-100 text-amber-800 border-amber-200",
      description:
        "Receive and prepare kitchen food tickets in real-time, update food station ticket lines.",
      icon: ChefHat,
      iconColor: "text-amber-600 bg-amber-50",
    },
    {
      name: "Dispatch & Riders",
      subtitle: "Courier Tracking & Food Dispatch",
      badge: "Fleet & Delivery",
      badgeColor: "bg-emerald-100 text-emerald-800 border-emerald-200",
      description:
        "Assign delivery couriers, monitor riders, track live delivery trips, and dispatch food.",
      icon: Truck,
      iconColor: "text-emerald-600 bg-emerald-50",
    },
    {
      name: "Inventory Controller",
      subtitle: "Stock Auditing & Warehouse Levels",
      badge: "Stock & Audit",
      badgeColor: "bg-rose-100 text-rose-800 border-rose-200",
      description:
        "Manage warehouse stock, track ingredient levels, and record damaged items.",
      icon: Package,
      iconColor: "text-rose-600 bg-rose-50",
    },
    {
      name: "Storefront Clients",
      subtitle: "Customer Web & Mobile Ordering",
      badge: "Shopper Account",
      badgeColor: "bg-violet-100 text-violet-800 border-violet-200",
      description:
        "Regular authenticated customer browsing food menu, redeeming reward points, and placing orders.",
      icon: ShoppingBag,
      iconColor: "text-violet-600 bg-violet-50",
    },
  ];

  const permissions = [
    { feature: "View Dashboard & Sales Overview", superAdmin: true, manager: true, dispatcher: true, user: false },
    { feature: "Publish & Edit Culinary Dishes", superAdmin: true, manager: true, dispatcher: false, user: false },
    { feature: "Adjust Stock & Mark Dishes Sold Out", superAdmin: true, manager: true, dispatcher: true, user: false },
    { feature: "Advance Kitchen Order Statuses", superAdmin: true, manager: true, dispatcher: true, user: false },
    { feature: "Assign Courier Partners (Grab/Panda)", superAdmin: true, manager: true, dispatcher: true, user: false },
    { feature: "View Revenue, Profit & Forecast Charts", superAdmin: true, manager: false, dispatcher: false, user: false },
    { feature: "Create & Assign Roles", superAdmin: true, manager: false, dispatcher: false, user: false },
    { feature: "Manage Coupons & Flash Sale Promos", superAdmin: true, manager: true, dispatcher: false, user: false },
    { feature: "Place Orders & Redeem Reward Coupons", superAdmin: true, manager: true, dispatcher: false, user: true },
  ];

  const superAdminCount = users.filter((u) => u.role === "Super Admin").length;
  const storeManagerCount = users.filter(
    (u) => u.role === "Store Manager" || u.role === "Restaurant Manager"
  ).length;
  const kitchenCount = users.filter((u) => u.role === "Kitchen / Chef Staff").length;
  const dispatchCount = users.filter(
    (u) => u.role === "Dispatch & Riders" || u.role === "Kitchen Dispatcher"
  ).length;
  const inventoryCount = users.filter((u) => u.role === "Inventory Controller").length;
  const customerCount = users.filter(
    (u) =>
      u.role === "Member" ||
      u.role === "VIP Customer" ||
      u.role === "Storefront Client"
  ).length;
  const staffCount =
    storeManagerCount + kitchenCount + dispatchCount + inventoryCount;

  const roleFilterTabs = [
    { id: "All", label: "All Accounts", count: users.length, icon: Users },
    { id: "Super Admin", label: "Super Admins", count: superAdminCount, icon: Crown },
    { id: "Store Manager", label: "Store Managers", count: storeManagerCount, icon: Store },
    { id: "Kitchen / Chef Staff", label: "Kitchen Staff", count: kitchenCount, icon: ChefHat },
    { id: "Dispatch & Riders", label: "Dispatch & Riders", count: dispatchCount, icon: Truck },
    { id: "Inventory Controller", label: "Inventory", count: inventoryCount, icon: Package },
    { id: "Customers", label: "Storefront Clients", count: customerCount, icon: UserCheck },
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
                Role Management
              </span>
              <span className="text-[10px] bg-emerald-500/20 text-emerald-300 font-bold px-2 py-0.5 rounded-full border border-emerald-500/30">
                Verified Terminal
              </span>
            </div>
            <h2 className="text-base sm:text-lg font-black text-white mt-0.5 truncate">
              Current Session: <strong className="text-emerald-400">{currentRole}</strong>
            </h2>
            <p className="text-xs text-slate-400 mt-0.5 flex items-center gap-1.5 truncate">
              <Mail className="w-3 h-3 text-slate-400 shrink-0" />
              <span className="truncate">{adminEmail}</span>
            </p>
          </div>
        </div>

        {/* View Switcher Pills */}
        <div className="flex items-center gap-1 bg-slate-800/90 p-1.5 rounded-2xl border border-slate-700/80 w-full sm:w-auto">
          <button
            onClick={() => setActiveSubView("users")}
            className={`flex-1 sm:flex-none flex items-center justify-center gap-2 px-3.5 sm:px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
              activeSubView === "users"
                ? "bg-emerald-600 text-white shadow-md shadow-emerald-950/50"
                : "text-slate-400 hover:text-white"
            }`}
          >
            <Users className="w-3.5 h-3.5 shrink-0" />
            <span className="whitespace-nowrap">Role Directory ({users.length})</span>
          </button>
          <button
            onClick={() => setActiveSubView("permissions")}
            className={`flex-1 sm:flex-none flex items-center justify-center gap-2 px-3.5 sm:px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
              activeSubView === "permissions"
                ? "bg-emerald-600 text-white shadow-md shadow-emerald-950/50"
                : "text-slate-400 hover:text-white"
            }`}
          >
            <Lock className="w-3.5 h-3.5 shrink-0" />
            <span className="whitespace-nowrap">Permissions Matrix</span>
          </button>
        </div>
      </div>

      {/* 4 Quick Stat Cards with Interactive Role Filtering */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        <button
          type="button"
          onClick={() => setRoleFilter("All")}
          className={`p-4 rounded-2xl border text-left transition-all cursor-pointer relative ${
            roleFilter === "All"
              ? "bg-white border-emerald-500 ring-2 ring-emerald-500/20 shadow-md"
              : "bg-white border-slate-100 hover:border-slate-300 shadow-2xs hover:shadow-xs"
          }`}
        >
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
              Total Accounts
            </span>
            <div className="w-7 h-7 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center">
              <Users className="w-4 h-4" />
            </div>
          </div>
          <div className="text-xl sm:text-2xl font-black text-slate-900 mt-2">
            {users.length}
          </div>
          <div className="text-[11px] text-slate-400 font-semibold mt-1 flex items-center justify-between">
            <span>Registered team &amp; clients</span>
            {roleFilter === "All" && (
              <span className="text-[10px] text-emerald-600 font-bold bg-emerald-50 px-1.5 py-0.5 rounded">All</span>
            )}
          </div>
        </button>

        <button
          type="button"
          onClick={() => setRoleFilter(roleFilter === "Super Admin" ? "All" : "Super Admin")}
          className={`p-4 rounded-2xl border text-left transition-all cursor-pointer relative ${
            roleFilter === "Super Admin"
              ? "bg-white border-purple-500 ring-2 ring-purple-500/20 shadow-md"
              : "bg-white border-slate-100 hover:border-purple-300 shadow-2xs hover:shadow-xs"
          }`}
        >
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
              Super Admins
            </span>
            <div className="w-7 h-7 rounded-lg bg-purple-50 text-purple-600 flex items-center justify-center">
              <Crown className="w-4 h-4" />
            </div>
          </div>
          <div className="text-xl sm:text-2xl font-black text-purple-900 mt-2">
            {superAdminCount}
          </div>
          <div className="text-[11px] text-purple-600 font-bold mt-1 flex items-center justify-between">
            <span>Root access granted</span>
            {roleFilter === "Super Admin" && (
              <span className="text-[10px] text-purple-700 bg-purple-100 px-1.5 py-0.5 rounded">Filtered</span>
            )}
          </div>
        </button>

        <button
          type="button"
          onClick={() => setRoleFilter(roleFilter === "Managers & Dispatch" ? "All" : "Managers & Dispatch")}
          className={`p-4 rounded-2xl border text-left transition-all cursor-pointer relative ${
            roleFilter === "Managers & Dispatch"
              ? "bg-white border-amber-500 ring-2 ring-amber-500/20 shadow-md"
              : "bg-white border-slate-100 hover:border-amber-300 shadow-2xs hover:shadow-xs"
          }`}
        >
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
              Managers &amp; Dispatch
            </span>
            <div className="w-7 h-7 rounded-lg bg-amber-50 text-amber-600 flex items-center justify-center">
              <ChefHat className="w-4 h-4" />
            </div>
          </div>
          <div className="text-xl sm:text-2xl font-black text-amber-900 mt-2">
            {staffCount}
          </div>
          <div className="text-[11px] text-amber-600 font-bold mt-1 flex items-center justify-between">
            <span>Kitchen &amp; dispatch ops</span>
            {roleFilter === "Managers & Dispatch" && (
              <span className="text-[10px] text-amber-700 bg-amber-100 px-1.5 py-0.5 rounded">Filtered</span>
            )}
          </div>
        </button>

        <button
          type="button"
          onClick={() => setRoleFilter(roleFilter === "Customers" ? "All" : "Customers")}
          className={`p-4 rounded-2xl border text-left transition-all cursor-pointer relative ${
            roleFilter === "Customers"
              ? "bg-white border-blue-500 ring-2 ring-blue-500/20 shadow-md"
              : "bg-white border-slate-100 hover:border-blue-300 shadow-2xs hover:shadow-xs"
          }`}
        >
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
              Storefront Clients
            </span>
            <div className="w-7 h-7 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center">
              <UserCheck className="w-4 h-4" />
            </div>
          </div>
          <div className="text-xl sm:text-2xl font-black text-blue-900 mt-2">
            {customerCount}
          </div>
          <div className="text-[11px] text-blue-600 font-bold mt-1 flex items-center justify-between">
            <span>Verified customers</span>
            {roleFilter === "Customers" && (
              <span className="text-[10px] text-blue-700 bg-blue-100 px-1.5 py-0.5 rounded">Filtered</span>
            )}
          </div>
        </button>
      </div>

      {/* ══════════ VIEW 1: ADMIN & USERS DIRECTORY ══════════ */}
      {activeSubView === "users" && (
        <div className="bg-white rounded-2xl border border-slate-200/90 shadow-2xs overflow-hidden">
          {/* Controls bar: Search, Role Navigation Pills & Add Account Button */}
          <div className="p-4 sm:p-5 border-b border-slate-100 space-y-3.5">
            {/* Top row: Search input + Add Button */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
              {/* Search input */}
              <div className="relative flex-1 max-w-md">
                <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search admin, staff or customer by name, email, role..."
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

              {/* Add User Button */}
              <button
                onClick={() => setIsAddModalOpen(true)}
                className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-md shadow-emerald-950/20 transition-all cursor-pointer shrink-0"
              >
                <UserPlus className="w-4 h-4" />
                <span>+ Add Account</span>
              </button>
            </div>

            {/* Responsive Role Navigation Bar */}
            <div className="pt-2 border-t border-slate-100">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2">
                <div className="flex items-center gap-1.5">
                  <Filter className="w-3.5 h-3.5 text-slate-400" />
                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                    Filter by Role:
                  </span>
                </div>

                <div className="flex items-center justify-between sm:justify-end gap-3 text-[11px] text-slate-500">
                  <span className="font-semibold">
                    Showing <strong className="text-slate-900">{filteredUsers.length}</strong> of {users.length} accounts
                  </span>
                  {roleFilter !== "All" && (
                    <button
                      onClick={() => setRoleFilter("All")}
                      className="text-emerald-600 hover:text-emerald-700 font-bold text-xs underline cursor-pointer"
                    >
                      Reset filter
                    </button>
                  )}
                </div>
              </div>

              {/* Mobile Quick Dropdown (sm:hidden) */}
              <div className="sm:hidden mb-2">
                <select
                  value={roleFilter}
                  onChange={(e) => setRoleFilter(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 text-xs font-bold text-slate-800 rounded-xl border border-slate-200 outline-none focus:border-emerald-500"
                >
                  {roleFilterTabs.map((tab) => (
                    <option key={tab.id} value={tab.id}>
                      {tab.label} ({tab.count})
                    </option>
                  ))}
                </select>
              </div>

              {/* Role Navigation Pills with smooth horizontal scrolling for touch & desktop */}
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

          {/* Users Table */}
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 text-slate-400 font-bold uppercase tracking-wider text-[10px] border-b border-slate-100">
                <tr>
                  <th className="px-5 py-3.5">User / Admin Profile</th>
                  <th className="px-4 py-3.5">Assigned Role</th>
                  <th className="px-4 py-3.5">Department / Station</th>
                  <th className="px-4 py-3.5">Contact Info</th>
                  <th className="px-4 py-3.5 text-center">Status</th>
                  <th className="px-5 py-3.5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredUsers.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="text-center py-10 text-slate-400 text-xs">
                      No accounts found matching your query.
                    </td>
                  </tr>
                ) : (
                  filteredUsers.map((u) => {
                    const isSuperAdmin = u.role === "Super Admin";
                    const isManager = u.role === "Restaurant Manager";
                    const isDispatcher = u.role === "Kitchen Dispatcher";

                    return (
                      <tr key={u.id} className="hover:bg-slate-50/70 transition-colors">
                        {/* User Profile */}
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
                              <div className="font-extrabold text-slate-900 truncate">
                                {u.name}
                              </div>
                              <div className="text-[11px] text-slate-400 truncate">
                                {u.email}
                              </div>
                            </div>
                          </div>
                        </td>

                        {/* Quick Role Switcher Selector */}
                        <td className="px-4 py-3.5">
                          <div className="relative inline-block">
                            <select
                              value={u.role}
                              onChange={(e) =>
                                handleQuickRoleChange(u.id, e.target.value as AdminUser["role"])
                              }
                              className={`text-[11px] font-bold px-2.5 py-1 rounded-lg border outline-none cursor-pointer transition-all ${
                                isSuperAdmin
                                  ? "bg-purple-50 text-purple-700 border-purple-200"
                                  : isManager
                                  ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                                  : isDispatcher
                                  ? "bg-amber-50 text-amber-700 border-amber-200"
                                  : "bg-blue-50 text-blue-700 border-blue-200"
                              }`}
                            >
                              <option value="Super Admin">👑 Super Admin</option>
                              <option value="Store Manager">🏪 Store Manager</option>
                              <option value="Kitchen / Chef Staff">👨‍🍳 Kitchen / Chef Staff</option>
                              <option value="Dispatch & Riders">🛵 Dispatch & Riders</option>
                              <option value="Inventory Controller">📦 Inventory Controller</option>
                              <option value="Storefront Client">🛍️ Storefront Client</option>
                              <option value="VIP Customer">⭐ VIP Customer</option>
                              <option value="Member">👤 Member</option>
                            </select>
                          </div>
                        </td>

                        {/* Department / Scope */}
                        <td className="px-4 py-3.5 text-slate-600 font-medium">
                          <div className="flex items-center gap-1.5 truncate max-w-[180px]">
                            <Building className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                            <span className="truncate">{u.department}</span>
                          </div>
                        </td>

                        {/* Phone */}
                        <td className="px-4 py-3.5 text-slate-600">
                          <div className="flex items-center gap-1 text-[11px]">
                            <Phone className="w-3 h-3 text-slate-400" />
                            <span>{u.phone}</span>
                          </div>
                        </td>

                        {/* Status Toggle */}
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

                        {/* Actions */}
                        <td className="px-5 py-3.5 text-right">
                          <div className="flex items-center justify-end gap-1">
                            <button
                              onClick={() => setEditingUser(u)}
                              className="p-1.5 text-slate-400 hover:text-emerald-700 hover:bg-emerald-50 rounded-lg transition-colors cursor-pointer"
                              title="Edit user details"
                            >
                              <Edit3 className="w-3.5 h-3.5" />
                            </button>
                            <button
                              onClick={() => handleDeleteUser(u.id, u.name)}
                              className="p-1.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors cursor-pointer"
                              title="Delete user"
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

      {/* ══════════ VIEW 2: ROLES & PERMISSIONS MATRIX ══════════ */}
      {activeSubView === "permissions" && (
        <div className="space-y-5">
          {/* Role Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {rolesDefinitions.map((r) => {
              const Icon = r.icon;
              const isActive = currentRole === r.name;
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

                    <h3 className="text-sm font-black text-slate-900 mt-3">{r.name}</h3>
                    <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                      {r.description}
                    </p>
                  </div>

                  <div className="pt-4 mt-4 border-t border-slate-100 flex items-center justify-between">
                    {isActive ? (
                      <span className="text-xs font-bold text-emerald-700 flex items-center gap-1.5">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                        <span>Active Session Role</span>
                      </span>
                    ) : (
                      <button
                        onClick={() => {
                          onSwitchRole(r.name);
                          showToast(`Switched terminal session to ${r.name}`);
                        }}
                        className="w-full py-2 rounded-xl bg-slate-100 hover:bg-emerald-50 hover:text-emerald-800 text-slate-800 font-bold text-xs transition-colors cursor-pointer"
                      >
                        Preview as {r.name}
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Permissions Matrix Table */}
          <div className="bg-white rounded-2xl border border-slate-200/90 shadow-2xs overflow-hidden">
            <div className="px-5 py-4 border-b border-slate-100 flex items-center justify-between">
              <div>
                <h3 className="text-sm font-extrabold text-slate-900">
                  Granular Permission Matrix by Role
                </h3>
                <p className="text-xs text-slate-500">
                  System operational privileges assigned across all four account tiers
                </p>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-50 text-slate-500 font-bold uppercase tracking-wider text-[10px] border-b border-slate-100">
                  <tr>
                    <th className="px-5 py-3.5">System Capability / Module</th>
                    <th className="px-4 py-3.5 text-center">Super Admin</th>
                    <th className="px-4 py-3.5 text-center">Restaurant Manager</th>
                    <th className="px-4 py-3.5 text-center">Kitchen Dispatcher</th>
                    <th className="px-4 py-3.5 text-center">Storefront User</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {permissions.map((p, i) => (
                    <tr key={i} className="hover:bg-slate-50/80">
                      <td className="px-5 py-3.5 font-semibold text-slate-800">
                        {p.feature}
                      </td>
                      <td className="px-4 py-3.5 text-center">
                        {p.superAdmin ? (
                          <CheckCircle2 className="w-4 h-4 text-emerald-600 mx-auto" />
                        ) : (
                          <XCircle className="w-4 h-4 text-slate-300 mx-auto" />
                        )}
                      </td>
                      <td className="px-4 py-3.5 text-center">
                        {p.manager ? (
                          <CheckCircle2 className="w-4 h-4 text-emerald-600 mx-auto" />
                        ) : (
                          <XCircle className="w-4 h-4 text-slate-300 mx-auto" />
                        )}
                      </td>
                      <td className="px-4 py-3.5 text-center">
                        {p.dispatcher ? (
                          <CheckCircle2 className="w-4 h-4 text-emerald-600 mx-auto" />
                        ) : (
                          <XCircle className="w-4 h-4 text-slate-300 mx-auto" />
                        )}
                      </td>
                      <td className="px-4 py-3.5 text-center">
                        {p.user ? (
                          <CheckCircle2 className="w-4 h-4 text-emerald-600 mx-auto" />
                        ) : (
                          <XCircle className="w-4 h-4 text-slate-300 mx-auto" />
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

      {/* ══════════ MODAL: ADD ADMIN OR USER ══════════ */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 animate-fadeIn">
          <div className="w-full max-w-lg bg-white rounded-3xl p-6 border border-slate-100 shadow-2xl animate-modalPop">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center">
                  <UserPlus className="w-4 h-4" />
                </div>
                <h3 className="text-sm font-bold text-slate-900">
                  Create New Account &amp; Assign Role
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
                    Full Name *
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
                    Email Address *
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
                    Direct Phone Number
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
                    Assign Role *
                  </label>
                  <select
                    value={newRole}
                    onChange={(e) => setNewRole(e.target.value as AdminUser["role"])}
                    className="w-full px-3 py-2 border border-slate-200 rounded-xl focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 outline-none text-slate-800 font-bold"
                  >
                    <option value="Super Admin">👑 Super Admin</option>
                    <option value="Store Manager">🏪 Store Manager</option>
                    <option value="Kitchen / Chef Staff">👨‍🍳 Kitchen / Chef Staff</option>
                    <option value="Dispatch & Riders">🛵 Dispatch & Riders</option>
                    <option value="Inventory Controller">📦 Inventory Controller</option>
                    <option value="Storefront Client">🛍️ Storefront Client</option>
                    <option value="VIP Customer">⭐ VIP Customer</option>
                    <option value="Member">👤 Member</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-600 mb-1">
                  Department / Work Station
                </label>
                <input
                  type="text"
                  value={newDepartment}
                  onChange={(e) => setNewDepartment(e.target.value)}
                  placeholder="e.g. Station A (Grill) / Operations HQ"
                  className="w-full px-3 py-2 border border-slate-200 rounded-xl focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 outline-none text-slate-800"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-600 mb-1">
                  Account Status
                </label>
                <div className="flex items-center gap-3">
                  <label className="flex items-center gap-1.5 cursor-pointer">
                    <input
                      type="radio"
                      name="status"
                      checked={newStatus === "Active"}
                      onChange={() => setNewStatus("Active")}
                    />
                    <span className="font-semibold text-emerald-700">Active</span>
                  </label>
                  <label className="flex items-center gap-1.5 cursor-pointer">
                    <input
                      type="radio"
                      name="status"
                      checked={newStatus === "Suspended"}
                      onChange={() => setNewStatus("Suspended")}
                    />
                    <span className="font-semibold text-rose-700">Suspended</span>
                  </label>
                </div>
              </div>

              <div className="pt-3 flex items-center justify-end gap-2 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setIsAddModalOpen(false)}
                  className="px-4 py-2 rounded-xl text-slate-500 hover:bg-slate-100 font-semibold cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold shadow-md shadow-emerald-950/20 cursor-pointer"
                >
                  Create Account
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ══════════ MODAL: EDIT USER ══════════ */}
      {editingUser && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 animate-fadeIn">
          <div className="w-full max-w-lg bg-white rounded-3xl p-6 border border-slate-100 shadow-2xl animate-modalPop">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center">
                  <Edit3 className="w-4 h-4" />
                </div>
                <h3 className="text-sm font-bold text-slate-900">
                  Edit Account: {editingUser.name}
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
                    Full Name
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
                    Email Address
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
                    Phone Number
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
                    Role
                  </label>
                  <select
                    value={editingUser.role}
                    onChange={(e) =>
                      setEditingUser({ ...editingUser, role: e.target.value as AdminUser["role"] })
                    }
                    className="w-full px-3 py-2 border border-slate-200 rounded-xl focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 outline-none text-slate-800 font-bold"
                  >
                    <option value="Super Admin">👑 Super Admin</option>
                    <option value="Store Manager">🏪 Store Manager</option>
                    <option value="Kitchen / Chef Staff">👨‍🍳 Kitchen / Chef Staff</option>
                    <option value="Dispatch & Riders">🛵 Dispatch & Riders</option>
                    <option value="Inventory Controller">📦 Inventory Controller</option>
                    <option value="Storefront Client">🛍️ Storefront Client</option>
                    <option value="VIP Customer">⭐ VIP Customer</option>
                    <option value="Member">👤 Member</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-600 mb-1">
                  Department / Location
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
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold shadow-md shadow-emerald-950/20 cursor-pointer"
                >
                  Save Changes
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
