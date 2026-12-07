"use client";

import React from "react";
import Link from "next/link";
import {
  LayoutDashboard,
  UtensilsCrossed,
  ShoppingBag,
  Users,
  BarChart3,
  FileText,
  Settings,
  ChevronRight,
  PanelLeftClose,
  PanelLeftOpen,
  ChefHat,
  ShieldCheck,
  Store,
  History,
  Layers,
  Package,
  Boxes,
} from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import { useLanguage } from "../../context/LanguageContext";
import { getRoleConfig } from "../rolePermissionsData";

export type AdminTab =
  | "dashboard"
  | "pos"
  | "dishes"
  | "categories"
  | "product"
  | "orders"
  | "history"
  | "customers"
  | "analytics"
  | "station"
  | "reports"
  | "roles"
  | "settings";

export type ReportType = "sales" | "orders" | "inventory" | "customers";

interface AdminSidebarProps {
  activeTab: AdminTab;
  setActiveTab: (tab: AdminTab) => void;
  isOpen: boolean;
  onClose: () => void;
  isCollapsed?: boolean;
  onToggleCollapse?: () => void;
  dishesCount?: number;
  categoriesCount?: number;
  productsCount?: number;
  ordersCount?: number;
  customersCount?: number;
  activeReportSubTab?: ReportType;
  setActiveReportSubTab?: (subTab: ReportType) => void;
}

