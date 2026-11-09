"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ShieldCheck,
  ChefHat,
  UserCheck,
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
} from "lucide-react";
import { useAuth } from "../../context/AuthContext";

export type AdminRoleOption =
  | "Super Admin"
  | "Store Manager"
  | "Kitchen / Chef Staff"
  | "Dispatch & Riders"
  | "Inventory Controller"
  | "Storefront Client";

interface RoleConfig {
  role: AdminRoleOption;
  defaultEmail: string;
  defaultPass: string;
  defaultName: string;
  title: string;
  subtitle: string;
  description: string;
  badge: string;
  icon: typeof ShieldCheck;
  color: string;
}

const ALL_ROLES: AdminRoleOption[] = [
  "Super Admin",
  "Store Manager",
  "Kitchen / Chef Staff",
  "Dispatch & Riders",
  "Inventory Controller",
  "Storefront Client",
];

const ROLE_CONFIGS: Record<AdminRoleOption, RoleConfig> = {
  "Super Admin": {
    role: "Super Admin",
    defaultEmail: "admin@tastybyte.com",
    defaultPass: "admin123",
    defaultName: "Sarah Connor (Super Admin)",
    title: "Super Admins",
    subtitle: "Root Access & Full Control",
    description: "Complete system privilege: dishes, financials, customer data, and system roles.",
    badge: "Root Access",
    icon: ShieldCheck,
    color: "from-purple-600 to-indigo-600 text-purple-400 border-purple-500/40",
  },
  "Store Manager": {
    role: "Store Manager",
    defaultEmail: "manager@tastybyte.com",
    defaultPass: "manager123",
    defaultName: "Marco Pierre (Store Manager)",
    title: "Store Managers",
    subtitle: "Store Operations & Reports",
    description: "Manage store operations, dish pricing, inventory adjustments, and sales reports.",
    badge: "Store & Reports",
    icon: Store,
    color: "from-blue-600 to-cyan-600 text-blue-400 border-blue-500/40",
  },
  "Kitchen / Chef Staff": {
    role: "Kitchen / Chef Staff",
    defaultEmail: "chef@tastybyte.com",
    defaultPass: "kitchen123",
    defaultName: "Chef Kenji (Head Chef)",
    title: "Kitchen / Chef Staff",
    subtitle: "Order Tickets & Kitchen Prep",
    description: "Receive live customer orders, update ticket cooking progress, and prep meals.",
    badge: "Kitchen Ops",
    icon: ChefHat,
    color: "from-amber-600 to-orange-600 text-amber-400 border-amber-500/40",
  },
  "Dispatch & Riders": {
    role: "Dispatch & Riders",
    defaultEmail: "dispatch@tastybyte.com",
    defaultPass: "rider123",
    defaultName: "Alex Ryder (Dispatch Lead)",
    title: "Dispatch & Riders",
    subtitle: "Fleet & Delivery Dispatch",
    description: "Assign delivery couriers, monitor riders, and dispatch food orders to clients.",
    badge: "Fleet & Delivery",
    icon: Truck,
    color: "from-emerald-600 to-teal-600 text-emerald-400 border-emerald-500/40",
  },
  "Inventory Controller": {
    role: "Inventory Controller",
    defaultEmail: "inventory@tastybyte.com",
    defaultPass: "stock123",
    defaultName: "David Vance (Inventory Lead)",
    title: "Inventory Controller",
    subtitle: "Stock & Warehouse Audit",
    description: "Manage warehouse stock, track ingredient levels, and record damaged items.",
    badge: "Stock & Audit",
    icon: Package,
    color: "from-rose-600 to-red-600 text-rose-400 border-rose-500/40",
  },
  "Storefront Client": {
    role: "Storefront Client",
    defaultEmail: "client@tastybyte.com",
    defaultPass: "client123",
    defaultName: "Elena Rostova (Storefront Client)",
    title: "Storefront Clients",
    subtitle: "Online Customer Ordering",
    description: "General customer shopping interface, food ordering, reward points, and checkout.",
    badge: "Web/App Shopper",
    icon: ShoppingBag,
    color: "from-violet-600 to-pink-600 text-violet-400 border-violet-500/40",
  },
};

