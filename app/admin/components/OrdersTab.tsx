"use client";

import React, { useState, useEffect, useMemo } from "react";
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
  X,
  RefreshCw,
  Printer,
  AlertTriangle,
  UserPlus,
  Ban,
  Receipt,
  Filter,
  Search,
  ChevronDown,
  Layers,
  MapPin,
  Timer,
  Star,
  CheckSquare,
} from "lucide-react";
import { Order, useOrders } from "../../context/OrderContext";
import AdminOrderDetailModal from "./AdminOrderDetailModal";
import POSTab from "./POSTab";
import { useDeviceFont } from "../../context/DeviceFontContext";

// ─── Role permissions ───────────────────────────────────────────────────────
type OrderRole = "owner" | "operations" | "kitchen" | "delivery";

function detectRole(userRole?: string): OrderRole {
  if (!userRole) return "owner";
  const r = userRole.toLowerCase();
  if (r.includes("kitchen") || r.includes("chef")) return "kitchen";
  if (r.includes("delivery") || r.includes("rider") || r.includes("dispatcher")) return "delivery";
  if (r.includes("operations") || r.includes("menu")) return "operations";
  return "owner";
}

// ─── Status config ───────────────────────────────────────────────────────────
const STATUS_CONFIG = {
  "Order Confirmed": {
    label: "New / Confirmed",
    shortLabel: "New",
    color: "bg-blue-50 text-blue-700 border-blue-200",
    dot: "bg-blue-500",
    glow: "shadow-blue-500/20",
    tabActive: "from-blue-600 to-blue-700",
  },
  "Preparing in Kitchen": {
    label: "Preparing",
    shortLabel: "Preparing",
    color: "bg-amber-50 text-amber-700 border-amber-200",
    dot: "bg-amber-500 animate-pulse",
    glow: "shadow-amber-500/20",
    tabActive: "from-amber-500 to-orange-600",
  },
  "Out for Delivery": {
    label: "Out for Delivery",
    shortLabel: "Delivery",
    color: "bg-purple-50 text-purple-700 border-purple-200",
    dot: "bg-purple-500 animate-pulse",
    glow: "shadow-purple-500/20",
    tabActive: "from-purple-600 to-indigo-600",
  },
  Delivered: {
    label: "Delivered",
    shortLabel: "Done",
    color: "bg-emerald-50 text-emerald-700 border-emerald-200",
    dot: "bg-emerald-500",
    glow: "shadow-emerald-500/20",
    tabActive: "from-emerald-600 to-teal-600",
  },
  Cancelled: {
    label: "Cancelled",
    shortLabel: "Cancelled",
    color: "bg-rose-50 text-rose-700 border-rose-200",
    dot: "bg-rose-500",
    glow: "shadow-rose-500/20",
    tabActive: "from-rose-600 to-red-700",
  },
} as const;

// ─── Channel config ──────────────────────────────────────────────────────────
type Channel = "All" | "Dine-in" | "Takeaway" | "Delivery" | "3rd Party";

function detectChannel(order: Order): Exclude<Channel, "All"> {
  const addr = (order.customer.address || "").toLowerCase();
  const name = (order.customer.name || "").toLowerCase();
  const partner = (order.deliveryPartner || "").toLowerCase();

  if (addr.includes("table") || name.includes("dine") || name.includes("table")) return "Dine-in";
  if (name.includes("takeaway") || name.includes("take away") || addr.includes("takeaway")) return "Takeaway";
  if (partner.includes("grab") || partner.includes("foodpanda") || partner.includes("shopee")) return "3rd Party";
  if (order.deliveryPartner && order.deliveryPartner.length > 0) return "Delivery";
  return "Dine-in";
}

// ─── Mock demo drivers ───────────────────────────────────────────────────────
const DEMO_DRIVERS = [
  { id: "d1", name: "Chan Panha", phone: "+855 11 234 567", vehicle: "Motorcycle", rating: 4.8 },
  { id: "d2", name: "Heng Vitou", phone: "+855 12 345 678", vehicle: "Bicycle", rating: 4.6 },
  { id: "d3", name: "Sok Dara", phone: "+855 16 456 789", vehicle: "Motorcycle", rating: 4.9 },
];

// ─── Props ──────────────────────────────────────────────────────────────────
interface OrdersTabProps {
  searchFilter: string;
  userRole?: string;
  onSelectOrder?: (order: Order) => void;
  onNavigateTab?: (tab: any) => void;
  onClearSearch?: () => void;
}