export default function AdminSidebar({
  activeTab,
  setActiveTab,
  isOpen,
  onClose,
  isCollapsed = false,
  onToggleCollapse,
  dishesCount = 6,
  categoriesCount = 8,
  productsCount = 128,
  ordersCount = 2,
  customersCount = 7,
}: AdminSidebarProps) {
  const { user } = useAuth();
  const { t, isKhmer } = useLanguage();

  const userRole = user?.role || "Owner / Super Admin";
  const activeRoleConfig = getRoleConfig(userRole);

  const isTabAllowed = (tabId: string) => {
    return activeRoleConfig.permissions.allowedTabs.includes(tabId);
  };

  const handleTabClick = (tabId: AdminTab) => {
    if (!isTabAllowed(tabId)) return;
    setActiveTab(tabId);
    if (typeof window !== "undefined" && window.innerWidth < 1024) {
      onClose();
    }
  };

  const menuItems = [
    {
      id: "dishes" as AdminTab,
      label: t("admin.dishes", "Dishes"),
      icon: UtensilsCrossed,
      badge: dishesCount.toString(),
      hasChevron: false,
    },
    {
      id: "categories" as AdminTab,
      label: t("admin.categories", "Categories"),
      icon: Layers,
      badge: categoriesCount.toString(),
      hasChevron: false,
    },
    {
      id: "orders" as AdminTab,
      label: t("admin.order", "Orders"),
      icon: ShoppingBag,
      badge: ordersCount.toString(),
      hasChevron: false,
    },
    {
      id: "station" as AdminTab,
      label: t("admin.kitchen", "Kitchen"),
      icon: ChefHat,
      badge: isKhmer ? "៣ ផ្ទាល់" : "3 live",
      hasChevron: false,
    },
    {
      id: "product" as AdminTab,
      label: t("admin.inventory", "Inventory"),
      icon: Boxes,
      badge: productsCount.toString(),
      hasChevron: false,
    },
    {
      id: "pos" as AdminTab,
      label: t("admin.pos", "Point of Sale"),
      icon: Store,
      badge: isKhmer ? "ផ្ទាល់" : "LIVE",
      hasChevron: false,
    },
    {
      id: "customers" as AdminTab,
      label: t("admin.customer", "Customers"),
      icon: Users,
      badge: customersCount ? customersCount.toString() : null,
      hasChevron: false,
    },
    {
      id: "analytics" as AdminTab,
      label: t("admin.analytics", "Analytics"),
      icon: BarChart3,
      badge: "TOP 5",
      hasChevron: false,
    },
  ];

  const accountItems = [
    {
      id: "roles" as AdminTab,
      label: t("admin.role", "Roles & Permissions"),
      icon: ShieldCheck,
      badge: "8",
    },
    {
      id: "reports" as AdminTab,
      label: t("admin.report", "Report"),
      icon: FileText,
      badge: "4",
    },
    {
      id: "history" as AdminTab,
      label: t("admin.history", "History"),
      icon: History,
      badge: isKhmer ? "ផ្ទាល់" : "LIVE",
    },
    {
      id: "settings" as AdminTab,
      label: t("admin.setting", "Setting"),
      icon: Settings,
      badge: null,
    },
  ];

  const visibleMenuItems = menuItems.filter((item) => isTabAllowed(item.id));
  const visibleAccountItems = accountItems.filter((item) => isTabAllowed(item.id));

  const handleCollapseToggle = () => {
    if (typeof window !== "undefined" && window.innerWidth < 1024) {
      onClose();
    } else {
      if (onToggleCollapse) onToggleCollapse();
    }
  };

  return (
    <>
      {/* Mobile Backdrop */}
      {isOpen && (
        <div
          onClick={onClose}
          className="fixed inset-0 z-40 bg-slate-900/40 backdrop-blur-xs lg:hidden"
        />
      )}

      {/* Main Sidebar */}
      <aside
        className={`fixed top-0 bottom-0 left-0 z-50 bg-white dark:bg-slate-900 flex flex-col transition-all duration-300 ease-in-out border-r border-gray-100 dark:border-slate-800 ${
          isCollapsed ? "lg:w-[68px]" : "lg:w-60"
        } w-60 ${
          isOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        }`}
      >
        {/* ── Scrollable body ── */}
        <div
          className={`flex-1 overflow-y-auto no-scrollbar flex flex-col gap-6 transition-all duration-300 ${
            isCollapsed ? "px-2 py-5" : "px-3 py-5"
          }`}
        >
          {/* Logo + Collapse */}
          {isCollapsed ? (
            <div className="flex flex-col items-center gap-3">
              <Link
                href="/admin"
                onClick={() => setActiveTab("dashboard")}
                className="w-9 h-9 rounded-xl bg-emerald-600 flex items-center justify-center text-white shadow-sm hover:scale-105 transition-transform"
                title="TastyByte"
              >
                <ChefHat className="w-4.5 h-4.5 text-white" />
              </Link>
              <button
                onClick={handleCollapseToggle}
                className="w-8 h-8 rounded-lg bg-gray-50 dark:bg-slate-800 hover:bg-emerald-50 text-gray-400 hover:text-emerald-600 border border-gray-200 dark:border-slate-700 flex items-center justify-center transition-all cursor-pointer"
                title="Expand sidebar"
              >
                <PanelLeftOpen className="w-3.5 h-3.5" />
              </button>
            </div>
          ) : (
            <div className="flex items-center justify-between pl-1 pr-0.5">
              <Link
                href="/admin"
                onClick={() => setActiveTab("dashboard")}
                className="flex items-center gap-2.5 group"
              >
                <div className="w-8 h-8 rounded-xl bg-emerald-600 flex items-center justify-center text-white shadow-sm group-hover:scale-105 transition-transform shrink-0">
                  <ChefHat className="w-4 h-4 text-white" />
                </div>
                <span className="text-[17px] font-black text-emerald-600 dark:text-emerald-400 leading-none tracking-tight">
                  TastyByte
                </span>
              </Link>
              <button
                onClick={handleCollapseToggle}
                className="p-1.5 rounded-lg text-gray-300 hover:text-gray-600 dark:hover:text-slate-300 hover:bg-gray-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
                title="Collapse sidebar"
              >
                <PanelLeftClose className="w-3.5 h-3.5" />
              </button>
            </div>
          )}

          {/* ── Dashboard standalone ── */}
          {isTabAllowed("dashboard") && (
            isCollapsed ? (
              <div className="relative group flex justify-center">
                <button
                  onClick={() => handleTabClick("dashboard")}
                  className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-150 cursor-pointer ${
                    activeTab === "dashboard"
                      ? "bg-emerald-600 text-white shadow-sm"
                      : "text-gray-500 hover:bg-gray-100 dark:hover:bg-slate-800 hover:text-gray-900 dark:hover:text-white"
                  }`}
                  title={t("admin.dashboard", "Dashboard")}
                >
                  <LayoutDashboard className="w-4.5 h-4.5" />
                </button>
                <div className="absolute left-full ml-2.5 top-1/2 -translate-y-1/2 px-2.5 py-1.5 bg-slate-900 text-white text-xs font-semibold rounded-lg shadow-xl whitespace-nowrap opacity-0 pointer-events-none group-hover:opacity-100 transition-opacity z-50">
                  {t("admin.dashboard", "Dashboard")}
                  <div className="absolute right-full top-1/2 -translate-y-1/2 border-4 border-transparent border-r-slate-900" />
                </div>
              </div>
            ) : (
              <button
                onClick={() => handleTabClick("dashboard")}
                className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-[13px] font-semibold transition-all duration-150 cursor-pointer select-none touch-manipulation active:scale-[0.98] ${
                  activeTab === "dashboard"
                    ? "bg-emerald-600 text-white shadow-sm"
                    : "text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white"
                }`}
              >
                <div className="flex items-center gap-3">
                  <LayoutDashboard className="w-4 h-4 shrink-0" />
                  <span>{t("admin.dashboard", "Dashboard")}</span>
                </div>
                <ChevronRight className={`w-3.5 h-3.5 shrink-0 ${activeTab === "dashboard" ? "text-white/70" : "text-gray-300"}`} />
              </button>
            )
          )}

          {/* ── OPERATIONS section ── */}
          {visibleMenuItems.length > 0 && (
            <div className="flex flex-col gap-0.5">
              {!isCollapsed && (
                <div className="flex items-center gap-2 px-2 mb-1">
                  <div className="h-px flex-1 bg-gray-100 dark:bg-slate-800" />
                  <span className="text-[10px] font-bold text-gray-400 dark:text-slate-500 uppercase tracking-widest whitespace-nowrap">
                    {t("admin.operations", "Operations")}
                  </span>
                  <div className="h-px flex-1 bg-gray-100 dark:bg-slate-800" />
                </div>
              )}
              {isCollapsed && <div className="w-5 h-px bg-gray-200 dark:bg-slate-700 mx-auto mb-1" />}

              {visibleMenuItems.map((item) => {
                const Icon = item.icon;
                const isActive = activeTab === item.id;
                const badgeIsLive = item.badge === "LIVE" || item.badge === "3 live";
                const badgeIsBlue = item.badge === "TOP 5";

                if (isCollapsed) {
                  return (
                    <div key={item.id} className="relative group flex justify-center">
                      <button
                        onClick={() => handleTabClick(item.id)}
                        className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-150 cursor-pointer relative ${
                          isActive
                            ? "bg-emerald-600 text-white shadow-sm"
                            : "text-gray-500 dark:text-slate-400 hover:bg-gray-100 dark:hover:bg-slate-800 hover:text-gray-900 dark:hover:text-white"
                        }`}
                        title={item.label}
                      >
                        <Icon className="w-4 h-4" />
                        {item.badge && (
                          <span className={`absolute -top-1 -right-1 min-w-[16px] h-4 px-0.5 rounded-full flex items-center justify-center text-[8px] font-black border border-white dark:border-slate-900 ${
                            isActive ? "bg-white text-emerald-600" : badgeIsLive ? "bg-emerald-500 text-white" : badgeIsBlue ? "bg-blue-500 text-white" : "bg-emerald-600 text-white"
                          }`}>
                            {item.badge}
                          </span>
                        )}
                      </button>
                      <div className="absolute left-full ml-2.5 top-1/2 -translate-y-1/2 px-2.5 py-1.5 bg-slate-900 text-white text-xs font-semibold rounded-lg shadow-xl whitespace-nowrap opacity-0 pointer-events-none group-hover:opacity-100 transition-opacity z-50">
                        {item.label}
                        <div className="absolute right-full top-1/2 -translate-y-1/2 border-4 border-transparent border-r-slate-900" />
                      </div>
                    </div>
                  );
                }

                return (
                  <button
                    key={item.id}
                    onClick={() => handleTabClick(item.id)}
                    className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-[13px] font-medium transition-all duration-150 cursor-pointer select-none touch-manipulation active:scale-[0.98] ${
                      isActive
                        ? "bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 font-semibold"
                        : "text-slate-500 dark:text-slate-400 hover:bg-gray-50 dark:hover:bg-slate-800 hover:text-slate-800 dark:hover:text-white"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <Icon className={`w-4 h-4 shrink-0 ${isActive ? "text-emerald-600 dark:text-emerald-400" : ""}`} />
                      <span>{item.label}</span>
                    </div>
                    {item.badge && (
                      <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded-md ${
                        isActive
                          ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-900 dark:text-emerald-300"
                          : badgeIsLive
                          ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-400"
                          : badgeIsBlue
                          ? "bg-blue-50 text-blue-600 dark:bg-blue-950 dark:text-blue-400"
                          : "bg-gray-100 text-gray-500 dark:bg-slate-800 dark:text-slate-400"
                      }`}>
                        {item.badge}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          )}

          {/* ── MANAGEMENT section ── */}
          {visibleAccountItems.length > 0 && (
            <div className="flex flex-col gap-0.5">
              {!isCollapsed && (
                <div className="flex items-center gap-2 px-2 mb-1">
                  <div className="h-px flex-1 bg-gray-100 dark:bg-slate-800" />
                  <span className="text-[10px] font-bold text-gray-400 dark:text-slate-500 uppercase tracking-widest whitespace-nowrap">
                    {t("admin.management", "Management")}
                  </span>
                  <div className="h-px flex-1 bg-gray-100 dark:bg-slate-800" />
                </div>
              )}
              {isCollapsed && <div className="w-5 h-px bg-gray-200 dark:bg-slate-700 mx-auto mb-1" />}

              {visibleAccountItems.map((item) => {
                const Icon = item.icon;
                const isActive = activeTab === item.id;
                const badgeIsLive = item.badge === "LIVE";

                if (isCollapsed) {
                  return (
                    <div key={item.id} className="relative group flex justify-center">
                      <button
                        onClick={() => handleTabClick(item.id)}
                        className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-150 cursor-pointer relative ${
                          isActive
                            ? "bg-emerald-600 text-white shadow-sm"
                            : "text-gray-500 dark:text-slate-400 hover:bg-gray-100 dark:hover:bg-slate-800 hover:text-gray-900 dark:hover:text-white"
                        }`}
                        title={item.label}
                      >
                        <Icon className="w-4 h-4" />
                        {item.badge && (
                          <span className={`absolute -top-1 -right-1 min-w-[16px] h-4 px-0.5 rounded-full flex items-center justify-center text-[8px] font-black border border-white dark:border-slate-900 ${
                            isActive ? "bg-white text-emerald-600" : badgeIsLive ? "bg-emerald-500 text-white" : "bg-emerald-600 text-white"
                          }`}>
                            {item.badge}
                          </span>
                        )}
                      </button>
                      <div className="absolute left-full ml-2.5 top-1/2 -translate-y-1/2 px-2.5 py-1.5 bg-slate-900 text-white text-xs font-semibold rounded-lg shadow-xl whitespace-nowrap opacity-0 pointer-events-none group-hover:opacity-100 transition-opacity z-50">
                        {item.label}
                        <div className="absolute right-full top-1/2 -translate-y-1/2 border-4 border-transparent border-r-slate-900" />
                      </div>
                    </div>
                  );
                }

                return (
                  <button
                    key={item.id}
                    onClick={() => handleTabClick(item.id)}
                    className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-[13px] font-medium transition-all duration-150 cursor-pointer select-none touch-manipulation active:scale-[0.98] ${
                      isActive
                        ? "bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 font-semibold"
                        : "text-slate-500 dark:text-slate-400 hover:bg-gray-50 dark:hover:bg-slate-800 hover:text-slate-800 dark:hover:text-white"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <Icon className={`w-4 h-4 shrink-0 ${isActive ? "text-emerald-600 dark:text-emerald-400" : ""}`} />
                      <span>{item.label}</span>
                    </div>
                    {item.badge && (
                      <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded-md ${
                        isActive
                          ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-900 dark:text-emerald-300"
                          : badgeIsLive
                          ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-400"
                          : "bg-gray-100 text-gray-500 dark:bg-slate-800 dark:text-slate-400"
                      }`}>
                        {item.badge}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </aside>
    </>
  );
}
