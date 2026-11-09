"use client";

import React, { useState, useEffect } from "react";
import {
  Eye,
  ArrowRight,
  Clock,
  CheckCircle2,
  Package,
  Truck,
  Flame,
  Calendar,
  ShoppingBag,
  Store,
  Smartphone,
  Monitor,
  Phone,
  UtensilsCrossed,
  Sparkles,
} from "lucide-react";
import { Order, useOrders } from "../../context/OrderContext";
import AdminOrderDetailModal from "./AdminOrderDetailModal";
import POSTab from "./POSTab";
import { useDeviceFont } from "../../context/DeviceFontContext";

interface OrdersTabProps {
  searchFilter: string;
  onSelectOrder?: (order: Order) => void;
  onNavigateTab?: (tab: any) => void;
  onClearSearch?: () => void;
}

export default function OrdersTab({
  searchFilter,
  onSelectOrder,
  onNavigateTab,
  onClearSearch,
}: OrdersTabProps) {
  const { orders, updateOrderStatus } = useOrders();
  const { device } = useDeviceFont();

  const isMobileDevice =
    device.effectiveType === "mobile" ||
    device.template === "iphone" ||
    device.template === "android";

  const [viewMode, setViewMode] = useState<"pos" | "table">("table");
  const [selectedStatus, setSelectedStatus] = useState<string>("All");
  const [inspectOrder, setInspectOrder] = useState<Order | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Layout mode: "cards" (ideal for iPhone/Android) vs "table" (ideal for Desktop)
  const [displayStyle, setDisplayStyle] = useState<"cards" | "table">(
    isMobileDevice ? "cards" : "table"
  );
  const [userToggledStyle, setUserToggledStyle] = useState(false);

  // Automatically adapt to device template if user hasn't manually overridden
  useEffect(() => {
    if (!userToggledStyle) {
      setDisplayStyle(isMobileDevice ? "cards" : "table");
    }
  }, [isMobileDevice, userToggledStyle]);

  const statusFilters = [
    "All",
    "Order Confirmed",
    "Preparing in Kitchen",
    "Out for Delivery",
    "Delivered",
  ];

  const getStatusBadge = (status: Order["status"]) => {
    switch (status) {
      case "Order Confirmed":
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
            <Clock className="w-3 h-3" />
            Confirmed
          </span>
        );
      case "Preparing in Kitchen":
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-amber-50 text-amber-700 border border-amber-200 animate-pulse">
            <Flame className="w-3 h-3 fill-amber-500" />
            Kitchen Prep
          </span>
        );
      case "Out for Delivery":
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-purple-50 text-purple-700 border border-purple-200">
            <Truck className="w-3 h-3" />
            Delivery Fleet
          </span>
        );
      case "Delivered":
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-slate-100 text-slate-700 border border-slate-200">
            <CheckCircle2 className="w-3 h-3 text-emerald-600" />
            Completed
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-slate-100 text-slate-600">
            {status}
          </span>
        );
    }
  };

  const getNextStatus = (
    currentStatus: Order["status"]
  ): Order["status"] | null => {
    switch (currentStatus) {
      case "Order Confirmed":
        return "Preparing in Kitchen";
      case "Preparing in Kitchen":
        return "Out for Delivery";
      case "Out for Delivery":
        return "Delivered";
      case "Delivered":
      default:
        return null;
    }
  };

  const handleAdvanceStatus = (order: Order) => {
    const next = getNextStatus(order.status);
    if (!next) return;

    updateOrderStatus(order.id, next);
    setToastMessage(`Order #${order.orderNumber} advanced to ${next}`);
    setTimeout(() => setToastMessage(null), 3500);

    if (inspectOrder && inspectOrder.id === order.id) {
      setInspectOrder({ ...inspectOrder, status: next });
    }
  };

  const filteredOrders = orders.filter((order) => {
    const matchesSearch =
      !searchFilter ||
      order.orderNumber.toLowerCase().includes(searchFilter.toLowerCase()) ||
      order.customer.name.toLowerCase().includes(searchFilter.toLowerCase()) ||
      order.customer.phone.toLowerCase().includes(searchFilter.toLowerCase());

    const matchesStatus =
      selectedStatus === "All" || order.status === selectedStatus;

    return matchesSearch && matchesStatus;
  });

  // Check if searchFilter matches another sidebar tab
  const tabRedirectMap: Record<string, { id: string; name: string }> = {
    report: { id: "reports", name: "Report" },
    reports: { id: "reports", name: "Report" },
    dish: { id: "dishes", name: "Dishes" },
    dishes: { id: "dishes", name: "Dishes" },
    menu: { id: "dishes", name: "Dishes" },
    food: { id: "dishes", name: "Dishes" },
    customer: { id: "customers", name: "Customer" },
    customers: { id: "customers", name: "Customer" },
    pos: { id: "pos", name: "Point of Sale" },
    terminal: { id: "pos", name: "Point of Sale" },
    analytics: { id: "analytics", name: "Analytics" },
    station: { id: "station", name: "Station" },
    kitchen: { id: "station", name: "Station" },
    role: { id: "roles", name: "Role" },
    roles: { id: "roles", name: "Role" },
    setting: { id: "settings", name: "Setting" },
    settings: { id: "settings", name: "Setting" },
    dashboard: { id: "dashboard", name: "Dashboard" },
  };

  const normalizedFilter = (searchFilter || "").trim().toLowerCase();
  const matchedOtherTab = tabRedirectMap[normalizedFilter];

  return (
    <div className="space-y-4">
      {/* Toast Alert */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 flex items-center gap-2.5 bg-slate-900 text-white px-4 py-3 rounded-2xl shadow-xl border border-emerald-500/30 animate-slideUp text-xs font-semibold">
          <CheckCircle2 className="w-4 h-4 text-emerald-400" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Smart Sidebar Routing Banner: When admin searches a keyword belonging to another sidebar tab */}
      {matchedOtherTab && (
        <div className="bg-emerald-50 border border-emerald-200/90 rounded-2xl p-3.5 sm:p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 animate-fadeIn shadow-xs">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-emerald-600 text-white flex items-center justify-center shrink-0 shadow-sm">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs sm:text-sm font-bold text-emerald-950">
                Looking for the {matchedOtherTab.name} sidebar?
              </p>
              <p className="text-[11px] sm:text-xs text-emerald-700 mt-0.5">
                You searched for &ldquo;{searchFilter}&rdquo;. Click to jump directly to the {matchedOtherTab.name} sidebar tab.
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2 self-end sm:self-center shrink-0">
            {onClearSearch && (
              <button
                onClick={onClearSearch}
                className="px-3 py-1.5 text-xs text-emerald-800 hover:text-emerald-950 font-medium cursor-pointer"
              >
                Clear Filter
              </button>
            )}
            {onNavigateTab && (
              <button
                onClick={() => {
                  onNavigateTab(matchedOtherTab.id);
                  if (onClearSearch) onClearSearch();
                }}
                className="px-4 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold transition-all shadow-sm hover:shadow flex items-center gap-1.5 cursor-pointer"
              >
                <span>Go to {matchedOtherTab.name} Sidebar</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>
      )}

      {/* Top View Mode Switcher at Order Section (Clean 50/50 on phone, auto on desktop) */}
      <div className="bg-white rounded-2xl p-2.5 sm:p-3 border border-gray-100 shadow-xs flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
        <div className="grid grid-cols-2 sm:flex sm:items-center gap-1.5 sm:gap-2 p-1 bg-slate-100 rounded-xl w-full sm:w-auto">
          <button
            onClick={() => setViewMode("pos")}
            className={`px-3 sm:px-4 py-2 rounded-lg text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer truncate ${
              viewMode === "pos"
                ? "bg-white text-emerald-800 shadow-xs"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            <Store className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
            <span className="truncate">POS Terminal</span>
            <span className="text-[9px] bg-emerald-100 text-emerald-800 px-1.5 py-0.2 rounded-full font-bold shrink-0">
              LIVE
            </span>
          </button>

          <button
            onClick={() => setViewMode("table")}
            className={`px-3 sm:px-4 py-2 rounded-lg text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer truncate ${
              viewMode === "table"
                ? "bg-emerald-600 text-white shadow-xs"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            <ShoppingBag className="w-3.5 h-3.5 shrink-0" />
            <span className="truncate">Orders Queue</span>
            <span className="text-[9px] bg-white/20 text-white px-1.5 py-0.2 rounded-full font-bold shrink-0">
              {orders.length}
            </span>
          </button>
        </div>

        <div className="text-[11px] text-gray-400 font-semibold px-2 hidden sm:block">
          {viewMode === "pos"
            ? "Counter Cashier & Live Order Line Terminal"
            : "Customer Delivery Tracking & History"}
        </div>
      </div>

      {/* ── VIEW 1: POINT OF SALE (POSLINE IN GREEN) ── */}
      {viewMode === "pos" && (
        <div className="animate-fadeIn">
          <POSTab searchFilter={searchFilter} />
        </div>
      )}

      {/* ── VIEW 2: ORDERS MANAGEMENT QUEUE ── */}
      {viewMode === "table" && (
        <div className="space-y-4 animate-fadeIn">
          {/* Status Filter Tabs (Touch swipe friendly on phone) */}
          <div className="bg-white rounded-2xl p-3 sm:p-4 border border-slate-200/90 shadow-2xs flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
            <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar scroll-smooth pb-0.5 shrink-0">
              {statusFilters.map((st) => {
                const count =
                  st === "All"
                    ? orders.length
                    : orders.filter((o) => o.status === st).length;

                return (
                  <button
                    key={st}
                    onClick={() => setSelectedStatus(st)}
                    className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all shrink-0 flex items-center gap-1.5 cursor-pointer whitespace-nowrap active:scale-95 touch-manipulation ${
                      selectedStatus === st
                        ? "bg-gradient-to-r from-emerald-600 to-teal-600 text-white shadow-sm shadow-emerald-950/20"
                        : "bg-slate-100 text-slate-600 hover:bg-slate-200 hover:text-slate-900"
                    }`}
                  >
                    <span>{st}</span>
                    <span
                      className={`text-[10px] px-1.5 py-0.2 rounded-full font-bold ${
                        selectedStatus === st
                          ? "bg-white/20 text-white"
                          : "bg-slate-200 text-slate-700"
                      }`}
                    >
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="text-[11px] sm:text-xs text-slate-400 font-semibold self-end sm:self-center shrink-0 flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span>Active Live Sync Enabled</span>
            </div>
          </div>

          {/* Orders Container */}
          <div className="bg-white rounded-2xl border border-slate-200/90 shadow-2xs overflow-hidden">
            {/* Header with Title and View Switcher (Cards vs Table) */}
            <div className="px-4 sm:px-5 py-3.5 border-b border-slate-100 flex items-center justify-between gap-3">
              <div>
                <div className="flex items-center gap-2">
                  <h2 className="text-sm font-extrabold text-slate-900">
                    Customer Orders Queue
                  </h2>
                  <span className="text-[10px] font-bold text-slate-500 bg-slate-100 px-2 py-0.5 rounded-full">
                    {filteredOrders.length}
                  </span>
                </div>
                <p className="text-[11px] sm:text-xs text-slate-500 mt-0.5 hidden sm:block">
                  Real-time synchronization with kitchen and courier dispatch
                </p>
              </div>

              {/* View Toggle: Cards (Phone optimized) vs Table (Desktop) */}
              <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-xl shrink-0">
                <button
                  onClick={() => {
                    setDisplayStyle("cards");
                    setUserToggledStyle(true);
                  }}
                  className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-all flex items-center gap-1 cursor-pointer ${
                    displayStyle === "cards"
                      ? "bg-white text-emerald-800 shadow-xs"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                  title="Mobile Touch Card Layout"
                >
                  <Smartphone className="w-3.5 h-3.5 text-emerald-600" />
                  <span className="hidden xs:inline">Cards</span>
                </button>
                <button
                  onClick={() => {
                    setDisplayStyle("table");
                    setUserToggledStyle(true);
                  }}
                  className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-all flex items-center gap-1 cursor-pointer ${
                    displayStyle === "table"
                      ? "bg-white text-emerald-800 shadow-xs"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                  title="Full Table Layout"
                >
                  <Monitor className="w-3.5 h-3.5 text-blue-600" />
                  <span className="hidden xs:inline">Table</span>
                </button>
              </div>
            </div>

            {/* ══════ VIEW A: MOBILE CARDS TEMPLATE (IPHONE & ANDROID OPTIMIZED) ══════ */}
            {displayStyle === "cards" ? (
              <div className="p-3 sm:p-4 grid grid-cols-1 md:grid-cols-2 gap-3.5 bg-slate-50/40">
                {filteredOrders.length === 0 ? (
                  <div className="col-span-full py-12 text-center text-slate-400">
                    <Package className="w-8 h-8 mx-auto mb-2 opacity-40" />
                    <p className="font-semibold text-xs">
                      {searchFilter
                        ? `No orders found matching "${searchFilter}".`
                        : "No orders found in this category."}
                    </p>
                    {matchedOtherTab && onNavigateTab && (
                      <div className="mt-3">
                        <button
                          onClick={() => {
                            onNavigateTab(matchedOtherTab.id);
                            if (onClearSearch) onClearSearch();
                          }}
                          className="px-3.5 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-xl shadow-xs inline-flex items-center gap-1.5 cursor-pointer"
                        >
                          <span>Open {matchedOtherTab.name} Sidebar</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    )}
                  </div>
                ) : (
                  filteredOrders.map((order) => {
                    const next = getNextStatus(order.status);
                    const itemCount = order.items.reduce(
                      (acc, i) => acc + i.quantity,
                      0
                    );

                    return (
                      <div
                        key={order.id}
                        className="group bg-white rounded-2xl p-4 border border-slate-200/90 shadow-2xs space-y-3 transition-all duration-200 hover:shadow-md hover:border-emerald-300 active:scale-[0.99] touch-manipulation relative overflow-hidden"
                      >
                        {/* Top subtle accent bar */}
                        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-emerald-500/20 via-teal-500/30 to-transparent group-hover:from-emerald-500 group-hover:via-teal-500 transition-all duration-300" />

                        {/* Card Top: Order Number, Date & Status Badge */}
                        <div className="flex items-start justify-between gap-2 pt-0.5">
                          <div>
                            <div className="flex items-center gap-1.5">
                              <span className="font-mono font-black text-sm text-slate-900 group-hover:text-emerald-700 transition-colors">
                                #{order.orderNumber}
                              </span>
                              <span className="text-[10px] text-slate-400 font-medium flex items-center gap-0.5">
                                <Clock className="w-3 h-3" />
                                {new Date(order.createdAt).toLocaleTimeString([], {
                                  hour: "2-digit",
                                  minute: "2-digit",
                                })}
                              </span>
                            </div>
                            <div className="font-extrabold text-slate-800 text-xs mt-0.5">
                              {order.customer.name}
                            </div>
                          </div>

                          <div>{getStatusBadge(order.status)}</div>
                        </div>

                        {/* Customer Phone & Delivery Partner */}
                        <div className="flex items-center justify-between text-xs py-2 px-3 bg-slate-50/90 rounded-xl border border-slate-100 group-hover:border-slate-200 transition-colors">
                          <div className="flex items-center gap-1.5 text-slate-600 font-semibold text-[11px]">
                            <Phone className="w-3 h-3 text-slate-400" />
                            <span>{order.customer.phone || "+855 12 000 000"}</span>
                          </div>

                          <div className="flex items-center gap-1.5 text-slate-700 font-semibold text-[11px]">
                            {order.deliveryCompanyImage ? (
                              // eslint-disable-next-line @next/next/no-img-element
                              <img
                                src={order.deliveryCompanyImage}
                                alt={order.deliveryPartner}
                                className="w-4 h-4 rounded-full object-cover shrink-0"
                              />
                            ) : (
                              <Truck className="w-3 h-3 text-slate-400" />
                            )}
                            <span>{order.deliveryPartner || "Standard Fleet"}</span>
                          </div>
                        </div>

                        {/* Dishes Ordered */}
                        <div className="space-y-1 text-xs">
                          <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1">
                            <UtensilsCrossed className="w-3 h-3 text-emerald-600" />
                            <span>
                              Dishes Ordered ({itemCount}):
                            </span>
                          </div>
                          <div className="text-slate-700 font-medium text-[11px] leading-relaxed bg-amber-50/50 p-2.5 rounded-xl border border-amber-100/70">
                            {order.items
                              .map((i) => `${i.quantity}x ${i.name}`)
                              .join(" • ")}
                          </div>
                        </div>

                        {/* Card Bottom: Total Bill & Action Buttons */}
                        <div className="pt-2 border-t border-slate-100 flex items-center justify-between gap-2">
                          <div>
                            <span className="text-[10px] text-slate-400 block font-semibold">
                              Total Bill
                            </span>
                            <span className="text-base font-black text-emerald-600 leading-tight">
                              ${(order.bill?.total ?? 0).toFixed(2)}
                            </span>
                            <span className="text-[10px] text-slate-400 ml-1 font-medium">
                              ({order.bill?.paymentMethod || "Cash"})
                            </span>
                          </div>

                          <div className="flex items-center gap-1.5">
                            <button
                              onClick={() => {
                                setInspectOrder(order);
                                onSelectOrder?.(order);
                              }}
                              className="px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 active:scale-95 text-slate-700 text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 touch-manipulation"
                              title="Inspect Details"
                            >
                              <Eye className="w-3.5 h-3.5 text-slate-500" />
                              <span>Inspect</span>
                            </button>

                            {next && (
                              <button
                                onClick={() => handleAdvanceStatus(order)}
                                className="px-3.5 py-2 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 active:scale-95 text-white text-xs font-bold shadow-sm shadow-emerald-950/20 transition-all flex items-center gap-1.5 cursor-pointer touch-manipulation"
                                title={`Advance to ${next}`}
                              >
                                <span>Advance</span>
                                <ArrowRight className="w-3 h-3" />
                              </button>
                            )}
                          </div>
                        </div>
                      </div>
                    );
                  })
                )}
              </div>
            ) : (
              /* ══════ VIEW B: FULL TABLE TEMPLATE (DESKTOP) ══════ */
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs min-w-[720px]">
                  <thead className="bg-slate-50 text-slate-500 font-bold uppercase tracking-wider text-[10px] border-b border-slate-100">
                    <tr>
                      <th className="px-5 py-3.5">Order ID &amp; Time</th>
                      <th className="px-4 py-3.5">Customer</th>
                      <th className="px-4 py-3.5">Dishes Ordered</th>
                      <th className="px-4 py-3.5">Total Bill</th>
                      <th className="px-4 py-3.5">Delivery Partner</th>
                      <th className="px-4 py-3.5">Current Status</th>
                      <th className="px-5 py-3.5 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {filteredOrders.length === 0 ? (
                      <tr>
                        <td
                          colSpan={7}
                          className="px-5 py-12 text-center text-slate-500"
                        >
                          <Package className="w-8 h-8 mx-auto mb-2 opacity-40" />
                          <p className="font-semibold text-xs sm:text-sm text-slate-700">
                            {searchFilter
                              ? `No orders found matching "${searchFilter}".`
                              : "No orders found in this category."}
                          </p>
                          {matchedOtherTab && onNavigateTab ? (
                            <div className="mt-3">
                              <p className="text-xs text-emerald-700 font-medium">
                                &ldquo;{searchFilter}&rdquo; is a sidebar tab!
                              </p>
                              <button
                                onClick={() => {
                                  onNavigateTab(matchedOtherTab.id);
                                  if (onClearSearch) onClearSearch();
                                }}
                                className="mt-2 px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-xl shadow-sm inline-flex items-center gap-1.5 cursor-pointer transition-all"
                              >
                                <span>Go to {matchedOtherTab.name} Sidebar</span>
                                <ArrowRight className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          ) : (
                            <p className="text-[11px] text-slate-400 mt-1">
                              Try clearing the search filter or searching by customer name or #order number.
                            </p>
                          )}
                        </td>
                      </tr>
                    ) : (
                      filteredOrders.map((order) => {
                        const next = getNextStatus(order.status);
                        const itemCount = order.items.reduce(
                          (acc, i) => acc + i.quantity,
                          0
                        );

                        return (
                          <tr
                            key={order.id}
                            className="hover:bg-slate-50/70 transition-colors"
                          >
                            <td className="px-5 py-4 font-mono font-bold text-slate-900">
                              <div>#{order.orderNumber}</div>
                              <div className="text-[10px] text-slate-400 font-sans font-normal mt-0.5 flex items-center gap-1">
                                <Calendar className="w-3 h-3" />
                                <span>
                                  {new Date(
                                    order.createdAt
                                  ).toLocaleTimeString([], {
                                    hour: "2-digit",
                                    minute: "2-digit",
                                  })}
                                </span>
                              </div>
                            </td>

                            <td className="px-4 py-4">
                              <div className="font-bold text-slate-800">
                                {order.customer.name}
                              </div>
                              <div className="text-[11px] text-slate-400">
                                {order.customer.phone}
                              </div>
                            </td>

                            <td className="px-4 py-4">
                              <div className="font-bold text-slate-700">
                                {itemCount} {itemCount === 1 ? "dish" : "dishes"}
                              </div>
                              <div className="text-[11px] text-slate-400 truncate max-w-[180px]">
                                {order.items.map((i) => i.name).join(", ")}
                              </div>
                            </td>

                            <td className="px-4 py-4 font-bold text-emerald-600">
                              ${(order.bill?.total ?? 0).toFixed(2)}
                              <div className="text-[10px] text-slate-400 font-normal">
                                {order.bill?.paymentMethod || "Cash on Delivery"}
                              </div>
                            </td>

                            <td className="px-4 py-4">
                              <div className="flex items-center gap-2">
                                {order.deliveryCompanyImage ? (
                                  // eslint-disable-next-line @next/next/no-img-element
                                  <img
                                    src={order.deliveryCompanyImage}
                                    alt={order.deliveryPartner}
                                    className="w-5 h-5 rounded-full object-cover shrink-0"
                                  />
                                ) : (
                                  <Truck className="w-4 h-4 text-slate-400" />
                                )}
                                <span className="font-semibold text-slate-700 text-[11px]">
                                  {order.deliveryPartner || "Standard Fleet"}
                                </span>
                              </div>
                            </td>

                            <td className="px-4 py-4">
                              {getStatusBadge(order.status)}
                            </td>

                            <td className="px-5 py-4 text-right">
                              <div className="flex items-center justify-end gap-1.5">
                                <button
                                  onClick={() => {
                                    setInspectOrder(order);
                                    onSelectOrder?.(order);
                                  }}
                                  className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 active:scale-95 text-slate-600 hover:text-slate-900 transition-all cursor-pointer touch-manipulation"
                                  title="Inspect Full Order Details"
                                >
                                  <Eye className="w-4 h-4" />
                                </button>

                                {next && (
                                  <button
                                    onClick={() => handleAdvanceStatus(order)}
                                    className="px-3 py-1.5 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 active:scale-95 text-white text-xs font-bold shadow-sm shadow-emerald-950/20 transition-all flex items-center gap-1.5 cursor-pointer touch-manipulation"
                                    title={`Advance to ${next}`}
                                  >
                                    <span>Advance</span>
                                    <ArrowRight className="w-3.5 h-3.5" />
                                  </button>
                                )}
                              </div>
                            </td>
                          </tr>
                        );
                      })
                    )}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Global Order Detail Modal */}
      <AdminOrderDetailModal
        isOpen={Boolean(inspectOrder)}
        order={inspectOrder}
        onClose={() => setInspectOrder(null)}
        onUpdateStatus={(orderId, newStatus) => {
          updateOrderStatus(orderId, newStatus);
          if (inspectOrder) {
            setInspectOrder({ ...inspectOrder, status: newStatus });
          }
        }}
      />
    </div>
  );
}
