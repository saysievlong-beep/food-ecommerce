"use client";

import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";
import {
  User,
  Crown,
  ShieldCheck,
  ChevronDown,
  LogOut,
  Settings,
  Store,
  Phone,
  MapPin,
  Sparkles,
  Check,
  Edit3,
  Radio,
  BarChart3,
  Mail,
  X,
  CheckCircle2,
  History,
  Sun,
  Moon,
  ChefHat,
  Truck,
  Package,
  ShoppingBag,
} from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import { useAdminTheme } from "../../context/AdminThemeContext";
import { useLanguage } from "../../context/LanguageContext";

interface AdminProfileDropdownProps {
  userName?: string;
  userEmail?: string;
  userRole?: string;
  onLogout: () => void;
  onNavigateTab?: (tab: any) => void;
  onSwitchRole?: (newRole: string) => void;
}

export default function AdminProfileDropdown({
  userName = "Stev",
  userEmail = "stevn@tastybyte.com",
  userRole = "Super Admin",
  onLogout,
  onNavigateTab,
  onSwitchRole,
}: AdminProfileDropdownProps) {
  const { user, login, updateUserProfile } = useAuth();
  const { theme, setTheme } = useAdminTheme();
  const { selectedCountry, t } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);

  useEffect(() => {
    if (!isEditModalOpen) return;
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
  }, [isEditModalOpen]);

  // Edit profile form state
  const [editName, setEditName] = useState(user?.name || userName);
  const [editEmail, setEditEmail] = useState(user?.email || userEmail);
  const [editPhone, setEditPhone] = useState(user?.phone || "+855 12 888 999");
  const [editAddress, setEditAddress] = useState(user?.address || "Operations HQ, Phnom Penh");
  const [showSavedToast, setShowSavedToast] = useState(false);

  const containerRef = useRef<HTMLDivElement>(null);

  const activeName = user?.name || userName;
  const activeEmail = user?.email || userEmail;
  const activeRole = user?.role || userRole;
  const activePhone = user?.phone || "+855 12 888 999";
  const activeAddress = user?.address || "Operations HQ, Phnom Penh";

  // Clean display name (removes role in parentheses if already rendered in badge)
  const displayName = activeName.replace(/\s*\([^)]*\)/g, "").trim() || "Sarah Connor";

  // Close dropdown on click outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isOpen]);

  // Close on Escape key
  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setIsOpen(false);
        setIsEditModalOpen(false);
      }
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const staffRoles = [
    {
      name: "Owner / Super Admin",
      displayName: "Owner / Super Admin",
      icon: Crown,
      color: "text-amber-500",
      desc: "Financial analytics, multi-store & global settings",
    },
    {
      name: "Operations & Menu Manager",
      displayName: "Operations & Menu Manager",
      icon: Store,
      color: "text-blue-500",
      desc: "Daily ops, food menus, pricing, promos & refunds",
    },
    {
      name: "Kitchen Staff / Chef",
      displayName: "Kitchen Staff / Chef",
      icon: ChefHat,
      color: "text-orange-500",
      desc: "Station / KDS live queue & cooking status",
    },
    {
      name: "Delivery Dispatcher & Rider",
      displayName: "Delivery Dispatcher & Rider",
      icon: Truck,
      color: "text-emerald-500",
      desc: "POS dispatch board, fleet & 3rd-party handoff",
    },
    {
      name: "Inventory & Warehouse Controller",
      displayName: "Inventory & Warehouse Controller",
      icon: Package,
      color: "text-rose-500",
      desc: "Central commissary, raw ingredients & supplier POs",
    },
  ];

  const customerRole = {
    name: "Customer / Storefront Client",
    displayName: "Customer / Storefront Client",
    icon: ShoppingBag,
    color: "text-purple-500",
    desc: "Public consumer: browse dishes & earn points (No Admin)",
  };

  const handleSelectRole = (newRole: string) => {
    if (onSwitchRole) {
      onSwitchRole(newRole);
    } else {
      login(activeEmail, activeName, activePhone, activeAddress, false, newRole);
    }
    setShowSavedToast(true);
    setTimeout(() => setShowSavedToast(false), 2500);
  };

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    if (updateUserProfile) {
      updateUserProfile({
        name: editName,
        email: editEmail,
        phone: editPhone,
        address: editAddress,
      });
    } else {
      login(editEmail, editName, editPhone, editAddress, false, activeRole);
    }
    setIsEditModalOpen(false);
    setShowSavedToast(true);
    setTimeout(() => setShowSavedToast(false), 3000);
  };

  return (
    <div className="relative" ref={containerRef}>
      {/* Interactive Trigger Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`flex items-center gap-2.5 p-1.5 sm:px-2.5 sm:py-1.5 rounded-2xl border transition-all cursor-pointer text-left ${isOpen
            ? "bg-emerald-50/80 border-emerald-300 ring-2 ring-emerald-500/20 shadow-xs"
            : "hover:bg-gray-100/80 border-gray-100 hover:border-gray-200"
          }`}
        title="Admin Profile & Account Settings"
        aria-label="User profile menu"
      >
        {/* Avatar with live status pulse */}
        <div className="relative w-8 h-8 rounded-full overflow-hidden bg-gray-100 shrink-0 border border-emerald-200/80 shadow-2xs">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=120&q=80"
            alt={displayName}
            className="w-full h-full object-cover"
          />
          {/* Live Online Badge Indicator */}
          <span className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-emerald-500 ring-2 ring-white" />
        </div>

        {/* Text information */}
        <div className="hidden sm:block text-left leading-tight">
          <div className="flex items-center gap-1.5">
            <span className="text-xs font-bold text-gray-900 truncate max-w-[130px]">
              {displayName}
            </span>
            <span className="text-[9px] font-black uppercase tracking-wider px-1.5 py-0.2 rounded bg-emerald-100 text-emerald-800 border border-emerald-200">
              Admin
            </span>
          </div>
          <div className="text-[10px] text-gray-400 truncate max-w-[140px] mt-0.5">
            {activeEmail}
          </div>
        </div>

        <ChevronDown
          className={`w-3.5 h-3.5 text-gray-400 transition-transform duration-200 hidden sm:block ${isOpen ? "rotate-180 text-emerald-600" : ""
            }`}
        />
      </button>

      {/* Floating Success Toast when Role or Info Changes */}
      {showSavedToast && (
        <div className="fixed top-20 right-4 sm:right-8 z-50 bg-slate-900 text-white text-xs px-4 py-2.5 rounded-2xl shadow-2xl border border-slate-700 flex items-center gap-2 animate-modalPop">
          <CheckCircle2 className="w-4 h-4 text-emerald-400" />
          <span>Admin profile updated successfully!</span>
        </div>
      )}

      {/* Interactive Profile Dropdown Popover */}
      {isOpen && (
        <div className="absolute right-0 mt-2.5 w-[310px] sm:w-[350px] bg-white rounded-2xl shadow-2xl border border-gray-100 z-50 flex flex-col overflow-hidden animate-modalPop">
          {/* User Hero Banner Header */}
          <div className="p-4 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white relative">
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-3">
                <div className="relative w-12 h-12 rounded-2xl overflow-hidden bg-slate-700 border-2 border-emerald-400 shadow-lg">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=160&q=80"
                    alt={displayName}
                    className="w-full h-full object-cover"
                  />
                  <span className="absolute bottom-1 right-1 w-2.5 h-2.5 rounded-full bg-emerald-400 ring-2 ring-slate-900" />
                </div>

                <div className="min-w-0">
                  <div className="flex items-center gap-1.5">
                    <h3 className="text-sm font-black text-white tracking-tight truncate">
                      {displayName}
                    </h3>
                  </div>
                  <div className="text-[11px] text-slate-300 truncate flex items-center gap-1 mt-0.5">
                    <Mail className="w-3 h-3 text-slate-400" />
                    <span>{activeEmail}</span>
                  </div>
                  <div className="inline-flex items-center gap-1 mt-1 px-2 py-0.5 rounded-md bg-emerald-500/20 text-emerald-300 text-[10px] font-bold border border-emerald-500/30">
                    <Crown className="w-3 h-3 text-amber-300" />
                    <span>{activeRole}</span>
                  </div>
                </div>
              </div>

              <button
                onClick={() => setIsOpen(false)}
                className="text-slate-400 hover:text-white p-1 rounded-lg transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Quick Details Chips */}
            <div className="mt-3 pt-2.5 border-t border-slate-700/60 grid grid-cols-2 gap-2 text-[10px] text-slate-400">
              <div className="flex items-center gap-1 truncate">
                <Phone className="w-3 h-3 text-emerald-400 shrink-0" />
                <span className="truncate">{activePhone}</span>
              </div>
              <div className="flex items-center gap-1 truncate">
                <MapPin className="w-3 h-3 text-teal-400 shrink-0" />
                <span className="truncate">{activeAddress}</span>
              </div>
            </div>
          </div>

          {/* Body: Role Switcher & Navigation Links */}
          <div className="p-3 space-y-3">
            {/* Quick Role Switcher */}
            <div>
              <div className="text-[10px] font-bold uppercase tracking-wider text-gray-400 px-2 mb-1.5 flex items-center justify-between">
                <span>Internal Operating Roles</span>
                <span className="text-[9px] text-emerald-600 font-semibold lowercase">
                  click to switch
                </span>
              </div>
              <div className="space-y-1">
                {staffRoles.map((r) => {
                  const Icon = r.icon;
                  const isActive =
                    activeRole === r.name ||
                    (r.name === "Owner / Super Admin" && activeRole === "Super Admin / Owner") ||
                    (r.name === "Operations & Menu Manager" && activeRole === "Store / Branch Manager") ||
                    (r.name === "Inventory & Warehouse Controller" && activeRole === "Inventory & Procurement Controller");
                  return (
                    <button
                      key={r.name}
                      onClick={() => handleSelectRole(r.name)}
                      className={`w-full flex items-center justify-between p-2 rounded-xl text-xs transition-all text-left cursor-pointer ${isActive
                          ? "bg-emerald-50 border border-emerald-200 text-emerald-900 font-bold shadow-2xs"
                          : "hover:bg-gray-50 border border-transparent text-gray-700"
                        }`}
                    >
                      <div className="flex items-center gap-2 min-w-0">
                        <div
                          className={`w-6 h-6 rounded-lg flex items-center justify-center shrink-0 ${isActive ? "bg-emerald-600 text-white" : "bg-gray-100 text-gray-500"
                            }`}
                        >
                          <Icon className="w-3.5 h-3.5" />
                        </div>
                        <div className="min-w-0">
                          <div className="text-xs truncate font-bold">{r.displayName || r.name}</div>
                          <div className="text-[10px] text-gray-400 font-normal truncate">
                            {r.desc}
                          </div>
                        </div>
                      </div>
                      {isActive && <Check className="w-4 h-4 text-emerald-600 shrink-0" />}
                    </button>
                  );
                })}
              </div>

              {/* Segregated Storefront Customer Link */}
              <div className="pt-2 mt-2 border-t border-gray-100">
                <div className="text-[10px] font-bold uppercase tracking-wider text-gray-400 px-2 mb-1 flex items-center justify-between">
                  <span>Storefront Client Tier</span>
                  <span className="text-[9px] text-purple-600 font-semibold lowercase">
                    non-admin
                  </span>
                </div>
                {(() => {
                  const Icon = customerRole.icon;
                  const isActive = activeRole === customerRole.name;
                  return (
                    <button
                      onClick={() => handleSelectRole(customerRole.name)}
                      className={`w-full flex items-center justify-between p-2 rounded-xl text-xs transition-all text-left cursor-pointer ${isActive
                          ? "bg-purple-50 border border-purple-200 text-purple-900 font-bold shadow-2xs"
                          : "hover:bg-gray-50 border border-transparent text-gray-700"
                        }`}
                    >
                      <div className="flex items-center gap-2 min-w-0">
                        <div
                          className={`w-6 h-6 rounded-lg flex items-center justify-center shrink-0 ${isActive ? "bg-purple-600 text-white" : "bg-purple-50 text-purple-600"
                            }`}
                        >
                          <Icon className="w-3.5 h-3.5" />
                        </div>
                        <div className="min-w-0">
                          <div className="text-xs truncate font-bold">{customerRole.displayName || customerRole.name}</div>
                          <div className="text-[10px] text-gray-400 font-normal truncate">
                            {customerRole.desc}
                          </div>
                        </div>
                      </div>
                      {isActive && <Check className="w-4 h-4 text-purple-600 shrink-0" />}
                    </button>
                  );
                })()}
              </div>
            </div>

            {/* Theme & Appearance Switcher */}
            <div className="flex items-center justify-between p-2 rounded-xl bg-gray-50 border border-gray-100 text-xs">
              <div className="flex items-center gap-2">
                {theme === "dark" ? (
                  <Moon className="w-3.5 h-3.5 text-emerald-400" />
                ) : (
                  <Sun className="w-3.5 h-3.5 text-amber-500" />
                )}
                <span className="font-semibold text-gray-700">Appearance</span>
              </div>
              <div className="flex items-center bg-gray-200/80 p-0.5 rounded-lg">
                <button
                  type="button"
                  onClick={() => setTheme("light")}
                  className={`px-2 py-0.5 text-[11px] font-bold rounded-md transition-all cursor-pointer ${theme === "light"
                      ? "bg-white text-gray-900 shadow-2xs"
                      : "text-gray-500 hover:text-gray-900"
                    }`}
                >
                  White
                </button>
                <button
                  type="button"
                  onClick={() => setTheme("dark")}
                  className={`px-2 py-0.5 text-[11px] font-bold rounded-md transition-all cursor-pointer ${theme === "dark"
                      ? "bg-slate-900 text-white shadow-2xs"
                      : "text-gray-500 hover:text-gray-900"
                    }`}
                >
                  Dark
                </button>
              </div>
            </div>

            {/* Quick Navigation Items */}
            <div className="border-t border-gray-100 pt-2 space-y-0.5">
              <button
                onClick={() => {
                  setIsEditModalOpen(true);
                  setIsOpen(false);
                }}
                className="w-full flex items-center gap-2.5 px-3 py-2 text-xs text-gray-700 hover:text-emerald-700 hover:bg-emerald-50/70 rounded-xl transition-colors cursor-pointer text-left font-medium"
              >
                <Edit3 className="w-3.5 h-3.5 text-emerald-600" />
                <span>Edit Admin Info &amp; Avatar</span>
              </button>

              <button
                onClick={() => {
                  if (onNavigateTab) onNavigateTab("roles");
                  setIsOpen(false);
                }}
                className="w-full flex items-center gap-2.5 px-3 py-2 text-xs text-gray-700 hover:text-emerald-700 hover:bg-emerald-50/70 rounded-xl transition-colors cursor-pointer text-left font-medium"
              >
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                <span>Role</span>
              </button>

              <button
                onClick={() => {
                  if (onNavigateTab) onNavigateTab("analytics");
                  setIsOpen(false);
                }}
                className="w-full flex items-center gap-2.5 px-3 py-2 text-xs text-gray-700 hover:text-emerald-700 hover:bg-emerald-50/70 rounded-xl transition-colors cursor-pointer text-left font-medium"
              >
                <BarChart3 className="w-3.5 h-3.5 text-gray-500" />
                <span>Executive Analytics &amp; Reports</span>
              </button>

              <button
                onClick={() => {
                  if (onNavigateTab) onNavigateTab("settings");
                  setIsOpen(false);
                }}
                className="w-full flex items-center gap-2.5 px-3 py-2 text-xs text-gray-700 hover:text-emerald-700 hover:bg-emerald-50/70 rounded-xl transition-colors cursor-pointer text-left font-medium"
              >
                <Settings className="w-3.5 h-3.5 text-emerald-600" />
                <span>Restaurant &amp; Terminal Settings</span>
              </button>

              <button
                onClick={() => {
                  if (onNavigateTab) onNavigateTab("history");
                  setIsOpen(false);
                }}
                className="w-full flex items-center gap-2.5 px-3 py-2 text-xs text-gray-700 hover:text-emerald-700 hover:bg-emerald-50/70 rounded-xl transition-colors cursor-pointer text-left font-medium"
              >
                <History className="w-3.5 h-3.5 text-emerald-600" />
                <span>Audit History (Orders, Pot, Inventory, Services)</span>
              </button>

              <Link
                href="/"
                target="_blank"
                className="w-full flex items-center justify-between px-3 py-2 text-xs text-gray-700 hover:text-emerald-700 hover:bg-emerald-50/70 rounded-xl transition-colors font-medium"
              >
                <div className="flex items-center gap-2.5">
                  <Store className="w-3.5 h-3.5 text-emerald-600" />
                  <span>Customer Storefront</span>
                </div>
                <span className="text-[10px] text-gray-400">View Live ↗</span>
              </Link>
            </div>

            {/* Logout Button */}
            <div className="border-t border-gray-100 pt-2">
              <button
                onClick={() => {
                  setIsOpen(false);
                  onLogout();
                }}
                className="w-full flex items-center gap-2.5 px-3 py-2 text-xs font-bold text-rose-600 hover:bg-rose-50 rounded-xl transition-colors cursor-pointer text-left"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span>Sign Out of Terminal</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Edit Admin Profile Modal */}
      {isEditModalOpen && (
        <div
          onClick={(e) => {
            if (e.target === e.currentTarget) setIsEditModalOpen(false);
          }}
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 animate-fadeIn overscroll-contain overflow-y-auto"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md bg-white rounded-3xl p-6 border border-gray-100 shadow-2xl animate-modalPop overscroll-contain my-auto"
          >
            <div className="flex items-center justify-between pb-3 border-b border-gray-100">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center">
                  <Edit3 className="w-4 h-4" />
                </div>
                <h3 className="text-sm font-bold text-gray-900">
                  Edit Admin Profile Details
                </h3>
              </div>
              <button
                onClick={() => setIsEditModalOpen(false)}
                className="p-1 text-gray-400 hover:text-gray-700 rounded-lg cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSaveProfile} className="mt-4 space-y-3.5 text-xs">
              <div>
                <label className="block text-[11px] font-bold text-gray-600 mb-1">
                  Full Name / Admin Title
                </label>
                <input
                  type="text"
                  value={editName}
                  onChange={(e) => setEditName(e.target.value)}
                  placeholder="e.g. Sarah Connor (Super Admin)"
                  className="w-full px-3 py-2 border border-gray-200 rounded-xl focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 outline-none text-gray-800"
                  required
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-gray-600 mb-1">
                  Admin Email Address
                </label>
                <input
                  type="email"
                  value={editEmail}
                  onChange={(e) => setEditEmail(e.target.value)}
                  placeholder="admin@tastybyte.com"
                  className="w-full px-3 py-2 border border-gray-200 rounded-xl focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 outline-none text-gray-800"
                  required
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-gray-600 mb-1">
                  Direct Phone Number
                </label>
                <input
                  type="tel"
                  value={editPhone}
                  onChange={(e) => setEditPhone(e.target.value)}
                  placeholder="+855 12 888 999"
                  className="w-full px-3 py-2 border border-gray-200 rounded-xl focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 outline-none text-gray-800"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-gray-600 mb-1">
                  Headquarters Location
                </label>
                <input
                  type="text"
                  value={editAddress}
                  onChange={(e) => setEditAddress(e.target.value)}
                  placeholder="Operations HQ, Phnom Penh"
                  className="w-full px-3 py-2 border border-gray-200 rounded-xl focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 outline-none text-gray-800"
                />
              </div>

              <div className="pt-2 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsEditModalOpen(false)}
                  className="px-4 py-2 rounded-xl text-gray-500 hover:bg-gray-100 font-semibold cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold shadow-md shadow-emerald-950/20 cursor-pointer"
                >
                  Save Profile
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
