"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { History, ArrowRight, Calendar, Plus, Sparkles, Store, Clock } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { useOrders } from "../context/OrderContext";
import { useAdminTheme } from "../context/AdminThemeContext";
import AdminSidebar, { AdminTab } from "./components/AdminSidebar";
import AdminHeader from "./components/AdminHeader";
import AdminBreadcrumbs from "./components/AdminBreadcrumbs";
import AdminStatCards, { DateRangeFilter } from "./components/AdminStatCards";
import TemplateAnalyticsGrid from "./components/TemplateAnalyticsGrid";
import RevenueChartCard from "./components/RevenueChartCard";
import RecentOrdersCard from "./components/RecentOrdersCard";
import BestSellingDishesCard from "./components/BestSellingDishesCard";
import LowStockAlertCard from "./components/LowStockAlertCard";
import PerformanceCard from "./components/PerformanceCard";
import MoreStationsCard from "./components/MoreStationsCard";
import ReportsCard from "./components/ReportsCard";
import ReportsTab, { ReportType } from "./components/ReportsTab";
import CustomerAnalyticsCard from "./components/CustomerAnalyticsCard";
import DishesTab from "./components/DishesTab";
import CategoriesTab from "./components/CategoriesTab";
import ProductTab from "./components/ProductTab";
import OrdersTab from "./components/OrdersTab";
import HistoryTab from "./components/HistoryTab";
import POSTab from "./components/POSTab";
import CustomersTab from "./components/CustomersTab";
import AnalyticsTab from "./components/AnalyticsTab";
import StationTab from "./components/StationTab";
import RolesTab from "./components/RolesTab";
import SettingsTab from "./components/SettingsTab";
import AddDishModal, { NewDishData } from "./components/AddDishModal";
import AdminOrderDetailModal from "./components/AdminOrderDetailModal";
import { useLanguage } from "../context/LanguageContext";
import { getRoleConfig } from "./rolePermissionsData";

export interface AdminDashboardPageProps {
  initialTab?: AdminTab;
}