export default function OrdersTab({
  searchFilter,
  userRole,
  onSelectOrder,
  onNavigateTab,
  onClearSearch,
}: OrdersTabProps) {
  const { orders, updateOrderStatus, cancelOrder } = useOrders();
  const { device } = useDeviceFont();

  const role = detectRole(userRole);
  const isKitchenOnly = role === "kitchen";
  const isDeliveryOnly = role === "delivery";
  const canCancel = role === "owner" || role === "operations";
  const canRefund = role === "owner";
  const canAssignDriver = role === "owner" || role === "operations";
  const canPrint = role !== "delivery";

  const isMobileDevice =
    device.effectiveType === "mobile" ||
    device.template === "iphone" ||
    device.template === "android";

  // ── View state ─────────────────────────────────────────────────────────────
  const [viewMode, setViewMode] = useState<"pos" | "table">("table");
  const [selectedStatus, setSelectedStatus] = useState<string>("All");
  const [selectedChannel, setSelectedChannel] = useState<Channel>("All");
  const [inspectOrder, setInspectOrder] = useState<Order | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [toastType, setToastType] = useState<"success" | "error" | "info">("success");
  const [displayStyle, setDisplayStyle] = useState<"cards" | "table">(
    isMobileDevice ? "cards" : "table"
  );
  const [userToggledStyle, setUserToggledStyle] = useState(false);
  const [localSearch, setLocalSearch] = useState("");
  const [showDriverModal, setShowDriverModal] = useState<Order | null>(null);
  const [showRefundModal, setShowRefundModal] = useState<Order | null>(null);
  const [showCancelModal, setShowCancelModal] = useState<Order | null>(null);
  const [cancelReason, setCancelReason] = useState("");

  useEffect(() => {
    if (!userToggledStyle) {
      setDisplayStyle(isMobileDevice ? "cards" : "table");
    }
  }, [isMobileDevice, userToggledStyle]);

  // ── Toast helper ────────────────────────────────────────────────────────────
  const triggerToast = (msg: string, type: "success" | "error" | "info" = "success") => {
    setToastMessage(msg);
    setToastType(type);
    setTimeout(() => setToastMessage(null), 3500);
  };

  // ── Status flow ─────────────────────────────────────────────────────────────
  const getNextStatus = (current: Order["status"]): Order["status"] | null => {
    if (isKitchenOnly) {
      // Kitchen can only advance Confirmed → Preparing
      if (current === "Order Confirmed") return "Preparing in Kitchen";
      return null;
    }
    if (isDeliveryOnly) {
      // Delivery can only advance Out for Delivery → Delivered
      if (current === "Out for Delivery") return "Delivered";
      return null;
    }
    switch (current) {
      case "Order Confirmed": return "Preparing in Kitchen";
      case "Preparing in Kitchen": return "Out for Delivery";
      case "Out for Delivery": return "Delivered";
      default: return null;
    }
  };

  const handleAdvanceStatus = (order: Order) => {
    const next = getNextStatus(order.status);
    if (!next) return;
    updateOrderStatus(order.id, next);
    triggerToast(`Order #${order.orderNumber} → ${next}`, "success");
    if (inspectOrder?.id === order.id) {
      setInspectOrder({ ...inspectOrder, status: next });
    }
  };

  const handleCancel = (order: Order, reason: string) => {
    cancelOrder(order.id);
    triggerToast(`Order #${order.orderNumber} cancelled.`, "info");
    setShowCancelModal(null);
    setCancelReason("");
  };

  const handlePrint = (order: Order) => {
    triggerToast(`Printing receipt for #${order.orderNumber}...`, "info");
  };

  // ── Status tabs config (role-aware) ─────────────────────────────────────────
  const statusTabs = useMemo(() => {
    const all: string[] = ["All", "Order Confirmed", "Preparing in Kitchen"];
    if (!isKitchenOnly) {
      all.push("Out for Delivery", "Delivered", "Cancelled");
    }
    return all;
  }, [isKitchenOnly]);

  const channelTabs: Channel[] = ["All", "Dine-in", "Takeaway", "Delivery", "3rd Party"];

  // ── Filtered orders ─────────────────────────────────────────────────────────
  const activeSearch = localSearch || searchFilter;

  const filteredOrders = useMemo(() => {
    return orders.filter((order) => {
      // Role filter
      if (isDeliveryOnly && order.status !== "Out for Delivery") return false;

      // Status filter
      const matchesStatus = selectedStatus === "All" || order.status === selectedStatus;

      // Channel filter
      const matchesChannel =
        selectedChannel === "All" || detectChannel(order) === selectedChannel;

      // Search filter
      const matchesSearch =
        !activeSearch ||
        order.orderNumber.toLowerCase().includes(activeSearch.toLowerCase()) ||
        order.customer.name.toLowerCase().includes(activeSearch.toLowerCase()) ||
        order.customer.phone.toLowerCase().includes(activeSearch.toLowerCase()) ||
        order.items.some((i) => i.name.toLowerCase().includes(activeSearch.toLowerCase()));

      return matchesStatus && matchesChannel && matchesSearch;
    });
  }, [orders, selectedStatus, selectedChannel, activeSearch, isDeliveryOnly]);

  // Count: new + preparing (for the red badge on sidebar)
  const pendingCount = orders.filter(
    (o) => o.status === "Order Confirmed" || o.status === "Preparing in Kitchen"
  ).length;

  // ── Tab redirect map ─────────────────────────────────────────────────────────
  const tabRedirectMap: Record<string, { id: string; name: string }> = {
    report: { id: "reports", name: "Report" },
    reports: { id: "reports", name: "Report" },
    dish: { id: "dishes", name: "Dishes" },
    dishes: { id: "dishes", name: "Dishes" },
    menu: { id: "dishes", name: "Dishes" },
    customer: { id: "customers", name: "Customer" },
    customers: { id: "customers", name: "Customer" },
    pos: { id: "pos", name: "Point of Sale" },
    analytics: { id: "analytics", name: "Analytics" },
    inventory: { id: "product", name: "Inventory" },
    stock: { id: "product", name: "Inventory" },
    product: { id: "product", name: "Inventory" },
    products: { id: "product", name: "Inventory" },
    station: { id: "station", name: "Kitchen" },
    kitchen: { id: "station", name: "Kitchen" },
    setting: { id: "settings", name: "Setting" },
    settings: { id: "settings", name: "Setting" },
    dashboard: { id: "dashboard", name: "Dashboard" },
  };

  const normalizedFilter = (searchFilter || "").trim().toLowerCase();
  const matchedOtherTab = tabRedirectMap[normalizedFilter];

  // ── Status badge renderer ───────────────────────────────────────────────────
  const getStatusBadge = (status: Order["status"]) => {
    const cfg = STATUS_CONFIG[status] ?? {
      color: "bg-slate-100 text-slate-600 border-slate-200",
      dot: "bg-slate-400",
    };
    const cfg2 = cfg as typeof STATUS_CONFIG[keyof typeof STATUS_CONFIG];
    return (
      <span
        className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-bold border ${cfg2.color}`}
      >
        <span className={`w-1.5 h-1.5 rounded-full ${cfg2.dot}`} />
        {STATUS_CONFIG[status as keyof typeof STATUS_CONFIG]?.label ?? status}
      </span>
    );
  };

  // ── Channel badge renderer ──────────────────────────────────────────────────
  const getChannelBadge = (order: Order) => {
    const ch = detectChannel(order);
    const map: Record<string, string> = {
      "Dine-in": "bg-teal-50 text-teal-700 border-teal-200",
      Takeaway: "bg-orange-50 text-orange-700 border-orange-200",
      Delivery: "bg-blue-50 text-blue-700 border-blue-200",
      "3rd Party": "bg-purple-50 text-purple-700 border-purple-200",
    };
    return (
      <span
        className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] font-bold border ${map[ch]}`}
      >
        {ch === "Dine-in" && <Store className="w-3 h-3" />}
        {ch === "Takeaway" && <ShoppingBag className="w-3 h-3" />}
        {ch === "Delivery" && <Truck className="w-3 h-3" />}
        {ch === "3rd Party" && <Smartphone className="w-3 h-3" />}
        {ch}
      </span>
    );
  };

  return (
    <div className="space-y-4">
      {/* ── Toast Alert ─────────────────────────────────────────────────────── */}
      {toastMessage && (
        <div
          className={`fixed bottom-6 right-6 z-50 flex items-center gap-2.5 px-4 py-3 rounded-2xl shadow-xl border animate-slideUp text-xs font-semibold ${
            toastType === "success"
              ? "bg-slate-900 text-white border-emerald-500/30"
              : toastType === "error"
              ? "bg-rose-900 text-white border-rose-700"
              : "bg-slate-900 text-white border-blue-500/30"
          }`}
        >
          {toastType === "success" && <CheckCircle2 className="w-4 h-4 text-emerald-400" />}
          {toastType === "error" && <AlertTriangle className="w-4 h-4 text-rose-400" />}
          {toastType === "info" && <Receipt className="w-4 h-4 text-blue-400" />}
          <span>{toastMessage}</span>
        </div>
      )}

      {/* ── Smart Sidebar Routing Banner ─────────────────────────────────────── */}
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
                You searched for &ldquo;{searchFilter}&rdquo;. Click to jump directly to the{" "}
                {matchedOtherTab.name} sidebar tab.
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
                <span>Go to {matchedOtherTab.name}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>
      )}

      {/* ── View Mode Switcher: POS Terminal vs Orders Queue ───────────────── */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl p-2.5 sm:p-3 border border-gray-100 dark:border-slate-800 shadow-xs flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
        <div className="grid grid-cols-2 sm:flex sm:items-center gap-1.5 p-1 bg-slate-100 dark:bg-slate-800 rounded-xl w-full sm:w-auto">
          <button
            onClick={() => setViewMode("pos")}
            className={`px-3 sm:px-4 py-2 rounded-lg text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
              viewMode === "pos"
                ? "bg-white dark:bg-slate-700 text-emerald-800 dark:text-emerald-300 shadow-xs"
                : "text-slate-600 dark:text-slate-400 hover:text-slate-900"
            }`}
          >
            <Store className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
            <span>POS Terminal</span>
            <span className="text-[9px] bg-emerald-100 text-emerald-800 px-1.5 rounded-full font-bold shrink-0">
              LIVE
            </span>
          </button>

          <button
            onClick={() => setViewMode("table")}
            className={`px-3 sm:px-4 py-2 rounded-lg text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
              viewMode === "table"
                ? "bg-emerald-600 text-white shadow-xs"
                : "text-slate-600 dark:text-slate-400 hover:text-slate-900"
            }`}
          >
            <ShoppingBag className="w-3.5 h-3.5 shrink-0" />
            <span>Orders Queue</span>
            {pendingCount > 0 && (
              <span className="text-[9px] bg-rose-500 text-white px-1.5 py-0.5 rounded-full font-bold shrink-0 animate-pulse">
                {pendingCount}
              </span>
            )}
          </button>
        </div>

        <div className="text-[11px] text-gray-400 font-semibold px-2 hidden sm:flex items-center gap-1.5">
          <span
            className={`w-2 h-2 rounded-full ${
              viewMode === "table" ? "bg-emerald-500 animate-pulse" : "bg-slate-300"
            }`}
          />
          {viewMode === "pos"
            ? "Counter Cashier & Live Order Line Terminal"
            : "Multi-Channel Order Management & Dispatch"}
        </div>
      </div>

      {/* ── VIEW 1: POINT OF SALE ─────────────────────────────────────────────── */}
      {viewMode === "pos" && (
        <div className="animate-fadeIn">
          <POSTab searchFilter={searchFilter} />
        </div>
      )}

      {/* ── VIEW 2: ORDERS MANAGEMENT QUEUE ──────────────────────────────────── */}
      {viewMode === "table" && (
        <div className="space-y-4 animate-fadeIn">
          {/* ── Status Filter Tabs ─────────────────────────────────────────────── */}
          <div className="bg-white dark:bg-slate-900 rounded-2xl p-3 sm:p-4 border border-slate-200/90 dark:border-slate-800 shadow-2xs flex flex-col gap-3">
            {/* Status tabs */}
            <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar scroll-smooth pb-0.5">
              {statusTabs.map((st) => {
                const count =
                  st === "All"
                    ? (isDeliveryOnly
                        ? orders.filter((o) => o.status === "Out for Delivery")
                        : orders
                      ).length
                    : orders.filter((o) => o.status === st).length;

                const cfg = st !== "All" ? STATUS_CONFIG[st as keyof typeof STATUS_CONFIG] : null;
                const isActive = selectedStatus === st;

                return (
                  <button
                    key={st}
                    onClick={() => setSelectedStatus(st)}
                    className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all shrink-0 flex items-center gap-1.5 cursor-pointer whitespace-nowrap active:scale-95 touch-manipulation ${
                      isActive
                        ? cfg
                          ? `bg-gradient-to-r ${cfg.tabActive} text-white shadow-sm`
                          : "bg-gradient-to-r from-emerald-600 to-teal-600 text-white shadow-sm"
                        : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700"
                    }`}
                  >
                    {cfg && (
                      <span
                        className={`w-1.5 h-1.5 rounded-full ${
                          isActive ? "bg-white/70" : cfg.dot
                        }`}
                      />
                    )}
                    <span>{st === "All" ? "All Orders" : cfg?.shortLabel ?? st}</span>
                    <span
                      className={`text-[10px] px-1.5 py-0.5 rounded-full font-bold ${
                        isActive ? "bg-white/20 text-white" : "bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300"
                      } ${(st === "Order Confirmed" || st === "Preparing in Kitchen") && count > 0 ? "!bg-rose-500 !text-white" : ""}`}
                    >
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Channel filter + search bar */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
              {/* Channel tabs */}
              <div className="flex items-center gap-1 overflow-x-auto no-scrollbar">
                {channelTabs.map((ch) => (
                  <button
                    key={ch}
                    onClick={() => setSelectedChannel(ch)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all shrink-0 flex items-center gap-1 cursor-pointer ${
                      selectedChannel === ch
                        ? "bg-slate-900 dark:bg-white text-white dark:text-slate-900 shadow-xs"
                        : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200"
                    }`}
                  >
                    {ch === "Dine-in" && <Store className="w-3 h-3" />}
                    {ch === "Takeaway" && <ShoppingBag className="w-3 h-3" />}
                    {ch === "Delivery" && <Truck className="w-3 h-3" />}
                    {ch === "3rd Party" && <Smartphone className="w-3 h-3" />}
                    {ch === "All" && <Layers className="w-3 h-3" />}
                    <span>{ch}</span>
                  </button>
                ))}
              </div>

              {/* Search within orders */}
              <div className="relative flex-1 min-w-[180px]">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-400 pointer-events-none" />
                <input
                  type="text"
                  value={localSearch}
                  onChange={(e) => setLocalSearch(e.target.value)}
                  placeholder="Search order #, name, dish..."
                  className="w-full pl-8 pr-8 py-2 text-xs rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-white outline-none focus:border-emerald-500 transition-all"
                />
                {localSearch && (
                  <button
                    onClick={() => setLocalSearch("")}
                    className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>

              {/* Live sync indicator */}
              <div className="text-[11px] text-slate-400 font-semibold flex items-center gap-1.5 shrink-0">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                <span>Active Live Sync</span>
              </div>
            </div>
          </div>

          {/* ── Orders Container ───────────────────────────────────────────── */}
          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/90 dark:border-slate-800 shadow-2xs overflow-hidden">
            {/* Container Header */}
            <div className="px-4 sm:px-5 py-3.5 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between gap-3">
              <div>
                <div className="flex items-center gap-2">
                  <h2 className="text-sm font-extrabold text-slate-900 dark:text-white">
                    Customer Orders Queue
                  </h2>
                  <span className="text-[10px] font-bold text-slate-500 bg-slate-100 dark:bg-slate-800 dark:text-slate-400 px-2 py-0.5 rounded-full">
                    {filteredOrders.length}
                  </span>
                  {pendingCount > 0 && (
                    <span className="text-[10px] font-bold text-white bg-rose-500 px-2 py-0.5 rounded-full animate-pulse">
                      {pendingCount} pending
                    </span>
                  )}
                </div>
                <p className="text-[11px] sm:text-xs text-slate-500 dark:text-slate-400 mt-0.5 hidden sm:block">
                  Real-time synchronization with kitchen dispatch and courier fleet
                </p>
              </div>

              {/* View toggle: Cards vs Table */}
              <div className="flex items-center gap-1 p-1 bg-slate-100 dark:bg-slate-800 rounded-xl shrink-0">
                <button
                  onClick={() => { setDisplayStyle("cards"); setUserToggledStyle(true); }}
                  className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-all flex items-center gap-1 cursor-pointer ${
                    displayStyle === "cards"
                      ? "bg-white dark:bg-slate-700 text-emerald-800 dark:text-emerald-300 shadow-xs"
                      : "text-slate-600 dark:text-slate-400 hover:text-slate-900"
                  }`}
                  title="Mobile Card Layout"
                >
                  <Smartphone className="w-3.5 h-3.5 text-emerald-600" />
                  <span className="hidden xs:inline">Cards</span>
                </button>
                <button
                  onClick={() => { setDisplayStyle("table"); setUserToggledStyle(true); }}
                  className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-all flex items-center gap-1 cursor-pointer ${
                    displayStyle === "table"
                      ? "bg-white dark:bg-slate-700 text-emerald-800 dark:text-emerald-300 shadow-xs"
                      : "text-slate-600 dark:text-slate-400 hover:text-slate-900"
                  }`}
                  title="Full Table Layout"
                >
                  <Monitor className="w-3.5 h-3.5 text-blue-600" />
                  <span className="hidden xs:inline">Table</span>
                </button>
              </div>
            </div>

            {/* ── CARDS VIEW ─────────────────────────────────────────────── */}
            {displayStyle === "cards" ? (
              <div className="p-3 sm:p-4 grid grid-cols-1 md:grid-cols-2 gap-3.5 bg-slate-50/40 dark:bg-slate-900/40">
                {filteredOrders.length === 0 ? (
                  <div className="col-span-full py-16 text-center text-slate-400">
                    <Package className="w-10 h-10 mx-auto mb-3 opacity-30" />
                    <p className="font-semibold text-sm">No orders match your filters.</p>
                    <p className="text-xs mt-1 opacity-70">Try adjusting the status tab or channel filter.</p>
                  </div>
                ) : (
                  filteredOrders.map((order) => {
                    const next = getNextStatus(order.status);
                    const channel = detectChannel(order);
                    const itemCount = order.items.reduce((acc, i) => acc + i.quantity, 0);

                    return (
                      <div
                        key={order.id}
                        className="group bg-white dark:bg-slate-800 rounded-2xl p-4 border border-slate-200/90 dark:border-slate-700 shadow-2xs space-y-3 transition-all duration-200 hover:shadow-md hover:border-emerald-300 active:scale-[0.99] touch-manipulation relative overflow-hidden"
                      >
                        {/* Top accent bar */}
                        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-emerald-500/20 via-teal-500/30 to-transparent group-hover:from-emerald-500 group-hover:via-teal-500 transition-all duration-300" />

                        {/* Row 1: Order # + Status */}
                        <div className="flex items-start justify-between gap-2 pt-0.5">
                          <div>
                            <div className="flex items-center gap-1.5 flex-wrap">
                              <span className="font-mono font-black text-sm text-slate-900 dark:text-white group-hover:text-emerald-700 transition-colors">
                                #{order.orderNumber}
                              </span>
                              <span className="text-[10px] text-slate-400 font-medium flex items-center gap-0.5">
                                <Clock className="w-3 h-3" />
                                {new Date(order.createdAt).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                              </span>
                              {getChannelBadge(order)}
                            </div>
                            <div className="font-extrabold text-slate-800 dark:text-slate-200 text-xs mt-0.5">
                              {order.customer.name}
                            </div>
                          </div>
                          <div>{getStatusBadge(order.status)}</div>
                        </div>

                        {/* Row 2: Phone + Delivery partner */}
                        <div className="flex items-center justify-between text-xs py-2 px-3 bg-slate-50 dark:bg-slate-700/50 rounded-xl border border-slate-100 dark:border-slate-700">
                          <div className="flex items-center gap-1.5 text-slate-600 dark:text-slate-300 font-semibold text-[11px]">
                            <Phone className="w-3 h-3 text-slate-400" />
                            <span>{order.customer.phone || "+855 12 000 000"}</span>
                          </div>
                          <div className="flex items-center gap-1.5 text-slate-700 dark:text-slate-300 font-semibold text-[11px]">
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
                            <span>{order.deliveryPartner || "In-House Fleet"}</span>
                          </div>
                        </div>

                        {/* Row 3: Dishes ordered */}
                        <div className="space-y-1 text-xs">
                          <div className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider flex items-center gap-1">
                            <UtensilsCrossed className="w-3 h-3 text-emerald-600" />
                            <span>Dishes Ordered ({itemCount}):</span>
                          </div>
                          <div className="text-slate-700 dark:text-slate-300 font-medium text-[11px] leading-relaxed bg-amber-50/50 dark:bg-amber-950/20 p-2.5 rounded-xl border border-amber-100/70 dark:border-amber-900/30">
                            {order.items.map((i) => `${i.quantity}× ${i.name}`).join(" • ")}
                          </div>
                        </div>

                        {/* Row 4: Address + ETA */}
                        {channel !== "Dine-in" && (
                          <div className="flex items-center gap-2 text-[11px] text-slate-500 dark:text-slate-400">
                            <MapPin className="w-3 h-3 text-slate-400 shrink-0" />
                            <span className="truncate">{order.customer.address}</span>
                            {order.estimatedDeliveryTime && order.estimatedDeliveryTime !== "Table 4" && (
                              <>
                                <Timer className="w-3 h-3 text-slate-400 shrink-0 ml-1" />
                                <span className="shrink-0">{order.estimatedDeliveryTime}</span>
                              </>
                            )}
                          </div>
                        )}

                        {/* Row 5: Bill + Actions */}
                        <div className="pt-2 border-t border-slate-100 dark:border-slate-700 flex items-center justify-between gap-2">
                          <div>
                            <span className="text-[10px] text-slate-400 block font-semibold">Total Bill</span>
                            <span className="text-base font-black text-emerald-600 leading-tight">
                              ${(order.bill?.total ?? 0).toFixed(2)}
                            </span>
                            <span className="text-[10px] text-slate-400 ml-1 font-medium">
                              ({order.bill?.paymentMethod || "Cash"})
                            </span>
                          </div>

                          <div className="flex items-center gap-1.5 flex-wrap justify-end">
                            {/* Inspect */}
                            <button
                              onClick={() => { setInspectOrder(order); onSelectOrder?.(order); }}
                              className="px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 active:scale-95 text-slate-700 dark:text-slate-200 text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 touch-manipulation"
                              title="Inspect Full Details"
                            >
                              <Eye className="w-3.5 h-3.5 text-slate-500 dark:text-slate-400" />
                              <span>Inspect</span>
                            </button>

                            {/* Print */}
                            {canPrint && (
                              <button
                                onClick={() => handlePrint(order)}
                                className="p-1.5 rounded-xl bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 text-slate-500 dark:text-slate-400 transition-all cursor-pointer"
                                title="Print Receipt"
                              >
                                <Printer className="w-3.5 h-3.5" />
                              </button>
                            )}

                            {/* Cancel */}
                            {canCancel && order.status !== "Delivered" && order.status !== "Cancelled" && (
                              <button
                                onClick={() => { setShowCancelModal(order); setCancelReason(""); }}
                                className="p-1.5 rounded-xl bg-rose-50 hover:bg-rose-100 dark:bg-rose-950/40 text-rose-600 transition-all cursor-pointer"
                                title="Cancel Order"
                              >
                                <Ban className="w-3.5 h-3.5" />
                              </button>
                            )}

                            {/* Assign Driver */}
                            {canAssignDriver && order.status === "Out for Delivery" && (
                              <button
                                onClick={() => setShowDriverModal(order)}
                                className="p-1.5 rounded-xl bg-purple-50 hover:bg-purple-100 dark:bg-purple-950/40 text-purple-600 transition-all cursor-pointer"
                                title="Assign Driver"
                              >
                                <UserPlus className="w-3.5 h-3.5" />
                              </button>
                            )}

                            {/* Refund */}
                            {canRefund && order.status === "Delivered" && (
                              <button
                                onClick={() => setShowRefundModal(order)}
                                className="p-1.5 rounded-xl bg-amber-50 hover:bg-amber-100 dark:bg-amber-950/40 text-amber-600 transition-all cursor-pointer"
                                title="Issue Refund"
                              >
                                <RefreshCw className="w-3.5 h-3.5" />
                              </button>
                            )}

                            {/* Advance */}
                            {next && (
                              <button
                                onClick={() => handleAdvanceStatus(order)}
                                className="px-3 py-1.5 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 active:scale-95 text-white text-xs font-bold shadow-sm transition-all flex items-center gap-1 cursor-pointer touch-manipulation"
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
              /* ── TABLE VIEW ─────────────────────────────────────────────── */
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs min-w-[820px]">
                  <thead className="bg-slate-50 dark:bg-slate-800/60 text-slate-500 dark:text-slate-400 font-bold uppercase tracking-wider text-[10px] border-b border-slate-100 dark:border-slate-800">
                    <tr>
                      <th className="px-5 py-3.5">Order ID & Time</th>
                      <th className="px-4 py-3.5">Customer</th>
                      <th className="px-4 py-3.5">Channel</th>
                      <th className="px-4 py-3.5">Dishes</th>
                      <th className="px-4 py-3.5">Total & Payment</th>
                      <th className="px-4 py-3.5">Courier</th>
                      <th className="px-4 py-3.5">Status</th>
                      <th className="px-5 py-3.5 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                    {filteredOrders.length === 0 ? (
                      <tr>
                        <td colSpan={8} className="px-5 py-16 text-center text-slate-500">
                          <Package className="w-8 h-8 mx-auto mb-2 opacity-40" />
                          <p className="font-semibold text-sm">No orders match your current filters.</p>
                          <p className="text-[11px] text-slate-400 mt-1">
                            Try a different status tab or channel filter.
                          </p>
                        </td>
                      </tr>
                    ) : (
                      filteredOrders.map((order) => {
                        const next = getNextStatus(order.status);
                        const itemCount = order.items.reduce((acc, i) => acc + i.quantity, 0);

                        return (
                          <tr
                            key={order.id}
                            className="hover:bg-slate-50/70 dark:hover:bg-slate-800/40 transition-colors"
                          >
                            {/* Order ID */}
                            <td className="px-5 py-4 font-mono font-bold text-slate-900 dark:text-white">
                              <div>#{order.orderNumber}</div>
                              <div className="text-[10px] text-slate-400 font-sans font-normal mt-0.5 flex items-center gap-1">
                                <Calendar className="w-3 h-3" />
                                <span>
                                  {new Date(order.createdAt).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                                </span>
                              </div>
                            </td>

                            {/* Customer */}
                            <td className="px-4 py-4">
                              <div className="font-bold text-slate-800 dark:text-slate-200">
                                {order.customer.name}
                              </div>
                              <div className="text-[11px] text-slate-400">{order.customer.phone}</div>
                            </td>

                            {/* Channel */}
                            <td className="px-4 py-4">
                              {getChannelBadge(order)}
                            </td>

                            {/* Dishes */}
                            <td className="px-4 py-4">
                              <div className="font-bold text-slate-700 dark:text-slate-300">
                                {itemCount} {itemCount === 1 ? "dish" : "dishes"}
                              </div>
                              <div className="text-[11px] text-slate-400 truncate max-w-[180px]">
                                {order.items.map((i) => i.name).join(", ")}
                              </div>
                            </td>

                            {/* Total & Payment */}
                            <td className="px-4 py-4 font-bold text-emerald-600">
                              ${(order.bill?.total ?? 0).toFixed(2)}
                              <div className="text-[10px] text-slate-400 font-normal">
                                {order.bill?.paymentMethod || "Cash"}
                              </div>
                            </td>

                            {/* Courier */}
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
                                <span className="font-semibold text-slate-700 dark:text-slate-300 text-[11px]">
                                  {order.deliveryPartner || "In-House Fleet"}
                                </span>
                              </div>
                              {order.driver && (
                                <div className="text-[10px] text-slate-400 mt-0.5 flex items-center gap-1">
                                  <Star className="w-2.5 h-2.5 text-amber-400 fill-amber-400" />
                                  {order.driver.name} ({order.driver.rating})
                                </div>
                              )}
                            </td>

                            {/* Status */}
                            <td className="px-4 py-4">
                              {getStatusBadge(order.status)}
                            </td>

                            {/* Actions */}
                            <td className="px-5 py-4 text-right">
                              <div className="flex items-center justify-end gap-1.5 flex-wrap">
                                {/* Inspect */}
                                <button
                                  onClick={() => { setInspectOrder(order); onSelectOrder?.(order); }}
                                  className="p-2 rounded-xl bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 text-slate-600 hover:text-slate-900 transition-all cursor-pointer"
                                  title="Inspect Order"
                                >
                                  <Eye className="w-4 h-4" />
                                </button>

                                {/* Print */}
                                {canPrint && (
                                  <button
                                    onClick={() => handlePrint(order)}
                                    className="p-2 rounded-xl bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 text-slate-600 hover:text-slate-900 transition-all cursor-pointer"
                                    title="Print Receipt"
                                  >
                                    <Printer className="w-4 h-4" />
                                  </button>
                                )}

                                {/* Cancel */}
                                {canCancel && order.status !== "Delivered" && order.status !== "Cancelled" && (
                                  <button
                                    onClick={() => { setShowCancelModal(order); setCancelReason(""); }}
                                    className="p-2 rounded-xl bg-rose-50 hover:bg-rose-100 dark:bg-rose-950/40 text-rose-600 transition-all cursor-pointer"
                                    title="Cancel Order"
                                  >
                                    <Ban className="w-4 h-4" />
                                  </button>
                                )}

                                {/* Assign driver */}
                                {canAssignDriver && order.status === "Out for Delivery" && (
                                  <button
                                    onClick={() => setShowDriverModal(order)}
                                    className="p-2 rounded-xl bg-purple-50 hover:bg-purple-100 dark:bg-purple-950/40 text-purple-600 transition-all cursor-pointer"
                                    title="Assign Driver"
                                  >
                                    <UserPlus className="w-4 h-4" />
                                  </button>
                                )}

                                {/* Refund */}
                                {canRefund && order.status === "Delivered" && (
                                  <button
                                    onClick={() => setShowRefundModal(order)}
                                    className="p-2 rounded-xl bg-amber-50 hover:bg-amber-100 dark:bg-amber-950/40 text-amber-600 transition-all cursor-pointer"
                                    title="Issue Refund"
                                  >
                                    <RefreshCw className="w-4 h-4" />
                                  </button>
                                )}

                                {/* Advance status */}
                                {next && (
                                  <button
                                    onClick={() => handleAdvanceStatus(order)}
                                    className="px-3 py-1.5 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white text-xs font-bold shadow-sm transition-all flex items-center gap-1.5 cursor-pointer"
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

      {/* ── Global Order Detail Modal ───────────────────────────────────────── */}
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

      {/* ── Cancel Confirmation Modal ──────────────────────────────────────── */}
      {showCancelModal && (
        <div
          onClick={(e) => { if (e.target === e.currentTarget) setShowCancelModal(null); }}
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md bg-white dark:bg-slate-900 rounded-3xl p-6 border border-gray-100 dark:border-slate-800 shadow-2xl space-y-5 my-auto"
          >
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-2xl bg-rose-100 dark:bg-rose-950/40 text-rose-600 flex items-center justify-center">
                  <Ban className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-sm font-black text-gray-900 dark:text-white">
                    Cancel Order #{showCancelModal.orderNumber}
                  </h3>
                  <p className="text-[11px] text-gray-500 dark:text-slate-400 mt-0.5">
                    This action cannot be undone. Customer will be notified.
                  </p>
                </div>
              </div>
              <button
                onClick={() => setShowCancelModal(null)}
                className="p-2 rounded-xl hover:bg-gray-100 dark:hover:bg-slate-800 text-gray-400 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-gray-700 dark:text-slate-300 flex items-center gap-1.5">
                <ChevronDown className="w-3.5 h-3.5" />
                Cancellation Reason
              </label>
              <select
                value={cancelReason}
                onChange={(e) => setCancelReason(e.target.value)}
                className="w-full px-3.5 py-2.5 text-xs bg-gray-50 dark:bg-slate-800 rounded-xl border border-gray-200 dark:border-slate-700 text-gray-800 dark:text-white outline-none focus:border-rose-500"
              >
                <option value="">Select a reason...</option>
                <option value="Customer requested cancellation">Customer requested cancellation</option>
                <option value="Item out of stock">Item out of stock</option>
                <option value="Restaurant too busy / capacity">Restaurant too busy / capacity</option>
                <option value="Duplicate order">Duplicate order</option>
                <option value="Payment failed">Payment failed</option>
                <option value="Other">Other</option>
              </select>
            </div>

            <div className="flex items-center gap-2 pt-2">
              <button
                onClick={() => setShowCancelModal(null)}
                className="flex-1 py-2.5 rounded-xl bg-gray-100 dark:bg-slate-800 text-gray-700 dark:text-slate-200 text-xs font-bold hover:bg-gray-200 transition-all cursor-pointer"
              >
                Keep Order
              </button>
              <button
                onClick={() => handleCancel(showCancelModal, cancelReason)}
                disabled={!cancelReason}
                className="flex-1 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold transition-all cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-1.5"
              >
                <Ban className="w-3.5 h-3.5" />
                Confirm Cancellation
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ── Assign Driver Modal ─────────────────────────────────────────────── */}
      {showDriverModal && (
        <div
          onClick={(e) => { if (e.target === e.currentTarget) setShowDriverModal(null); }}
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md bg-white dark:bg-slate-900 rounded-3xl p-6 border border-gray-100 dark:border-slate-800 shadow-2xl space-y-5 my-auto"
          >
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-2xl bg-purple-100 dark:bg-purple-950/40 text-purple-600 flex items-center justify-center">
                  <UserPlus className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-sm font-black text-gray-900 dark:text-white">
                    Assign Driver — #{showDriverModal.orderNumber}
                  </h3>
                  <p className="text-[11px] text-gray-500 dark:text-slate-400 mt-0.5">
                    Select from available dispatch team
                  </p>
                </div>
              </div>
              <button
                onClick={() => setShowDriverModal(null)}
                className="p-2 rounded-xl hover:bg-gray-100 dark:hover:bg-slate-800 text-gray-400 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-2">
              {DEMO_DRIVERS.map((driver) => (
                <button
                  key={driver.id}
                  onClick={() => {
                    triggerToast(`Driver ${driver.name} assigned to #${showDriverModal.orderNumber}`, "success");
                    setShowDriverModal(null);
                  }}
                  className="w-full p-3.5 rounded-2xl border border-gray-200 dark:border-slate-700 hover:border-purple-400 hover:bg-purple-50 dark:hover:bg-purple-950/20 transition-all cursor-pointer text-left flex items-center justify-between gap-3"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-xl bg-purple-100 dark:bg-purple-950/40 text-purple-700 flex items-center justify-center font-black text-sm">
                      {driver.name.charAt(0)}
                    </div>
                    <div>
                      <div className="font-bold text-xs text-gray-900 dark:text-white">{driver.name}</div>
                      <div className="text-[11px] text-gray-500 dark:text-slate-400">{driver.phone} · {driver.vehicle}</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-1 text-[11px] font-bold text-amber-600">
                    <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                    {driver.rating}
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ── Refund Modal ────────────────────────────────────────────────────── */}
      {showRefundModal && (
        <div
          onClick={(e) => { if (e.target === e.currentTarget) setShowRefundModal(null); }}
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md bg-white dark:bg-slate-900 rounded-3xl p-6 border border-gray-100 dark:border-slate-800 shadow-2xl space-y-5 my-auto"
          >
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-2xl bg-amber-100 dark:bg-amber-950/40 text-amber-600 flex items-center justify-center">
                  <RefreshCw className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-sm font-black text-gray-900 dark:text-white">
                    Issue Refund — #{showRefundModal.orderNumber}
                  </h3>
                  <p className="text-[11px] text-gray-500 dark:text-slate-400 mt-0.5">
                    Total paid: <span className="font-bold text-emerald-600">${(showRefundModal.bill?.total ?? 0).toFixed(2)}</span>
                  </p>
                </div>
              </div>
              <button
                onClick={() => setShowRefundModal(null)}
                className="p-2 rounded-xl hover:bg-gray-100 dark:hover:bg-slate-800 text-gray-400 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-4 rounded-2xl bg-amber-50 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-900 space-y-2">
              {[
                { label: "Full Refund", amount: showRefundModal.bill?.total ?? 0 },
                { label: "Partial — Food Only", amount: showRefundModal.bill?.subtotal ?? 0 },
                { label: "Delivery Fee Only", amount: showRefundModal.bill?.deliveryFee ?? 1.5 },
              ].map((opt) => (
                <button
                  key={opt.label}
                  onClick={() => {
                    triggerToast(`Refund of $${opt.amount.toFixed(2)} (${opt.label}) initiated for #${showRefundModal.orderNumber}`, "info");
                    setShowRefundModal(null);
                  }}
                  className="w-full px-4 py-3 rounded-xl bg-white dark:bg-slate-800 border border-amber-200 dark:border-amber-800 hover:border-amber-500 hover:bg-amber-50/50 text-left text-xs font-bold flex items-center justify-between cursor-pointer transition-all"
                >
                  <span className="flex items-center gap-2 text-gray-800 dark:text-white">
                    <CheckSquare className="w-4 h-4 text-amber-500" />
                    {opt.label}
                  </span>
                  <span className="text-amber-600 font-black">${opt.amount.toFixed(2)}</span>
                </button>
              ))}
            </div>

            <button
              onClick={() => setShowRefundModal(null)}
              className="w-full py-2.5 rounded-xl bg-gray-100 dark:bg-slate-800 text-gray-700 dark:text-slate-200 text-xs font-bold hover:bg-gray-200 transition-all cursor-pointer"
            >
              Cancel
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