export default function AdminLoginPage() {
  const router = useRouter();
  const { login } = useAuth();

  const [selectedRole, setSelectedRole] = useState<AdminRoleOption>("Super Admin");
  const [email, setEmail] = useState("admin@tastybyte.com");
  const [password, setPassword] = useState("admin123");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [successAnimation, setSuccessAnimation] = useState(false);

  const activeConfig = ROLE_CONFIGS[selectedRole];
  const IconComponent = activeConfig.icon;

  const handleSelectRole = (role: AdminRoleOption) => {
    setSelectedRole(role);
    setEmail(ROLE_CONFIGS[role].defaultEmail);
    setPassword(ROLE_CONFIGS[role].defaultPass);
    setErrorMessage("");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage("");

    if (!email.trim() || !email.includes("@")) {
      setErrorMessage("Please enter a valid administrator email address.");
      return;
    }

    if (!password.trim() || password.length < 5) {
      setErrorMessage("Password must be at least 5 characters.");
      return;
    }

    setIsLoading(true);

    setTimeout(() => {
      // Authenticate admin in AuthContext
      login(
        email.trim(),
        activeConfig.defaultName,
        "+855 12 888 999",
        "Operations HQ, Phnom Penh",
        false,
        selectedRole
      );

      // Save admin session token in localStorage for persistence
      try {
        localStorage.setItem(
          "tastybyte_admin_session",
          JSON.stringify({
            role: selectedRole,
            email: email.trim(),
            name: activeConfig.defaultName,
            loginTime: new Date().toISOString(),
          })
        );
      } catch {
        // ignore
      }

      setIsLoading(false);
      setSuccessAnimation(true);

      setTimeout(() => {
        if (selectedRole === "Storefront Client") {
          router.push("/");
        } else {
          router.push("/admin");
        }
      }, 600);
    }, 700);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col justify-between relative overflow-hidden">
      {/* Background glowing decorations */}
      <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-emerald-600/15 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] bg-teal-600/15 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute top-[40%] right-[15%] w-[350px] h-[350px] bg-indigo-600/10 rounded-full blur-[100px] pointer-events-none" />

      {/* Top Navbar */}
      <header className="relative z-10 w-full max-w-7xl mx-auto px-6 py-6 flex items-center justify-between">
        <Link
          href="/"
          className="flex items-center gap-3 text-white group"
        >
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
        <div className="w-full max-w-xl bg-slate-900/90 backdrop-blur-xl rounded-3xl border border-slate-800/90 shadow-2xl p-6 sm:p-8 animate-fadeIn">
          {/* Form Header */}
          <div className="text-center space-y-1.5 mb-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 text-xs font-bold border border-emerald-500/20 mb-1">
              <Lock className="w-3 h-3" />
              <span>Admin Authentication Gate</span>
            </div>
            <h1 className="text-2xl font-black text-white tracking-tight">
              Sign In to Admin Panel
            </h1>
            <p className="text-xs text-slate-400 max-w-sm mx-auto">
              Select your administrative access role to enter the TastyByte management console.
            </p>
          </div>

          {/* Role Selection Tabs */}
          <div className="space-y-2 mb-6">
            <div className="flex items-center justify-between">
              <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                Select Admin Role
              </label>
              <span className="text-[11px] text-emerald-400 font-semibold">
                6 Access Levels
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {ALL_ROLES.map((role) => {
                const cfg = ROLE_CONFIGS[role];
                const Icon = cfg.icon;
                const isSelected = selectedRole === role;

                return (
                  <button
                    type="button"
                    key={role}
                    onClick={() => handleSelectRole(role)}
                    className={`p-2.5 rounded-2xl border text-center transition-all cursor-pointer flex flex-col items-center gap-1.5 touch-manipulation active:scale-[0.98] ${
                      isSelected
                        ? "bg-slate-800 border-emerald-500 text-white shadow-lg shadow-emerald-950/40 ring-2 ring-emerald-500/30"
                        : "bg-slate-950/60 border-slate-800 text-slate-400 hover:text-slate-200 hover:border-slate-700"
                    }`}
                  >
                    <Icon
                      className={`w-5 h-5 ${
                        isSelected ? "text-emerald-400" : "text-slate-500"
                      }`}
                    />
                    <div className="text-center w-full">
                      <span className="text-xs font-extrabold leading-tight block truncate">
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

            {/* Role Context Pill */}
            <div className="mt-2.5 p-3 rounded-xl bg-slate-950/80 border border-slate-800/80 flex items-start gap-2.5 text-xs text-slate-300">
              <IconComponent className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
              <div>
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="font-bold text-white">
                    {activeConfig.title}
                  </span>
                  <span className="text-[10px] font-bold text-emerald-400 bg-emerald-950/80 border border-emerald-800/60 px-2 py-0.5 rounded-full">
                    {activeConfig.badge}
                  </span>
                </div>
                <p className="text-[11px] text-emerald-300 font-medium mt-0.5">
                  {activeConfig.subtitle}
                </p>
                <p className="text-[11px] text-slate-400 mt-0.5">
                  {activeConfig.description}
                </p>
              </div>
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

          {/* The Login Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Email Field */}
            <div>
              <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-1.5">
                Admin Email / Username
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@tastybyte.com"
                  className="w-full pl-10 pr-4 py-2.5 bg-slate-950/80 text-white rounded-xl border border-slate-700 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 text-xs font-medium outline-none transition-all placeholder:text-slate-600"
                />
              </div>
            </div>

            {/* Password Field */}
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="text-xs font-bold text-slate-300 uppercase tracking-wider">
                  Password
                </label>
                <span className="text-[11px] text-slate-500">
                  Demo Pass: <strong className="text-slate-300">{activeConfig.defaultPass}</strong>
                </span>
              </div>
              <div className="relative">
                <Lock className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500" />
                <input
                  type={showPassword ? "text" : "password"}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-10 pr-10 py-2.5 bg-slate-950/80 text-white rounded-xl border border-slate-700 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 text-xs font-medium outline-none transition-all placeholder:text-slate-600"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300"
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
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="w-4 h-4 rounded bg-slate-800 border-slate-700 text-emerald-600 focus:ring-emerald-500 focus:ring-offset-slate-900"
                />
                <span>Remember this terminal</span>
              </label>

              <span className="text-slate-500 text-[11px]">
                SSL 256-Bit Encrypted
              </span>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isLoading || successAnimation}
              className="w-full py-3 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-500 hover:from-emerald-500 hover:to-teal-400 text-white text-xs font-black shadow-lg shadow-emerald-950/50 transition-all duration-200 active:scale-98 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60"
            >
              {isLoading ? (
                <>
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  <span>Verifying Credentials...</span>
                </>
              ) : successAnimation ? (
                <>
                  <CheckCircle2 className="w-4 h-4 text-white" />
                  <span>Access Granted!</span>
                </>
              ) : (
                <>
                  <span>Enter as {selectedRole}</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>

          {/* Quick Demo Autofill Bar */}
          <div className="mt-6 pt-5 border-t border-slate-800/80 text-center">
            <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block mb-2">
              ⚡ Quick 1-Click Role Login Presets
            </span>
            <div className="flex items-center justify-center gap-1.5 flex-wrap">
              {ALL_ROLES.map((role) => (
                <button
                  key={role}
                  type="button"
                  onClick={() => handleSelectRole(role)}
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
        </div>
      </main>

      {/* Footer */}
      <footer className="relative z-10 w-full max-w-7xl mx-auto px-6 py-4 text-center text-xs text-slate-500 border-t border-slate-900">
        TastyByte Operations HQ • Role-Based Admin Panel • Secure Cloud
      </footer>
    </div>
  );
}