export default function AdminDashboardPage({
  initialTab = "dashboard",
}: AdminDashboardPageProps) {
  const router = useRouter();
  const { user, logout, login } = useAuth();
  const { orders, updateOrderStatus } = useOrders();
  const { isDark } = useAdminTheme();
  const { t, isKhmer } = useLanguage();

  const [activeTab, setActiveTab] = useState<AdminTab>(initialTab);

  useEffect(() => {
    if (initialTab) {
      setActiveTab(initialTab);
    }
  }, [initialTab]);
  const [activeReportSubTab, setActiveReportSubTab] = useState<ReportType>("sales");
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [isAddDishModalOpen, setIsAddDishModalOpen] = useState(false);
  const [selectedOrderForInspect, setSelectedOrderForInspect] = useState<any>(null);
  const [dashboardDateRange, setDashboardDateRange] = useState<DateRangeFilter>("today");

  // Restore sidebar collapsed preference from storage
  useEffect(() => {
    try {
      const saved = localStorage.getItem("tastybyte_admin_sidebar_collapsed");
      if (saved !== null) {
        setIsSidebarCollapsed(saved === "true");
      }
    } catch {
      // ignore
    }
  }, []);

  const handleToggleCollapse = () => {
    setIsSidebarCollapsed((prev) => {
      const next = !prev;
      try {
        localStorage.setItem("tastybyte_admin_sidebar_collapsed", String(next));
      } catch {
        // ignore
      }
      return next;
    });
  };

  const userRole = user?.role || "Owner / Super Admin";
  const userName = user?.name || "Sarah Connor (Owner / CTO)";
  const userEmail = user?.email || "admin@tastybyte.com";

  const activeRoleConfig = getRoleConfig(userRole);
  const allowedTabs = activeRoleConfig.permissions.allowedTabs;
  const currentTab: AdminTab = allowedTabs.includes(activeTab) ? activeTab : "dashboard";

  const handleNavigateTab = (nextTab: AdminTab) => {
    if (!allowedTabs.includes(nextTab)) {
      setActiveTab("dashboard");
      return;
    }
    setActiveTab(nextTab);
  };

  const handleLogout = () => {
    logout();
    router.push("/admin/login");
  };

  const handleSwitchRole = (newRole: string) => {
    const nextAllowed = getRoleConfig(newRole).permissions.allowedTabs;
    if (!nextAllowed.includes(activeTab)) {
      setActiveTab("dashboard");
    }
    login(
      userEmail,
      userName,
      user?.phone || "+855 12 888 999",
      user?.address || "Operations HQ",
      false,
      newRole
    );
  };

  return (
    <div
      data-admin-container
      className={`admin-theme-scope min-h-screen flex w-full antialiased selection:bg-emerald-500 selection:text-white transition-colors duration-200 ${
        isDark
          ? "bg-slate-950 text-slate-100 dark"
          : "bg-[#f0f2f5] text-slate-800"
      }`}
    >
      {/* Sidebar with Desktop Compact Rail & Mobile Slide Drawer */}
      <AdminSidebar
        activeTab={currentTab}
        setActiveTab={handleNavigateTab}
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
        isCollapsed={isSidebarCollapsed}
        onToggleCollapse={handleToggleCollapse}
        dishesCount={6}
        categoriesCount={8}
        productsCount={128}
        ordersCount={orders.length > 0 ? orders.length : 19}
        customersCount={7}
        activeReportSubTab={activeReportSubTab}
        setActiveReportSubTab={setActiveReportSubTab}
      />

      {/* Main Canvas Area with smooth layout transition */}
      <div
        className={`flex-1 flex flex-col min-h-screen min-w-0 transition-all duration-300 ease-in-out ${
          isSidebarCollapsed ? "lg:pl-[68px]" : "lg:pl-60"
        } ${isDark ? "bg-slate-950" : "bg-[#f0f2f5]"}`}
      >
        {/* Top Header */}
        <AdminHeader
          onOpenSidebar={() => setIsSidebarOpen(true)}
          isSidebarCollapsed={isSidebarCollapsed}
          onToggleCollapse={handleToggleCollapse}
          userName={userName}
          userEmail={userEmail}
          userRole={userRole}
          onLogout={handleLogout}
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          onNavigateTab={handleNavigateTab}
          onSelectOrder={(order) => setSelectedOrderForInspect(order)}
          onSwitchRole={handleSwitchRole}
        />

        {/* Dynamic & Persistent Breadcrumbs Bar - saves when admin/user touches anything */}
        <AdminBreadcrumbs
          activeTab={currentTab}
          setActiveTab={handleNavigateTab}
          activeReportSubTab={activeReportSubTab}
          setActiveReportSubTab={setActiveReportSubTab}
          selectedOrder={selectedOrderForInspect}
          setSelectedOrder={setSelectedOrderForInspect}
          searchQuery={searchQuery}
          onClearSearch={() => setSearchQuery("")}
        />

        {/* Body Content - Full Width Canvas */}
        <main
          className={`flex-1 p-4 sm:p-5 lg:p-6 xl:p-8 space-y-6 w-full max-w-none animate-in fade-in duration-200 ${
            isDark ? "bg-slate-950" : "bg-[#f0f2f5]"
          }`}
        >
          {/* ══════ TAB: DASHBOARD (EXECUTIVE OWNER & OPERATIONS HUB) ══════ */}
          {currentTab === "dashboard" && (
            <div className="space-y-5 animate-in fade-in duration-200">
              {/* Executive Overview Header & Date Range Switcher */}
              <div className="bg-white dark:bg-slate-900 rounded-2xl p-4 sm:p-5 border border-slate-200/80 dark:border-slate-800 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="px-2.5 py-0.5 rounded-full text-[11px] font-black uppercase tracking-wider bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border border-emerald-500/20 flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                      <span>
                        {isKhmer ? "ស្ថានភាពភោជនីយដ្ឋាន៖ បើកដំណើរការ" : "Live Restaurant Status: Open"}
                      </span>
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-purple-50 dark:bg-purple-950/60 text-purple-700 dark:text-purple-300 border border-purple-200 dark:border-purple-800/60 flex items-center gap-1">
                      <span>👑</span>
                      <span>{isKhmer ? "តួនាទី៖ ម្ចាស់ហាង & ប្រតិបត្តិការ" : "Roles: Owner & Operations"}</span>
                    </span>
                  </div>
                  <h1 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white tracking-tight flex items-center gap-2">
                    <span>{t("admin.executive_dashboard", "Executive Operations Dashboard")}</span>
                    <Sparkles className="w-5 h-5 text-emerald-600" />
                  </h1>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {isKhmer
                      ? "ទិដ្ឋភាពទូទៅអាជីវកម្មផ្ទាល់ · ចំណូលបច្ចុប្បន្ន លំហូរការបញ្ជាទិញ ប្រាក់ចំណេញ និងការជូនដំណឹងស្តុក។"
                      : "Fast real-time business overview · Live revenue trajectory, orders flow, net margin, and inventory alerts."}
                  </p>
                </div>

                {/* Date Range Selector & Quick Actions */}
                <div className="flex flex-wrap items-center gap-3">
                  {/* Segmented Date Range Buttons (Today / This Week / This Month / This Year) */}
                  <div className="flex items-center bg-slate-100 dark:bg-slate-800 p-1 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-bold text-slate-600 dark:text-slate-300">
                    <button
                      type="button"
                      onClick={() => setDashboardDateRange("today")}
                      className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer flex items-center gap-1.5 ${
                        dashboardDateRange === "today"
                          ? "bg-white dark:bg-slate-900 text-emerald-700 dark:text-emerald-400 shadow-xs font-black"
                          : "hover:text-slate-900 dark:hover:text-white"
                      }`}
                      title="View today's metrics"
                    >
                      <Clock className="w-3.5 h-3.5" />
                      <span>{t("admin.today", "Today")}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setDashboardDateRange("week")}
                      className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer flex items-center gap-1.5 ${
                        dashboardDateRange === "week"
                          ? "bg-white dark:bg-slate-900 text-emerald-700 dark:text-emerald-400 shadow-xs font-black"
                          : "hover:text-slate-900 dark:hover:text-white"
                      }`}
                      title="View this week's metrics"
                    >
                      <Calendar className="w-3.5 h-3.5" />
                      <span>{t("admin.this_week", "This Week")}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setDashboardDateRange("month")}
                      className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer flex items-center gap-1.5 ${
                        dashboardDateRange === "month"
                          ? "bg-white dark:bg-slate-900 text-emerald-700 dark:text-emerald-400 shadow-xs font-black"
                          : "hover:text-slate-900 dark:hover:text-white"
                      }`}
                      title="View this month's metrics"
                    >
                      <Calendar className="w-3.5 h-3.5" />
                      <span>{t("admin.this_month", "This Month")}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setDashboardDateRange("year")}
                      className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer flex items-center gap-1.5 ${
                        dashboardDateRange === "year"
                          ? "bg-white dark:bg-slate-900 text-emerald-700 dark:text-emerald-400 shadow-xs font-black"
                          : "hover:text-slate-900 dark:hover:text-white"
                      }`}
                      title="View this year's metrics (2026)"
                    >
                      <Calendar className="w-3.5 h-3.5" />
                      <span>{t("admin.this_year", "This Year")}</span>
                    </button>
                  </div>

                  {/* Fast "+ Add Dish" Quick Action */}
                  <button
                    type="button"
                    onClick={() => setIsAddDishModalOpen(true)}
                    className="px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition-all shadow-xs flex items-center gap-1.5 cursor-pointer active:scale-95 shrink-0"
                  >
                    <Plus className="w-4 h-4" />
                    <span className="hidden sm:inline">{t("admin.add_dish", "Add Dish")}</span>
                  </button>
                </div>
              </div>

              {/* ── NEW EXECUTIVE ANALYTICS TEMPLATE (COPIED EXACTLY FROM USER TEMPLATE) ── */}
              <TemplateAnalyticsGrid
                dateRange={dashboardDateRange}
                onNavigateTab={handleNavigateTab}
                onSelectOrder={(order) => setSelectedOrderForInspect(order)}
              />

              {/* Row 2: Recent Orders & Best-Selling Dishes (Dynamic per Date Range) */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                <RecentOrdersCard
                  dateRange={dashboardDateRange}
                  onSelectOrder={(order) => setSelectedOrderForInspect(order)}
                  onNavigateOrders={() => handleNavigateTab("orders")}
                />
                <BestSellingDishesCard
                  dateRange={dashboardDateRange}
                  onNavigateDishes={() => handleNavigateTab("dishes")}
                />
              </div>

              {/* Row 3: Low Stock Alerts & Result Sales Breakdown */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                <LowStockAlertCard
                  onNavigateInventory={() => handleNavigateTab("product")}
                />
                <MoreStationsCard
                  todaysOrders={orders.length > 0 ? orders.length : 19}
                  completedOrders={24}
                  pendingOrders={2}
                  dateRange={dashboardDateRange}
                  onViewStation={() => handleNavigateTab("station")}
                  onViewAnalytics={() => handleNavigateTab("analytics")}
                />
              </div>

              {/* Operations & Audit History Real-Time Banner */}
              <div className="bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 rounded-2xl p-5 sm:p-6 text-white border border-slate-800/80 shadow-md relative overflow-hidden group">
                <div className="absolute -right-10 -bottom-10 w-64 h-64 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none group-hover:scale-125 transition-transform duration-700" />
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 relative z-10">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 flex items-center justify-center shrink-0 shadow-inner group-hover:scale-105 transition-transform">
                      <History className="w-6 h-6" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-sm sm:text-base font-black text-white tracking-tight">
                          Operations &amp; Audit History Hub
                        </span>
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                          Live Stream
                        </span>
                      </div>
                      <p className="text-xs text-slate-400 mt-1 max-w-xl">
                        Monitor real-time operational events, inventory adjustments, chef price overrides, and fulfillment escalations.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      onClick={() => handleNavigateTab("history")}
                      className="py-2.5 px-4 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white text-xs font-black transition-all shadow-md flex items-center gap-2 cursor-pointer active:scale-95 touch-manipulation"
                    >
                      <span>Open Full History Hub</span>
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ══════ TAB: DISHES ══════ */}
          {currentTab === "dishes" && (
            <DishesTab searchFilter={searchQuery} />
          )}

          {/* ══════ TAB: CATEGORIES ══════ */}
          {currentTab === "categories" && (
            <CategoriesTab
              searchFilter={searchQuery}
              onNavigateTab={handleNavigateTab}
            />
          )}

          {/* ══════ TAB: INVENTORY & STOCK MANAGEMENT ══════ */}
          {currentTab === "product" && (
            <ProductTab
              searchFilter={searchQuery}
              onNavigateTab={handleNavigateTab}
            />
          )}

          {/* ══════ TAB: ORDERS ══════ */}
          {currentTab === "orders" && (
            <OrdersTab
              searchFilter={searchQuery}
              userRole={userRole}
              onSelectOrder={(order) => setSelectedOrderForInspect(order)}
              onNavigateTab={handleNavigateTab}
              onClearSearch={() => setSearchQuery("")}
            />
          )}

          {/* ══════ TAB: AUDIT HISTORY (ORDERS, POT, INVENTORIES, SERVICES) ══════ */}
          {currentTab === "history" && (
            <HistoryTab
              searchFilter={searchQuery}
              onSelectOrder={(order) => setSelectedOrderForInspect(order)}
              onNavigateTab={handleNavigateTab}
              onClearSearch={() => setSearchQuery("")}
            />
          )}

          {/* ══════ TAB: POINT OF SALE (POS TEMPLATE AFTER ORDER) ══════ */}
          {currentTab === "pos" && (
            <POSTab searchFilter={searchQuery} />
          )}

          {/* ══════ TAB: CUSTOMERS ══════ */}
          {currentTab === "customers" && (
            <CustomersTab searchFilter={searchQuery} userRole={userRole} />
          )}

          {/* ══════ TAB: ANALYTICS ══════ */}
          {currentTab === "analytics" && <AnalyticsTab />}

          {/* ══════ TAB: STATION ══════ */}
          {currentTab === "station" && (
            <StationTab onSelectOrder={(order) => setSelectedOrderForInspect(order)} />
          )}

          {/* ══════ TAB: REPORTS ══════ */}
          {currentTab === "reports" && (
            <ReportsTab
              activeSubTab={activeReportSubTab}
              onSubTabChange={setActiveReportSubTab}
              searchFilter={searchQuery}
              onNavigateDashboard={() => handleNavigateTab("dashboard")}
            />
          )}

          {/* ══════ TAB: ROLE (ACCOUNT) ══════ */}
          {currentTab === "roles" && (
            <RolesTab
              currentRole={userRole}
              onSwitchRole={handleSwitchRole}
              adminEmail={userEmail}
            />
          )}

          {/* ══════ TAB: SETTINGS ══════ */}
          {currentTab === "settings" && (
            <SettingsTab
              userRole={userRole}
              adminEmail={userEmail}
              onNavigateTab={handleNavigateTab}
            />
          )}
        </main>
      </div>

      {/* Add Dish Modal */}
      <AddDishModal
        isOpen={isAddDishModalOpen}
        onClose={() => setIsAddDishModalOpen(false)}
        onAddDish={(newDish: NewDishData) => {
          try {
            const stored = localStorage.getItem("tastybyte_admin_dishes_v1");
            const parsed = stored ? JSON.parse(stored) : [];
            const updated = [newDish, ...parsed];
            localStorage.setItem("tastybyte_admin_dishes_v1", JSON.stringify(updated));
          } catch {
            // ignore
          }
          setActiveTab("dishes");
        }}
      />

      {/* Global Order Detail Modal */}
      <AdminOrderDetailModal
        isOpen={Boolean(selectedOrderForInspect)}
        order={selectedOrderForInspect}
        onClose={() => setSelectedOrderForInspect(null)}
        onUpdateStatus={(orderId, newStatus) => {
          updateOrderStatus(orderId, newStatus);
          if (selectedOrderForInspect) {
            setSelectedOrderForInspect({
              ...selectedOrderForInspect,
              status: newStatus,
            });
          }
        }}
      />
    </div>
  );
}
