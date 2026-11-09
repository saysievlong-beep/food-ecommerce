"use client";

import React from "react";
import Link from "next/link";
import {
  LayoutDashboard,
  UtensilsCrossed,
  ShoppingBag,
  Users,
  BarChart3,
  Radio,
  FileText,
  Settings,
  ChevronRight,
  PanelLeftClose,
  PanelLeftOpen,
  Sparkles,
  ChefHat,
  ShieldCheck,
  Store,
  History,
  Layers,
  Package,
} from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";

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
  activeReportSubTab = "sales",
  setActiveReportSubTab,
}: AdminSidebarProps) {
  const { t } = useLanguage();

  const menuItems = [
    {
      id: "dashboard" as AdminTab,
      label: t("admin.dashboard", "Dashboard"),
      icon: LayoutDashboard,
      badge: null,
      hasChevron: true,
    },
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
      id: "product" as AdminTab,
      label: t("admin.product", "Product"),
      icon: Package,
      badge: productsCount.toString(),
      hasChevron: false,
    },
    {
      id: "orders" as AdminTab,
      label: t("admin.order", "Order"),
      icon: ShoppingBag,
      badge: ordersCount.toString(),
      hasChevron: false,
    },
    {
      id: "pos" as AdminTab,
      label: t("admin.pos", "Point of Sale"),
      icon: Store,
      badge: "LIVE",
      hasChevron: false,
    },
    {
      id: "customers" as AdminTab,
      label: t("admin.customer", "Customer"),
      icon: Users,
      badge: null,
      hasChevron: false,
    },
    {
      id: "analytics" as AdminTab,
      label: t("admin.analytics", "Analytics"),
      icon: BarChart3,
      badge: null,
      hasChevron: false,
    },
    {
      id: "station" as AdminTab,
      label: t("admin.station", "Station"),
      icon: Radio,
      badge: null,
      hasChevron: false,
    },
  ];

  const accountItems = [
    {
      id: "roles" as AdminTab,
      label: t("admin.role", "Role"),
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
      id: "settings" as AdminTab,
      label: t("admin.setting", "Setting"),
      icon: Settings,
      badge: null,
    },
    {
      id: "history" as AdminTab,
      label: t("admin.history", "History"),
      icon: History,
      badge: "LIVE",
    },
  ];

  const handleCollapseToggle = () => {
    if (typeof window !== "undefined" && window.innerWidth < 1024) {
      // Mobile drawer: close/hide
      onClose();
    } else {
      // Desktop: toggle compact icon rail vs full expanded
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
        className={`fixed top-0 bottom-0 left-0 z-50 bg-white text-gray-700 flex flex-col justify-between transition-all duration-300 ease-in-out border-r border-gray-100 ${
          isCollapsed ? "lg:w-20" : "lg:w-64"
        } w-64 ${
          isOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        }`}
      >
        <div
          className={`flex-1 overflow-y-auto no-scrollbar space-y-6 transition-all duration-300 ${
            isCollapsed ? "px-2.5 py-4" : "px-4 py-5"
          }`}
        >
          {/* Logo & Collapse Header */}
          {isCollapsed ? (
            /* Collapsed / Mini Sidebar Header */
            <div className="flex flex-col items-center gap-3 pb-2 border-b border-gray-100">
              <Link
                href="/admin"
                onClick={() => setActiveTab("dashboard")}
                className="w-10 h-10 rounded-full bg-emerald-600 flex items-center justify-center text-white shadow-md hover:scale-105 transition-transform"
                title="TastyByte Dashboard"
              >
                <ChefHat className="w-5 h-5 text-white" />
              </Link>

              {/* Symbol at this place: Touching it expands / displays the full sidebar */}
              <button
                onClick={handleCollapseToggle}
                className="w-9 h-9 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-600 border border-emerald-200/80 flex items-center justify-center transition-all cursor-pointer shadow-xs hover:scale-105 active:scale-95"
                title="Display Full Sidebar"
              >
                <PanelLeftOpen className="w-4 h-4" />
              </button>
            </div>
          ) : (
            /* Expanded Full Sidebar Header */
            <div className="flex items-center justify-between px-2">
              <Link
                href="/admin"
                onClick={() => setActiveTab("dashboard")}
                className="flex items-center gap-2 group"
              >
                {/* TastyByte Brand Mascot Logo */}
                <div className="flex items-center gap-1.5">
                  <div className="w-9 h-9 rounded-full bg-emerald-600 flex items-center justify-center text-white shadow-sm group-hover:scale-105 transition-transform">
                    <ChefHat className="w-5 h-5 text-white" />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-xl font-black text-emerald-600 leading-none tracking-tight">
                      TastyByte
                    </span>
                  </div>
                </div>
              </Link>

              {/* Symbol at this place: Touching it hides / collapses the sidebar */}
              <button
                onClick={handleCollapseToggle}
                className="text-gray-400 hover:text-gray-700 p-1.5 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer"
                title="Hide / Collapse Sidebar"
              >
                <PanelLeftClose className="w-4 h-4" />
              </button>
            </div>
          )}

          {/* Section: MENU */}
          <div className="space-y-1">
            {!isCollapsed ? (
              <div className="flex items-center justify-between px-3 py-1 text-[11px] font-bold text-gray-400 uppercase tracking-wider">
                <span>{t("admin.menu", "MENU")}</span>
                <span className="text-[10px] text-gray-300 font-medium">{menuItems.length} {t("admin.items", "items")}</span>
              </div>
            ) : (
              <div className="w-6 h-px bg-gray-200 mx-auto my-2" />
            )}

            {menuItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;

              if (isCollapsed) {
                // Collapsed Mini Icon with Tooltip
                return (
                  <div key={item.id} className="relative group flex justify-center py-0.5">
                    <button
                      onClick={() => {
                        setActiveTab(item.id);
                        if (typeof window !== "undefined" && window.innerWidth < 1024) onClose();
                      }}
                      className={`w-11 h-11 rounded-xl flex items-center justify-center transition-all duration-150 cursor-pointer relative ${
                        isActive
                          ? "bg-[#05a363] text-white shadow-md font-bold scale-102"
                          : "text-gray-500 hover:bg-gray-100 hover:text-gray-900"
                      }`}
                      title={item.label}
                    >
                      <Icon className={`w-5 h-5 ${isActive ? "text-white" : "text-gray-500"}`} />

                      {item.badge && (
                        <span
                          className={`absolute -top-1 -right-1 min-w-[17px] h-[17px] px-1 rounded-full flex items-center justify-center text-[9px] font-black border-2 border-white shadow-xs ${
                            isActive
                              ? "bg-white text-[#05a363]"
                              : item.badge === "LIVE"
                              ? "bg-emerald-500 text-white"
                              : "bg-emerald-600 text-white"
                          }`}
                        >
                          {item.badge}
                        </span>
                      )}
                    </button>

                    {/* Popover Tooltip */}
                    <div className="absolute left-full ml-3 top-1/2 -translate-y-1/2 px-2.5 py-1.5 bg-slate-900 text-white text-xs font-semibold rounded-lg shadow-xl whitespace-nowrap opacity-0 pointer-events-none group-hover:opacity-100 group-hover:pointer-events-auto transition-opacity duration-150 z-50 flex items-center gap-2">
                      <span>{item.label}</span>
                      {item.badge && (
                        <span className="px-1.5 py-0.2 rounded-md bg-emerald-500 text-white text-[10px] font-bold">
                          {item.badge}
                        </span>
                      )}
                      <div className="absolute right-full top-1/2 -translate-y-1/2 border-4 border-transparent border-r-slate-900" />
                    </div>
                  </div>
                );
              }

              // Expanded Full Item
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    setActiveTab(item.id);
                    if (typeof window !== "undefined" && window.innerWidth < 1024) onClose();
                  }}
                  className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all duration-150 cursor-pointer select-none touch-manipulation active:scale-[0.98] ${
                    isActive
                      ? "bg-gradient-to-r from-emerald-600 to-teal-600 text-white shadow-sm font-bold shadow-emerald-950/20"
                      : "text-slate-600 hover:bg-slate-100/80 hover:text-slate-900"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <Icon
                      className={`w-4 h-4 transition-transform group-hover:scale-105 ${
                        isActive ? "text-white" : "text-slate-400"
                      }`}
                    />
                    <span>{item.label}</span>
                  </div>

                  <div className="flex items-center gap-1.5">
                    {item.badge && (
                      <span
                        className={`min-w-[18px] h-[18px] px-1.5 rounded-full flex items-center justify-center text-[10px] font-black ${
                          isActive
                            ? "bg-white text-emerald-700 shadow-2xs"
                            : item.badge === "LIVE"
                            ? "bg-emerald-500 text-white shadow-2xs"
                            : "bg-emerald-100 text-emerald-800"
                        }`}
                      >
                        {item.badge}
                      </span>
                    )}

                    {item.hasChevron && (
                      <ChevronRight
                        className={`w-4 h-4 transition-transform ${
                          isActive ? "text-white/80" : "text-slate-400"
                        }`}
                      />
                    )}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Section: ACCOUNT */}
          <div className="space-y-1">
            {!isCollapsed ? (
              <div className="px-3 py-1 text-[11px] font-bold text-gray-400 uppercase tracking-wider">
                {t("admin.account", "ACCOUNT")}
              </div>
            ) : (
              <div className="w-6 h-px bg-gray-200 mx-auto my-2" />
            )}

            {accountItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              const isReports = item.id === "reports";

              if (isCollapsed) {
                // Collapsed Mini Icon with Tooltip
                return (
                  <div key={item.id} className="relative group flex justify-center py-0.5">
                    <button
                      onClick={() => {
                        setActiveTab(item.id);
                        if (typeof window !== "undefined" && window.innerWidth < 1024) onClose();
                      }}
                      className={`w-11 h-11 rounded-xl flex items-center justify-center transition-all duration-150 cursor-pointer relative ${
                        isActive
                          ? "bg-[#05a363] text-white shadow-md font-bold scale-102"
                          : "text-gray-500 hover:bg-gray-100 hover:text-gray-900"
                      }`}
                      title={item.label}
                    >
                      <Icon className={`w-5 h-5 ${isActive ? "text-white" : "text-gray-500"}`} />

                      {item.badge && (
                        <span
                          className={`absolute -top-1 -right-1 min-w-[17px] h-[17px] px-1 rounded-full flex items-center justify-center text-[9px] font-black border-2 border-white shadow-xs ${
                            isActive
                              ? "bg-white text-[#05a363]"
                              : "bg-emerald-600 text-white"
                          }`}
                        >
                          {item.badge}
                        </span>
                      )}
                    </button>

                    {/* Popover Tooltip */}
                    <div className="absolute left-full ml-3 top-1/2 -translate-y-1/2 px-2.5 py-1.5 bg-slate-900 text-white text-xs font-semibold rounded-lg shadow-xl whitespace-nowrap opacity-0 pointer-events-none group-hover:opacity-100 group-hover:pointer-events-auto transition-opacity duration-150 z-50 flex items-center gap-2">
                      <span>{item.label}</span>
                      {item.badge && (
                        <span className="px-1.5 py-0.2 rounded-md bg-emerald-500 text-white text-[10px] font-bold">
                          {item.badge}
                        </span>
                      )}
                      <div className="absolute right-full top-1/2 -translate-y-1/2 border-4 border-transparent border-r-slate-900" />
                    </div>
                  </div>
                );
              }

              // Expanded Full Item
              return (
                <div key={item.id} className="space-y-1">
                  <button
                    onClick={() => {
                      setActiveTab(item.id);
                      if (item.id !== "reports" && typeof window !== "undefined" && window.innerWidth < 1024) {
                        onClose();
                      }
                    }}
                    className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all duration-150 cursor-pointer select-none touch-manipulation active:scale-[0.98] ${
                      isActive
                        ? "bg-gradient-to-r from-emerald-600 to-teal-600 text-white shadow-sm font-bold shadow-emerald-950/20"
                        : "text-slate-600 hover:bg-slate-100/80 hover:text-slate-900"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <Icon
                        className={`w-4 h-4 transition-transform group-hover:scale-105 ${
                          isActive ? "text-white" : "text-slate-400"
                        }`}
                      />
                      <span>{item.label}</span>
                    </div>

                    {item.badge && (
                      <span
                        className={`min-w-[18px] h-[18px] px-1.5 rounded-full flex items-center justify-center text-[10px] font-black ${
                          isActive
                            ? "bg-white text-emerald-700 shadow-2xs"
                            : item.badge === "LIVE"
                            ? "bg-emerald-500 text-white shadow-2xs"
                            : "bg-emerald-100 text-emerald-800"
                        }`}
                      >
                        {item.badge}
                      </span>
                    )}
                  </button>

                  {/* Sub-menu when reports tab is active */}
                  {isReports && isActive && (
                    <div className="pl-4 pr-1 py-1 space-y-0.5 border-l-2 border-emerald-200 ml-4 my-1">
                      {[
                        { id: "sales" as ReportType, label: t("admin.sales_revenue", "Sales & Revenue") },
                        { id: "orders" as ReportType, label: t("admin.order_management", "Order Management") },
                        { id: "inventory" as ReportType, label: t("admin.product_inventory", "Product & Inventory") },
                        { id: "customers" as ReportType, label: t("admin.customer_insights", "Customer Insights") },
                      ].map((sub) => {
                        const isSubActive = activeReportSubTab === sub.id;
                        return (
                          <button
                            key={sub.id}
                            onClick={(e) => {
                              e.stopPropagation();
                              setActiveTab("reports");
                              if (setActiveReportSubTab) setActiveReportSubTab(sub.id);
                              if (typeof window !== "undefined" && window.innerWidth < 1024) onClose();
                            }}
                            className={`w-full text-left px-2.5 py-1.5 rounded-lg text-[11px] font-semibold transition-colors flex items-center gap-2 cursor-pointer ${
                              isSubActive
                                ? "bg-emerald-50 text-[#05a363] font-bold"
                                : "text-gray-500 hover:text-gray-800 hover:bg-gray-50"
                            }`}
                          >
                            <span
                              className={`w-1.5 h-1.5 rounded-full ${
                                isSubActive ? "bg-[#05a363]" : "bg-gray-300"
                              }`}
                            />
                            <span className="truncate">{sub.label}</span>
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </aside>
    </>
  );
}
