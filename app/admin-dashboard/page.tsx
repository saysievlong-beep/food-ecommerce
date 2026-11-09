"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { History, ArrowRight } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { useOrders } from "../context/OrderContext";
import { useAdminTheme } from "../context/AdminThemeContext";
import AdminSidebar, { AdminTab } from "./components/AdminSidebar";
import AdminHeader from "./components/AdminHeader";
import AdminBreadcrumbs from "./components/AdminBreadcrumbs";
import AdminStatCards from "./components/AdminStatCards";
import RevenueChartCard from "./components/RevenueChartCard";
import PerformanceCard from "./components/PerformanceCard";
import MoreStationsCard from "./components/MoreStationsCard";
import ReportsCard from "./components/ReportsCard";
import ReportsTab, { ReportType } from "./components/ReportsTab";
import CustomerAnalyticsCard from "./components/CustomerAnalyticsCard";
import RecentOrdersCard from "./components/RecentOrdersCard";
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

export default function AdminDashboardPage() {
  const router = useRouter();
  const { user, logout, login } = useAuth();
  const { orders, updateOrderStatus } = useOrders();
  const { isDark } = useAdminTheme();

  const [activeTab, setActiveTab] = useState<AdminTab>("dashboard");
  const [activeReportSubTab, setActiveReportSubTab] = useState<ReportType>("sales");
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [isAddDishModalOpen, setIsAddDishModalOpen] = useState(false);
  const [selectedOrderForInspect, setSelectedOrderForInspect] = useState<any>(null);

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

  const userRole = user?.role || "Super Admin";
  const userName = user?.name || "Sarah Connor (Super Admin)";
  const userEmail = user?.email || "admin@tastybyte.com";

  const handleLogout = () => {
    logout();
    router.push("/admin/login");
  };

  const handleSwitchRole = (newRole: string) => {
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
      className={`min-h-screen flex w-full antialiased selection:bg-emerald-500 selection:text-white transition-colors duration-200 ${
        isDark
          ? "bg-slate-950 text-slate-100 dark"
          : "bg-[#f0f2f5] text-slate-800"
      }`}
    >
      {/* Sidebar with Desktop Compact Rail & Mobile Slide Drawer */}
      <AdminSidebar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
        isCollapsed={isSidebarCollapsed}
        onToggleCollapse={handleToggleCollapse}
        dishesCount={6}
        ordersCount={orders.length > 0 ? orders.length : 2}
        activeReportSubTab={activeReportSubTab}
        setActiveReportSubTab={setActiveReportSubTab}
      />

      {/* Main Canvas Area with smooth layout transition */}
      <div
        className={`flex-1 flex flex-col min-h-screen min-w-0 transition-all duration-300 ease-in-out ${
          isSidebarCollapsed ? "lg:pl-20" : "lg:pl-64"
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
          onNavigateTab={setActiveTab}
          onSelectOrder={(order) => setSelectedOrderForInspect(order)}
          onSwitchRole={handleSwitchRole}
        />

        {/* Dynamic & Persistent Breadcrumbs Bar - saves when admin/user touches anything */}
        <AdminBreadcrumbs
          activeTab={activeTab}
          setActiveTab={setActiveTab}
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
          {/* ══════ TAB: DASHBOARD (EXACT SCREENSHOT TEMPLATE) ══════ */}
          {activeTab === "dashboard" && (
            <div className="space-y-5">
              {/* Row 1: Top 4 KPI Cards */}
              <AdminStatCards
                availableDishCount="150"
                totalOrderCount="11,000"
                totalSaleAmount="$277,000"
                totalProfitAmount="$35,000"
                onNavigateTab={setActiveTab}
              />

              {/* Row 2: 3-Column Grid (Total Revenue | Performance | More) */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                <RevenueChartCard />
                <PerformanceCard />
                <MoreStationsCard
                  todaysOrders={28}
                  completedOrders={24}
                  pendingOrders={2}
                  onViewStation={() => setActiveTab("station")}
                  onViewAnalytics={() => setActiveTab("analytics")}
                />
              </div>

              {/* Row 3: 3-Column Grid (Last Reports | Your Customer | Recent Order (6)) */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                <ReportsCard onViewAllReports={() => setActiveTab("reports")} />
                <CustomerAnalyticsCard
                  onViewMore={() => setActiveTab("customers")}
                />
                <RecentOrdersCard
                  onSelectOrder={(ro) => {
                    const matched =
                      orders.find((o) => o.id === ro.id) ||
                      orders[0] || {
                        id: ro.id || "ro-1",
                        customerName: ro.name,
                        customer: {
                          name: ro.name,
                          phone: "+855 12 345 678",
                          email: "guest@tastybyte.com",
                        },
                        items: [
                          {
                            name: ro.name,
                            quantity: 1,
                            price:
                              parseFloat(ro.price?.replace(/[^0-9.]/g, "") || "25") ||
                              25,
                          },
                        ],
                        bill: {
                          total:
                            parseFloat(ro.price?.replace(/[^0-9.]/g, "") || "25") ||
                            25,
                          paymentMethod: "Card",
                        },
                        status:
                          ro.status === "Pending"
                            ? "Order Confirmed"
                            : ro.status === "In Kitchen"
                            ? "Preparing in Kitchen"
                            : "Delivered",
                        date: ro.time,
                      };
                    setSelectedOrderForInspect(matched);
                  }}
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
                        <span className="text-sm sm:text-base font-black text-white tracking-tight">Operations &amp; Audit History Hub</span>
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
                      onClick={() => setActiveTab("history")}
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
          {activeTab === "dishes" && (
            <DishesTab searchFilter={searchQuery} />
          )}

          {/* ══════ TAB: CATEGORIES ══════ */}
          {activeTab === "categories" && (
            <CategoriesTab
              searchFilter={searchQuery}
              onNavigateTab={setActiveTab}
            />
          )}

          {/* ══════ TAB: PRODUCT ══════ */}
          {activeTab === "product" && (
            <ProductTab
              searchFilter={searchQuery}
              onNavigateTab={setActiveTab}
            />
          )}

          {/* ══════ TAB: ORDERS ══════ */}
          {activeTab === "orders" && (
            <OrdersTab
              searchFilter={searchQuery}
              onSelectOrder={(order) => setSelectedOrderForInspect(order)}
              onNavigateTab={setActiveTab}
              onClearSearch={() => setSearchQuery("")}
            />
          )}

          {/* ══════ TAB: AUDIT HISTORY (ORDERS, POT, INVENTORIES, SERVICES) ══════ */}
          {activeTab === "history" && (
            <HistoryTab
              searchFilter={searchQuery}
              onSelectOrder={(order) => setSelectedOrderForInspect(order)}
              onNavigateTab={setActiveTab}
              onClearSearch={() => setSearchQuery("")}
            />
          )}

          {/* ══════ TAB: POINT OF SALE (POS TEMPLATE AFTER ORDER) ══════ */}
          {activeTab === "pos" && (
            <POSTab searchFilter={searchQuery} />
          )}

          {/* ══════ TAB: CUSTOMERS ══════ */}
          {activeTab === "customers" && (
            <CustomersTab searchFilter={searchQuery} />
          )}

          {/* ══════ TAB: ANALYTICS ══════ */}
          {activeTab === "analytics" && <AnalyticsTab />}

          {/* ══════ TAB: STATION ══════ */}
          {activeTab === "station" && (
            <StationTab onSelectOrder={(order) => setSelectedOrderForInspect(order)} />
          )}

          {/* ══════ TAB: REPORTS ══════ */}
          {activeTab === "reports" && (
            <ReportsTab
              activeSubTab={activeReportSubTab}
              onSubTabChange={setActiveReportSubTab}
              searchFilter={searchQuery}
            />
          )}

          {/* ══════ TAB: ROLE (ACCOUNT) ══════ */}
          {activeTab === "roles" && (
            <RolesTab
              currentRole={userRole}
              onSwitchRole={handleSwitchRole}
              adminEmail={userEmail}
            />
          )}

          {/* ══════ TAB: SETTINGS ══════ */}
          {activeTab === "settings" && (
            <SettingsTab
              userRole={userRole}
              adminEmail={userEmail}
              onNavigateTab={setActiveTab}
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
