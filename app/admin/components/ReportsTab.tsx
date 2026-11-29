"use client";

import React, { useState, useMemo } from "react";
import {
  TrendingUp,
  DollarSign,
  ShoppingBag,
  Package,
  Users,
  Calendar,
  Download,
  Printer,
  Search,
  Filter,
  ArrowUpRight,
  ArrowDownRight,
  Sparkles,
  Clock,
  CheckCircle2,
  AlertTriangle,
  AlertCircle,
  ChefHat,
  Truck,
  Percent,
  Star,
  Layers,
  FileText,
  RefreshCw,
  FileSpreadsheet,
  Plus,
  ChevronRight,
  ChevronDown,
  ChevronUp,
  X,
  ExternalLink,
  ShieldCheck,
  CreditCard,
  QrCode,
  Banknote,
  Smartphone,
  Heart,
  Award,
  Database,
  Lock,
} from "lucide-react";
import { useOrders } from "../../context/OrderContext";
import { getPeriodReportData, PeriodKey } from "./reportsData";

export type ReportType = "sales" | "orders" | "inventory" | "customers";

interface ReportsTabProps {
  activeSubTab?: ReportType;
  onSubTabChange?: (tab: ReportType) => void;
  searchFilter?: string;
  onNavigateDashboard?: () => void;
}

export default function ReportsTab({
  activeSubTab = "sales",
  onSubTabChange,
  searchFilter = "",
  onNavigateDashboard,
}: ReportsTabProps) {
  const { orders } = useOrders();
  const [currentTab, setCurrentTab] = useState<ReportType>(activeSubTab);
  const [timeRange, setTimeRange] = useState<PeriodKey>("month");
  const [isCustomDateOpen, setIsCustomDateOpen] = useState(false);
  const [customStartDate, setCustomStartDate] = useState("2026-11-01");
  const [customEndDate, setCustomEndDate] = useState("2026-11-10");
  const [showDiscrepancyLog, setShowDiscrepancyLog] = useState(false);
  const [showCostAllocation, setShowCostAllocation] = useState(false);
  const [showChannelBreakdown, setShowChannelBreakdown] = useState(false);
  const [lastSyncTime, setLastSyncTime] = useState("Nov 10, 2026, 15:45:12 ICT");
  const auditedBy = "khun (Owner / Super Admin)";
  const [localSearch, setLocalSearch] = useState(searchFilter);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Sync prop changes if parent controls subTab
  React.useEffect(() => {
    if (activeSubTab) {
      setCurrentTab(activeSubTab);
    }
  }, [activeSubTab]);

  const handleSelectTab = (tab: ReportType) => {
    setCurrentTab(tab);
    if (onSubTabChange) {
      onSubTabChange(tab);
    }
  };

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  const handleRefresh = () => {
    setIsRefreshing(true);
    setTimeout(() => {
      setIsRefreshing(false);
      const nowStr =
        new Date().toLocaleDateString("en-US", {
          month: "short",
          day: "numeric",
          year: "numeric",
        }) +
        ", " +
        new Date().toLocaleTimeString("en-US", { hour12: false }) +
        " ICT";
      setLastSyncTime(nowStr);
      showToast("Live reconciliation indices and metadata updated successfully.");
    }, 700);
  };

  const handleTimeRangeChange = (val: PeriodKey) => {
    setTimeRange(val);
    if (val === "custom") setIsCustomDateOpen(true);
  };

  const reportData = useMemo(
    () => getPeriodReportData(timeRange, customStartDate, customEndDate),
    [timeRange, customStartDate, customEndDate]
  );

  const filteredTransactions = useMemo(() => {
    const q = localSearch.trim().toLowerCase();
    if (!q) return reportData.sales.transactions;
    return reportData.sales.transactions.filter(
      (t) =>
        t.txId.toLowerCase().includes(q) ||
        t.customer.toLowerCase().includes(q) ||
        t.channel.toLowerCase().includes(q) ||
        t.payment.toLowerCase().includes(q) ||
        t.date.toLowerCase().includes(q)
    );
  }, [reportData.sales.transactions, localSearch]);

  const filteredAuditTrail = useMemo(() => {
    const q = localSearch.trim().toLowerCase();
    if (!q) return reportData.orders.auditTrail;
    return reportData.orders.auditTrail.filter(
      (o) =>
        o.orderId.toLowerCase().includes(q) ||
        o.customer.toLowerCase().includes(q) ||
        o.channel.toLowerCase().includes(q) ||
        o.items.toLowerCase().includes(q) ||
        o.station.toLowerCase().includes(q)
    );
  }, [reportData.orders.auditTrail, localSearch]);

  const filteredIngredients = useMemo(() => {
    const q = localSearch.trim().toLowerCase();
    if (!q) return reportData.inventory.ingredients;
    return reportData.inventory.ingredients.filter(
      (i) =>
        i.name.toLowerCase().includes(q) ||
        i.category.toLowerCase().includes(q) ||
        i.status.toLowerCase().includes(q)
    );
  }, [reportData.inventory.ingredients, localSearch]);

  const filteredTopDiners = useMemo(() => {
    const q = localSearch.trim().toLowerCase();
    if (!q) return reportData.customers.topDiners;
    return reportData.customers.topDiners.filter(
      (d) =>
        d.name.toLowerCase().includes(q) ||
        d.email.toLowerCase().includes(q) ||
        d.tier.toLowerCase().includes(q) ||
        d.favoriteDish.toLowerCase().includes(q)
    );
  }, [reportData.customers.topDiners, localSearch]);

  const handleExportCSV = () => {
    let csvContent = "data:text/csv;charset=utf-8,";
    if (currentTab === "sales") {
      csvContent += "Transaction ID,Date,Customer,Channel,Payment,Gross Sales,Tax,Discount,Net Revenue,Status\n";
      reportData.sales.transactions.forEach((t) => {
        csvContent += `${t.txId},"${t.date}","${t.customer}","${t.channel}","${t.payment}",${t.gross},${t.tax},${t.discount},${t.net},${t.status}\n`;
      });
    } else if (currentTab === "orders") {
      csvContent += "Order ID,Date,Customer,Channel,Items,Prep Time,Kitchen Station,Status\n";
      reportData.orders.auditTrail.forEach((o) => {
        csvContent += `${o.orderId},"${o.date}","${o.customer}","${o.channel}","${o.items}",${o.prepTime},"${o.station}",${o.status}\n`;
      });
    } else if (currentTab === "inventory") {
      csvContent += "Ingredient Name,Category,Current Stock,Min Threshold,Status,Estimated Cost\n";
      reportData.inventory.ingredients.forEach((i) => {
        csvContent += `"${i.name}","${i.category}",${i.currentStock},${i.minThreshold},${i.status},${i.estimatedCost}\n`;
      });
    } else {
      csvContent += "Diner Name,Email,Tier,Orders Count,Period Spend,Favorite Dish\n";
      reportData.customers.topDiners.forEach((d) => {
        csvContent += `"${d.name}",${d.email},${d.tier},${d.orders},${d.spend},"${d.favoriteDish}"\n`;
      });
    }

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `TastyByte_${currentTab}_report_${timeRange}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    showToast(`Exported ${currentTab.toUpperCase()} (${reportData.periodLabel}) report to CSV.`);
  };

  const handlePrint = () => {
    window.print();
  };

  // Reorder Modal State for Inventory
  const [reorderItem, setReorderItem] = useState<string | null>(null);

  React.useEffect(() => {
    if (!reorderItem) return;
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
  }, [reorderItem]);
  const handleConfirmReorder = () => {
    showToast(`Purchase Order dispatched for ${reorderItem}! Vendor confirmed delivery.`);
    setReorderItem(null);
  };

  // Sub-tabs definition synced dynamically with date period
  const subTabs = useMemo(
    () => [
      {
        id: "sales" as ReportType,
        label: "Sales & Revenue Reports",
        shortLabel: "Sales & Revenue",
        icon: DollarSign,
        badge: reportData.badges.sales,
        color: "emerald",
        desc: "Gross & net revenue, average ticket, payment channels, & hourly sales rushes.",
      },
      {
        id: "orders" as ReportType,
        label: "Order Management Reports",
        shortLabel: "Order Management",
        icon: ShoppingBag,
        badge: reportData.badges.orders,
        color: "blue",
        desc: "Turnaround duration, station fulfillment speed, channel split, & delay audits.",
      },
      {
        id: "inventory" as ReportType,
        label: "Product & Inventory Reports",
        shortLabel: "Product & Inventory",
        icon: Package,
        badge: reportData.badges.inventory,
        color: "amber",
        desc: "Culinary Stars vs Dogs menu matrix, raw ingredient levels, & waste tracking.",
      },
      {
        id: "customers" as ReportType,
        label: "Customer Insights",
        shortLabel: "Customer Insights",
        icon: Users,
        badge: reportData.badges.customers,
        color: "purple",
        desc: "VIP loyalty distribution, retention rates, CSAT sentiment, & patron lifetime value.",
      },
    ],
    [reportData.badges]
  );

  return (
    <div className="space-y-6">
      {/* Toast Alert */}
      {toastMessage && (
        <div className="fixed top-5 right-5 z-50 bg-gray-900 text-white px-4 py-3 rounded-xl shadow-xl flex items-center gap-2.5 text-xs font-semibold animate-in fade-in slide-in-from-top-3 duration-200">
          <CheckCircle2 className="w-4 h-4 text-emerald-400" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Interactive Report Content Breadcrumbs Bar */}
      <nav
        aria-label="Report Section Breadcrumbs"
        className="bg-white rounded-2xl px-4 py-3 border border-gray-100 shadow-[0_2px_8px_rgba(0,0,0,0.02)] flex flex-col md:flex-row md:items-center justify-between gap-3 text-xs"
      >
        <div className="flex flex-wrap items-center gap-1.5 font-medium text-gray-400">
          <button
            type="button"
            onClick={() => onNavigateDashboard && onNavigateDashboard()}
            className="hover:text-[#05a363] text-gray-500 font-semibold transition-colors cursor-pointer"
          >
            Admin
          </button>
          <ChevronRight className="w-3.5 h-3.5 text-gray-300 shrink-0" />
          <button
            type="button"
            onClick={() => handleSelectTab("sales")}
            className="hover:text-[#05a363] text-gray-600 font-semibold transition-colors cursor-pointer"
          >
            Report
          </button>
          <ChevronRight className="w-3.5 h-3.5 text-gray-300 shrink-0" />
          <span className="text-[#05a363] font-bold bg-emerald-50 px-2.5 py-0.5 rounded-lg border border-emerald-200/70">
            {subTabs.find((t) => t.id === currentTab)?.shortLabel}
          </span>
          <ChevronRight className="w-3.5 h-3.5 text-gray-300 shrink-0" />
          <span className="text-gray-500 font-semibold">{reportData.periodLabel}</span>
        </div>

        {/* Report Section Quick Breadcrumb Pills */}
        <div className="flex flex-wrap items-center gap-1.5">
          {subTabs.map((tab) => {
            const Icon = tab.icon;
            const isCurrent = currentTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => handleSelectTab(tab.id)}
                className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl text-[11px] font-bold transition-all cursor-pointer border ${
                  isCurrent
                    ? "bg-[#05a363] text-white border-[#05a363] shadow-xs"
                    : "bg-gray-50 text-gray-600 border-gray-200/80 hover:bg-emerald-50 hover:text-[#05a363] hover:border-emerald-200"
                }`}
              >
                <Icon className="w-3 h-3" />
                <span>{tab.shortLabel}</span>
              </button>
            );
          })}
        </div>
      </nav>

      {/* Header & Action Toolbar */}
      <div className="bg-white rounded-2xl p-5 sm:p-6 border border-gray-100 shadow-[0_2px_8px_rgba(0,0,0,0.02)] flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl sm:text-2xl font-black text-gray-900 tracking-tight flex items-center gap-2.5">
            <span>Reports &amp; Intelligence Hub</span>
            <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 uppercase tracking-wide">
              Live Audited
            </span>
          </h2>
          <p className="text-xs text-gray-500 mt-1 max-w-2xl">
            Analyze multi-channel revenue, kitchen fulfillment times, raw inventory stock alerts, and customer lifetime loyalty.
          </p>
        </div>

        {/* Global Action Toolbar */}
        <div className="flex flex-wrap items-center gap-2.5">
          {/* Timeframe Dropdown matching Screenshot */}
          <div className="relative flex items-center bg-white border border-emerald-400 focus-within:border-emerald-600 focus-within:ring-2 focus-within:ring-emerald-100 rounded-xl px-2.5 py-1 text-xs font-bold text-gray-800 shadow-2xs transition-all">
            <select
              value={timeRange}
              onChange={(e) => handleTimeRangeChange(e.target.value as PeriodKey)}
              className="bg-transparent pr-7 py-0.5 outline-none text-xs font-bold text-gray-800 cursor-pointer appearance-none"
            >
              <option value="month">Standard View (Full Summary)</option>
              <optgroup label="Granularity (Day / Week / Month / Year)">
                <option value="today">Day (Daily Breakdown & Hourly)</option>
                <option value="week">Week (Week-over-Week / WoW)</option>
                <option value="month">Month (Monthly Trajectory & MoM)</option>
                <option value="year">Year (Year-over-Year / YoY Growth)</option>
              </optgroup>
              <optgroup label="Operational Dayparting">
                <option value="shift">Shift Closings (Cash Drawer)</option>
                <option value="weekend">Weekend vs Weekday</option>
              </optgroup>
              <optgroup label="Custom Range">
                <option value="custom">Custom Date Range...</option>
              </optgroup>
            </select>
            <ChevronDown className="w-3.5 h-3.5 text-gray-600 pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2" />
          </div>

          {/* Custom Date Range Picker */}
          {timeRange === "custom" && (
            <div className="flex items-center gap-1.5 bg-gray-50 border border-gray-200 rounded-xl px-2 py-1 text-xs">
              <input
                type="date"
                value={customStartDate}
                onChange={(e) => setCustomStartDate(e.target.value)}
                className="bg-white border border-gray-200 rounded-lg px-2 py-0.5 text-xs text-gray-700 outline-none"
              />
              <span className="text-gray-400">to</span>
              <input
                type="date"
                value={customEndDate}
                onChange={(e) => setCustomEndDate(e.target.value)}
                className="bg-white border border-gray-200 rounded-lg px-2 py-0.5 text-xs text-gray-700 outline-none"
              />
            </div>
          )}

          {/* Refresh button */}
          <button
            onClick={handleRefresh}
            title="Refresh Data & Reconcile"
            className="p-2.5 rounded-xl border border-gray-200 bg-white hover:bg-gray-50 text-gray-600 transition-colors cursor-pointer"
          >
            <RefreshCw className={`w-4 h-4 ${isRefreshing ? "animate-spin text-emerald-600" : ""}`} />
          </button>

          {/* Export CSV */}
          <button
            onClick={handleExportCSV}
            className="px-3.5 py-2 rounded-xl border border-gray-200 bg-white hover:bg-gray-50 text-gray-700 text-xs font-bold transition-all shadow-xs flex items-center gap-1.5 cursor-pointer"
          >
            <FileSpreadsheet className="w-3.5 h-3.5 text-emerald-600" />
            <span>Export CSV</span>
          </button>

          {/* Print / PDF */}
          <button
            onClick={handlePrint}
            className="px-3.5 py-2 rounded-xl bg-[#05a363] hover:bg-emerald-700 text-white text-xs font-bold transition-all shadow-xs flex items-center gap-1.5 cursor-pointer"
          >
            <Printer className="w-3.5 h-3.5" />
            <span>Print Report</span>
          </button>
        </div>
      </div>

      {/* ══════════ DATA INTEGRITY, COMPLIANCE & AUDIT METADATA ══════════ */}
      <div className="bg-slate-900 text-white rounded-2xl p-4 sm:px-6 sm:py-3.5 border border-slate-800 shadow-md flex flex-wrap items-center justify-between gap-3 text-xs">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-xl bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 flex items-center justify-center shrink-0">
            <ShieldCheck className="w-4 h-4" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-extrabold text-white">Data Integrity &amp; Audit Metadata</span>
              <span className="bg-emerald-500/20 text-emerald-300 font-bold px-2 py-0.2 rounded-full text-[10px] border border-emerald-500/30">
                Verified Terminal
              </span>
            </div>
            <div className="text-[11px] text-slate-400 flex flex-wrap items-center gap-x-3 gap-y-0.5 mt-0.5">
              <span>Last Sync Timestamp: <strong className="text-slate-200">{lastSyncTime}</strong></span>
              <span>•</span>
              <span>Audited By: <strong className="text-emerald-400">{auditedBy}</strong></span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-slate-800 border border-slate-700/80 text-[11px] text-slate-300">
            <Lock className="w-3.5 h-3.5 text-emerald-400" />
            <span>Data Retention &amp; PII Masking: Active</span>
          </div>
        </div>
      </div>

      {/* 4 Report Navigation Tabs */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {subTabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = currentTab === tab.id;

          return (
            <button
              key={tab.id}
              onClick={() => handleSelectTab(tab.id)}
              className={`p-4 rounded-2xl border text-left transition-all duration-200 cursor-pointer relative overflow-hidden group ${
                isActive
                  ? "bg-white border-emerald-500 shadow-md ring-2 ring-emerald-500/20"
                  : "bg-white/80 border-gray-100 hover:border-gray-200 hover:bg-white hover:shadow-xs"
              }`}
            >
              {isActive && (
                <div className="absolute top-0 left-0 right-0 h-1 bg-[#05a363]" />
              )}
              <div className="flex items-center justify-between mb-2">
                <div
                  className={`w-9 h-9 rounded-xl flex items-center justify-center transition-transform group-hover:scale-105 ${
                    isActive
                      ? "bg-[#EAFBF3] text-[#05a363]"
                      : "bg-gray-100 text-gray-500 group-hover:bg-gray-200"
                  }`}
                >
                  <Icon className="w-4.5 h-4.5" />
                </div>
                <span
                  className={`text-[11px] font-bold px-2 py-0.5 rounded-full ${
                    tab.id === "inventory" && tab.badge.includes("Low")
                      ? "bg-amber-50 text-amber-700 border border-amber-200"
                      : isActive
                      ? "bg-emerald-50 text-[#05a363] border border-emerald-200"
                      : "bg-gray-100 text-gray-600"
                  }`}
                >
                  {tab.badge}
                </span>
              </div>
              <h3 className="text-sm font-bold text-gray-900 group-hover:text-emerald-700 transition-colors">
                {tab.label}
              </h3>
              <p className="text-[11px] text-gray-500 line-clamp-2 mt-1 leading-relaxed">
                {tab.desc}
              </p>
            </button>
          );
        })}
      </div>

      {/* ══════════════════════════════════════════════════════ */}
      {/* 1. SALES & REVENUE REPORTS                           */}
      {/* ══════════════════════════════════════════════════════ */}
      {currentTab === "sales" && (
        <div className="space-y-6">
          {/* Key Stat Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-xs">
              <div className="flex items-center justify-between text-gray-400 mb-2">
                <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Gross Sales</span>
                <div className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center">
                  <DollarSign className="w-4 h-4" />
                </div>
              </div>
              <div className="text-2xl font-black text-gray-900 tracking-tight">{reportData.sales.gross}</div>
              <div className="flex items-center gap-1.5 text-xs text-emerald-600 font-bold mt-2">
                <ArrowUpRight className="w-3.5 h-3.5" />
                <span>{reportData.sales.grossGrowth}</span>
                <span className="text-gray-400 font-normal">{reportData.sales.grossSub}</span>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-xs flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between text-gray-400 mb-2">
                  <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Net Operating Profit</span>
                  <div className="w-8 h-8 rounded-lg bg-teal-50 text-teal-600 flex items-center justify-center">
                    <TrendingUp className="w-4 h-4" />
                  </div>
                </div>
                <div className="text-2xl font-black text-gray-900 tracking-tight">{reportData.sales.netProfit}</div>
                <div className="flex items-center gap-1.5 text-xs text-teal-600 font-bold mt-2">
                  <Percent className="w-3.5 h-3.5" />
                  <span>{reportData.sales.netMargin}</span>
                  <span className="text-gray-400 font-normal">after variable expenses</span>
                </div>
              </div>

              <button
                onClick={() => setShowCostAllocation(!showCostAllocation)}
                className="mt-3 py-1.5 px-2 bg-teal-50/70 hover:bg-teal-100 text-teal-800 rounded-xl text-[11px] font-bold flex items-center justify-between transition-colors border border-teal-200/60 cursor-pointer"
                title="View Cost of Goods Sold (COGS) & Net Margin Formula"
              >
                <span className="flex items-center gap-1.5">
                  <Percent className="w-3 h-3 text-teal-600" />
                  <span>Cost &amp; Margin Allocation Table</span>
                </span>
                {showCostAllocation ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
              </button>
            </div>

            <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-xs">
              <div className="flex items-center justify-between text-gray-400 mb-2">
                <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Average Order Value</span>
                <div className="w-8 h-8 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center">
                  <ShoppingBag className="w-4 h-4" />
                </div>
              </div>
              <div className="text-2xl font-black text-gray-900 tracking-tight">{reportData.sales.aov}</div>
              <div className="flex items-center gap-1.5 text-xs text-blue-600 font-bold mt-2">
                <ArrowUpRight className="w-3.5 h-3.5" />
                <span>{reportData.sales.aovGrowth}</span>
                <span className="text-gray-400 font-normal">per transaction</span>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-xs">
              <div className="flex items-center justify-between text-gray-400 mb-2">
                <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Tax &amp; Surcharges</span>
                <div className="w-8 h-8 rounded-lg bg-purple-50 text-purple-600 flex items-center justify-center">
                  <ShieldCheck className="w-4 h-4" />
                </div>
              </div>
              <div className="text-2xl font-black text-gray-900 tracking-tight">{reportData.sales.tax}</div>
              <div className="flex items-center gap-1.5 text-xs text-purple-600 font-bold mt-2">
                <span>10% VAT Collected</span>
                <span className="text-gray-400 font-normal">· {reportData.periodLabel}</span>
              </div>
            </div>
          </div>

          {/* ══════════ COGS & NET MARGIN ALLOCATION TABLE ══════════ */}
          {showCostAllocation && (
            <div className="bg-white rounded-2xl p-5 border border-teal-200 shadow-md animate-fadeIn">
              <div className="flex items-center justify-between pb-3 border-b border-gray-100 mb-3">
                <div>
                  <h3 className="text-sm font-extrabold text-gray-900 flex items-center gap-2">
                    <Percent className="w-4 h-4 text-teal-600" />
                    <span>Cost of Goods Sold (COGS) &amp; Variable Expense Allocation Table</span>
                  </h3>
                  <p className="text-xs text-gray-500 mt-0.5">
                    Mathematical breakdown of Net Operating Profit ({reportData.sales.netProfit} / {reportData.sales.netMargin})
                  </p>
                </div>
                <button
                  onClick={() => setShowCostAllocation(false)}
                  className="p-1 text-gray-400 hover:text-gray-700 rounded-lg cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs min-w-[650px]">
                  <thead className="bg-slate-50 text-slate-500 font-bold uppercase tracking-wider text-[10px]">
                    <tr>
                      <th className="py-2.5 px-3">Revenue &amp; Cost Category</th>
                      <th className="py-2.5 px-3">Source &amp; Allocation Formula</th>
                      <th className="py-2.5 px-3 text-right">Amount ($)</th>
                      <th className="py-2.5 px-3 text-right">% of Gross</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100 text-gray-700">
                    <tr className="font-bold bg-emerald-50/40">
                      <td className="py-2.5 px-3 text-emerald-900">Gross Sales Revenue</td>
                      <td className="py-2.5 px-3 text-emerald-700">Total dining, takeaway &amp; delivery sales</td>
                      <td className="py-2.5 px-3 text-right text-emerald-900 font-black">{reportData.sales.gross}</td>
                      <td className="py-2.5 px-3 text-right text-emerald-900 font-bold">100.0%</td>
                    </tr>
                    <tr>
                      <td className="py-2 px-3 text-rose-700 font-semibold">(-) Raw Ingredients &amp; COGS</td>
                      <td className="py-2 px-3 text-gray-500">Tracked in Product &amp; Inventory reports</td>
                      <td className="py-2 px-3 text-right text-rose-700 font-semibold">{reportData.sales.cogs.raw}</td>
                      <td className="py-2 px-3 text-right text-rose-700">{reportData.sales.cogs.rawPct}</td>
                    </tr>
                    <tr>
                      <td className="py-2 px-3 text-rose-700 font-semibold">(-) Damaged Stock &amp; Kitchen Spoilage</td>
                      <td className="py-2 px-3 text-gray-500">Recorded in daily kitchen waste logs</td>
                      <td className="py-2 px-3 text-right text-rose-700 font-semibold">{reportData.sales.cogs.spoilage}</td>
                      <td className="py-2 px-3 text-right text-rose-700">{reportData.sales.cogs.spoilagePct}</td>
                    </tr>
                    <tr>
                      <td className="py-2 px-3 text-rose-700 font-semibold">(-) Eco Packaging &amp; Disposables</td>
                      <td className="py-2 px-3 text-gray-500">Takeaway boxes, wooden cutlery &amp; cups</td>
                      <td className="py-2 px-3 text-right text-rose-700 font-semibold">{reportData.sales.cogs.packaging}</td>
                      <td className="py-2 px-3 text-right text-rose-700">{reportData.sales.cogs.packagingPct}</td>
                    </tr>
                    <tr>
                      <td className="py-2 px-3 text-rose-700 font-semibold">(-) 3rd-Party Delivery Commissions</td>
                      <td className="py-2 px-3 text-gray-500">GrabFood (25%) &amp; Foodpanda (22%) commissions</td>
                      <td className="py-2 px-3 text-right text-rose-700 font-semibold">{reportData.sales.cogs.commissions}</td>
                      <td className="py-2 px-3 text-right text-rose-700">{reportData.sales.cogs.commissionsPct}</td>
                    </tr>
                    <tr>
                      <td className="py-2 px-3 text-rose-700 font-semibold">(-) Variable Kitchen Utilities &amp; Gas</td>
                      <td className="py-2 px-3 text-gray-500">Cooking gas cylinders &amp; water</td>
                      <td className="py-2 px-3 text-right text-rose-700 font-semibold">{reportData.sales.cogs.utilities}</td>
                      <td className="py-2 px-3 text-right text-rose-700">{reportData.sales.cogs.utilitiesPct}</td>
                    </tr>
                    <tr className="font-extrabold bg-teal-50/80 text-teal-950 text-xs border-t-2 border-teal-300">
                      <td className="py-2.5 px-3">(=) Net Operating Profit</td>
                      <td className="py-2.5 px-3 font-semibold text-teal-800">Operating take-home before fixed overheads</td>
                      <td className="py-2.5 px-3 text-right text-sm text-teal-950 font-black">{reportData.sales.netProfit}</td>
                      <td className="py-2.5 px-3 text-right text-sm text-teal-950 font-black">{reportData.sales.netMargin}</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Payment & Channel Distribution Breakdown */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Payment Method Breakdown */}
            <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-xs">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="text-sm font-bold text-gray-900">Revenue by Payment Method</h3>
                  <p className="text-xs text-gray-500 mt-0.5">Real-time split of collected tenders</p>
                </div>
                <button
                  onClick={() => setShowDiscrepancyLog(!showDiscrepancyLog)}
                  className="text-xs font-bold text-amber-800 bg-amber-50 hover:bg-amber-100 px-3 py-1 rounded-full border border-amber-200 flex items-center gap-1.5 transition-colors cursor-pointer"
                  title="View Transaction Discrepancy & Audit Log"
                >
                  <AlertTriangle className="w-3.5 h-3.5 text-amber-600" />
                  <span>{reportData.sales.reconciledText}</span>
                  {showDiscrepancyLog ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />}
                </button>
              </div>

              <div className="space-y-4">
                <div>
                  <div className="flex items-center justify-between text-xs font-semibold mb-1">
                    <span className="flex items-center gap-2 text-gray-700">
                      <QrCode className="w-4 h-4 text-emerald-600" />
                      <span>KHQR / ABA Pay</span>
                    </span>
                    <span className="text-gray-900 font-bold">
                      {reportData.sales.payments.khqr.amount} ({reportData.sales.payments.khqr.pct}%)
                    </span>
                  </div>
                  <div className="w-full bg-gray-100 rounded-full h-2">
                    <div
                      className="bg-emerald-500 h-2 rounded-full transition-all duration-300"
                      style={{ width: `${reportData.sales.payments.khqr.pct}%` }}
                    />
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between text-xs font-semibold mb-1">
                    <span className="flex items-center gap-2 text-gray-700">
                      <CreditCard className="w-4 h-4 text-blue-600" />
                      <span>Credit / Debit Cards (Visa/Mastercard)</span>
                    </span>
                    <span className="text-gray-900 font-bold">
                      {reportData.sales.payments.cards.amount} ({reportData.sales.payments.cards.pct}%)
                    </span>
                  </div>
                  <div className="w-full bg-gray-100 rounded-full h-2">
                    <div
                      className="bg-blue-500 h-2 rounded-full transition-all duration-300"
                      style={{ width: `${reportData.sales.payments.cards.pct}%` }}
                    />
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between text-xs font-semibold mb-1">
                    <span className="flex items-center gap-2 text-gray-700">
                      <Banknote className="w-4 h-4 text-amber-600" />
                      <span>Cash on Hand / Counter</span>
                    </span>
                    <span className="text-gray-900 font-bold">
                      {reportData.sales.payments.cash.amount} ({reportData.sales.payments.cash.pct}%)
                    </span>
                  </div>
                  <div className="w-full bg-gray-100 rounded-full h-2">
                    <div
                      className="bg-amber-500 h-2 rounded-full transition-all duration-300"
                      style={{ width: `${reportData.sales.payments.cash.pct}%` }}
                    />
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between text-xs font-semibold mb-1">
                    <span className="flex items-center gap-2 text-gray-700">
                      <Smartphone className="w-4 h-4 text-purple-600" />
                      <span>Apple Pay / Digital Wallets</span>
                    </span>
                    <span className="text-gray-900 font-bold">
                      {reportData.sales.payments.wallets.amount} ({reportData.sales.payments.wallets.pct}%)
                    </span>
                  </div>
                  <div className="w-full bg-gray-100 rounded-full h-2">
                    <div
                      className="bg-purple-500 h-2 rounded-full transition-all duration-300"
                      style={{ width: `${reportData.sales.payments.wallets.pct}%` }}
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Sales by Dining Fulfillment Mode & Multi-Channel Fee Normalization */}
            <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-xs">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="text-sm font-bold text-gray-900">Multi-Channel Attribution &amp; Fee Handling</h3>
                  <p className="text-xs text-gray-500 mt-0.5">Dine-in POS vs Takeaway vs 3rd-Party Delivery Apps</p>
                </div>
                <span className="text-xs font-bold text-gray-600 bg-gray-100 px-2.5 py-1 rounded-full">
                  {reportData.sales.ordersNormalized}
                </span>
              </div>

              <div className="grid grid-cols-3 gap-3 mb-4">
                <div className="p-3 bg-emerald-50/70 border border-emerald-100 rounded-xl text-center">
                  <span className="text-[11px] font-bold text-emerald-800 uppercase block">Dine-In</span>
                  <div className="text-base font-black text-emerald-900 mt-0.5">{reportData.sales.channels.dineIn.amount}</div>
                  <span className="text-[10px] text-emerald-600 font-bold">
                    {reportData.sales.channels.dineIn.pct}% · Direct 100%
                  </span>
                </div>
                <div className="p-3 bg-blue-50/70 border border-blue-100 rounded-xl text-center">
                  <span className="text-[11px] font-bold text-blue-800 uppercase block">Takeaway</span>
                  <div className="text-base font-black text-blue-900 mt-0.5">{reportData.sales.channels.takeaway.amount}</div>
                  <span className="text-[10px] text-blue-600 font-bold">
                    {reportData.sales.channels.takeaway.pct}% · 1.2% fee
                  </span>
                </div>
                <div className="p-3 bg-purple-50/70 border border-purple-100 rounded-xl text-center">
                  <span className="text-[11px] font-bold text-purple-800 uppercase block">Delivery Apps</span>
                  <div className="text-base font-black text-purple-900 mt-0.5">{reportData.sales.channels.deliveryTotal.amount}</div>
                  <span className="text-[10px] text-purple-600 font-bold">
                    {reportData.sales.channels.deliveryTotal.pct}% · Multi-partner
                  </span>
                </div>
              </div>

              {/* Channel Attribution & Fee Normalization Table */}
              <div className="border border-gray-100 rounded-xl overflow-hidden mb-4">
                <table className="w-full text-left text-xs">
                  <thead className="bg-slate-50 text-slate-500 font-bold uppercase tracking-wider text-[10px]">
                    <tr>
                      <th className="py-2 px-2.5">Channel Partner</th>
                      <th className="py-2 px-2.5">Gross</th>
                      <th className="py-2 px-2.5">Comm. / Fee</th>
                      <th className="py-2 px-2.5 text-right">Net Payout</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100 text-gray-700">
                    <tr>
                      <td className="py-1.5 px-2.5 font-semibold text-gray-900">Dine-In POS</td>
                      <td className="py-1.5 px-2.5">{reportData.sales.channels.dineIn.amount}</td>
                      <td className="py-1.5 px-2.5 text-emerald-700 font-bold">0% Direct</td>
                      <td className="py-1.5 px-2.5 text-right font-bold text-emerald-700">{reportData.sales.channels.dineIn.net}</td>
                    </tr>
                    <tr>
                      <td className="py-1.5 px-2.5 font-semibold text-gray-900">Direct Takeaway</td>
                      <td className="py-1.5 px-2.5">{reportData.sales.channels.takeaway.amount}</td>
                      <td className="py-1.5 px-2.5 text-gray-500">1.2% ({reportData.sales.channels.takeaway.fee})</td>
                      <td className="py-1.5 px-2.5 text-right font-bold text-gray-900">{reportData.sales.channels.takeaway.net}</td>
                    </tr>
                    <tr>
                      <td className="py-1.5 px-2.5 font-semibold text-gray-900">In-House Riders</td>
                      <td className="py-1.5 px-2.5">{reportData.sales.channels.inHouse.amount}</td>
                      <td className="py-1.5 px-2.5 text-blue-700">10% ({reportData.sales.channels.inHouse.fee})</td>
                      <td className="py-1.5 px-2.5 text-right font-bold text-gray-900">{reportData.sales.channels.inHouse.net}</td>
                    </tr>
                    <tr>
                      <td className="py-1.5 px-2.5 font-semibold text-gray-900">GrabFood Delivery</td>
                      <td className="py-1.5 px-2.5">{reportData.sales.channels.grab.amount}</td>
                      <td className="py-1.5 px-2.5 text-rose-700 font-bold">25% ({reportData.sales.channels.grab.fee})</td>
                      <td className="py-1.5 px-2.5 text-right font-bold text-gray-900">{reportData.sales.channels.grab.net}</td>
                    </tr>
                    <tr>
                      <td className="py-1.5 px-2.5 font-semibold text-gray-900">Foodpanda / WOWNOW</td>
                      <td className="py-1.5 px-2.5">{reportData.sales.channels.foodpanda.amount}</td>
                      <td className="py-1.5 px-2.5 text-rose-700 font-bold">22% ({reportData.sales.channels.foodpanda.fee})</td>
                      <td className="py-1.5 px-2.5 text-right font-bold text-gray-900">{reportData.sales.channels.foodpanda.net}</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              {/* Peak Hourly Rushes */}
              <div className="border-t border-gray-100 pt-3">
                <h4 className="text-xs font-bold text-gray-700 mb-2">Peak Trading Hours</h4>
                <div className="space-y-1.5 text-xs">
                  {reportData.sales.peakHours.map((ph, idx) => (
                    <div key={idx} className="flex items-center justify-between text-gray-600">
                      <span className={ph.highlight ? "text-emerald-700 font-semibold" : ""}>{ph.label}</span>
                      <span className={ph.highlight ? "font-bold text-emerald-700" : "font-bold text-gray-900"}>{ph.amount}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* ══════════ TRANSACTION DISCREPANCY & AUDIT LOG ══════════ */}
          {showDiscrepancyLog && (
            <div className="bg-white rounded-2xl p-5 border border-amber-200 shadow-md animate-fadeIn">
              <div className="flex items-center justify-between pb-3 border-b border-gray-100 mb-3">
                <div>
                  <h3 className="text-sm font-extrabold text-gray-900 flex items-center gap-2">
                    <AlertTriangle className="w-4 h-4 text-amber-600" />
                    <span>Transaction Discrepancy &amp; Audit Log</span>
                  </h3>
                  <p className="text-xs text-gray-500 mt-0.5">
                    Reconciliation tracking for failed payments, customer refunds, chargebacks, and cashier voids
                  </p>
                </div>
                <button
                  onClick={() => setShowDiscrepancyLog(false)}
                  className="p-1 text-gray-400 hover:text-gray-700 rounded-lg cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* 4 Summary Discrepancy Cards */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-4">
                <div className="p-3 bg-rose-50/70 border border-rose-100 rounded-xl">
                  <span className="text-[10px] font-bold text-rose-700 uppercase block">Failed / Timeouts</span>
                  <div className="text-base font-black text-rose-900 mt-0.5">2 TX ($42.50)</div>
                  <span className="text-[10px] text-rose-600 font-medium">KHQR: 2 | Cards: 0</span>
                </div>
                <div className="p-3 bg-amber-50/70 border border-amber-100 rounded-xl">
                  <span className="text-[10px] font-bold text-amber-700 uppercase block">Refunds Issued</span>
                  <div className="text-base font-black text-amber-900 mt-0.5">4 Orders ($68.50)</div>
                  <span className="text-[10px] text-amber-600 font-medium">Manager Approved</span>
                </div>
                <div className="p-3 bg-purple-50/70 border border-purple-100 rounded-xl">
                  <span className="text-[10px] font-bold text-purple-700 uppercase block">Chargebacks</span>
                  <div className="text-base font-black text-purple-900 mt-0.5">1 Claim ($34.00)</div>
                  <span className="text-[10px] text-purple-600 font-medium">Bank Review Pending</span>
                </div>
                <div className="p-3 bg-slate-100/70 border border-slate-200 rounded-xl">
                  <span className="text-[10px] font-bold text-slate-700 uppercase block">Voided Tickets</span>
                  <div className="text-base font-black text-slate-900 mt-0.5">3 Voids ($45.00)</div>
                  <span className="text-[10px] text-slate-600 font-medium">Cashier Entry Errors</span>
                </div>
              </div>

              {/* Discrepancy Audit Details Table */}
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs min-w-[700px]">
                  <thead className="bg-slate-50 text-slate-500 font-bold uppercase tracking-wider text-[10px]">
                    <tr>
                      <th className="py-2.5 px-3">Audit Log ID</th>
                      <th className="py-2.5 px-3">Discrepancy Type</th>
                      <th className="py-2.5 px-3">Gateway / Channel</th>
                      <th className="py-2.5 px-3">Reason / Details</th>
                      <th className="py-2.5 px-3 text-right">Amount</th>
                      <th className="py-2.5 px-3 text-center">Resolution Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100 text-gray-700">
                    <tr>
                      <td className="py-2 px-3 font-mono font-bold text-slate-900">DISC-8821</td>
                      <td className="py-2 px-3 text-rose-700 font-semibold">Failed Connection</td>
                      <td className="py-2 px-3">KHQR / ABA Pay</td>
                      <td className="py-2 px-3 text-gray-500">Client banking timeout on QR scan</td>
                      <td className="py-2 px-3 text-right font-bold text-slate-900">$22.50</td>
                      <td className="py-2 px-3 text-center">
                        <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
                          Auto-Reversed
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td className="py-2 px-3 font-mono font-bold text-slate-900">DISC-8819</td>
                      <td className="py-2 px-3 text-rose-700 font-semibold">Payment Declined</td>
                      <td className="py-2 px-3">Visa / Mastercard</td>
                      <td className="py-2 px-3 text-gray-500">Expired card 3DS challenge timeout</td>
                      <td className="py-2 px-3 text-right font-bold text-slate-900">$20.00</td>
                      <td className="py-2 px-3 text-center">
                        <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-slate-100 text-slate-700 border border-slate-200">
                          Switched to Cash
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td className="py-2 px-3 font-mono font-bold text-slate-900">REF-4091</td>
                      <td className="py-2 px-3 text-amber-700 font-semibold">Customer Refund</td>
                      <td className="py-2 px-3">GrabFood Partner</td>
                      <td className="py-2 px-3 text-gray-500">Courier spilled soup delivery complaint</td>
                      <td className="py-2 px-3 text-right font-bold text-slate-900">$16.50</td>
                      <td className="py-2 px-3 text-center">
                        <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-50 text-amber-700 border border-amber-200">
                          Refund Settled
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td className="py-2 px-3 font-mono font-bold text-slate-900">CHRG-102</td>
                      <td className="py-2 px-3 text-purple-700 font-semibold">Chargeback Dispute</td>
                      <td className="py-2 px-3">Online Web Payment</td>
                      <td className="py-2 px-3 text-gray-500">Cardholder reported unrecognized order</td>
                      <td className="py-2 px-3 text-right font-bold text-slate-900">$34.00</td>
                      <td className="py-2 px-3 text-center">
                        <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-purple-50 text-purple-700 border border-purple-200">
                          Under Bank Review
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td className="py-2 px-3 font-mono font-bold text-slate-900">VOID-092</td>
                      <td className="py-2 px-3 text-slate-700 font-semibold">Voided Transaction</td>
                      <td className="py-2 px-3">POS Counter</td>
                      <td className="py-2 px-3 text-gray-500">Duplicate table item entered by trainee</td>
                      <td className="py-2 px-3 text-right font-bold text-slate-900">$28.50</td>
                      <td className="py-2 px-3 text-center">
                        <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
                          Void Approved
                        </span>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Revenue Audit Table */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-xs overflow-hidden">
            <div className="p-5 border-b border-gray-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h3 className="text-sm font-bold text-gray-900 flex items-center gap-2">
                  <span>Recent Revenue Transactions</span>
                  <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                    {reportData.periodLabel}
                  </span>
                </h3>
                <p className="text-xs text-gray-500 mt-0.5">Audited settled sales orders for selected timeframe</p>
              </div>
              <div className="relative">
                <Search className="w-3.5 h-3.5 text-gray-400 absolute left-3 top-2.5" />
                <input
                  type="text"
                  placeholder="Filter transactions..."
                  value={localSearch}
                  onChange={(e) => setLocalSearch(e.target.value)}
                  className="pl-8 pr-3 py-1.5 text-xs bg-gray-50 border border-gray-200 rounded-lg outline-none focus:border-emerald-500 text-gray-700 w-52"
                />
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="bg-gray-50/80 text-gray-500 font-bold border-b border-gray-100 uppercase tracking-wider text-[10px]">
                    <th className="py-3 px-4">TX ID</th>
                    <th className="py-3 px-4">Date / Time</th>
                    <th className="py-3 px-4">Customer</th>
                    <th className="py-3 px-4">Dining Mode</th>
                    <th className="py-3 px-4">Payment</th>
                    <th className="py-3 px-4 text-right">Gross</th>
                    <th className="py-3 px-4 text-right">Tax (10%)</th>
                    <th className="py-3 px-4 text-right">Discount</th>
                    <th className="py-3 px-4 text-right font-black">Net Total</th>
                    <th className="py-3 px-4 text-center">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 font-medium text-gray-700">
                  {filteredTransactions.length === 0 ? (
                    <tr>
                      <td colSpan={10} className="py-8 text-center text-gray-400 text-xs">
                        No transactions match your search filter for {reportData.periodLabel}.
                      </td>
                    </tr>
                  ) : (
                    filteredTransactions.map((tx) => (
                      <tr key={tx.txId} className="hover:bg-gray-50/60 transition-colors">
                        <td className="py-3 px-4 font-mono font-bold text-gray-900">{tx.txId}</td>
                        <td className="py-3 px-4 text-gray-500 whitespace-nowrap">{tx.date}</td>
                        <td className="py-3 px-4 font-semibold text-gray-900">{tx.customer}</td>
                        <td className="py-3 px-4">
                          <span
                            className={`px-2 py-0.5 rounded-full text-[10px] font-bold border ${
                              tx.channelColor === "emerald"
                                ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                                : tx.channelColor === "blue"
                                ? "bg-blue-50 text-blue-700 border-blue-200"
                                : "bg-purple-50 text-purple-700 border-purple-200"
                            }`}
                          >
                            {tx.channel}
                          </span>
                        </td>
                        <td className="py-3 px-4 flex items-center gap-1.5">
                          {tx.paymentIcon === "card" ? (
                            <CreditCard className="w-3.5 h-3.5 text-blue-500" />
                          ) : tx.paymentIcon === "qr" ? (
                            <QrCode className="w-3.5 h-3.5 text-emerald-500" />
                          ) : (
                            <Banknote className="w-3.5 h-3.5 text-amber-500" />
                          )}
                          <span>{tx.payment}</span>
                        </td>
                        <td className="py-3 px-4 text-right">{tx.gross}</td>
                        <td className="py-3 px-4 text-right">{tx.tax}</td>
                        <td
                          className={`py-3 px-4 text-right ${
                            tx.discount !== "$0.00" ? "text-amber-600 font-bold" : "text-gray-400"
                          }`}
                        >
                          {tx.discount}
                        </td>
                        <td className="py-3 px-4 text-right font-black text-gray-900">{tx.net}</td>
                        <td className="py-3 px-4 text-center">
                          <span
                            className={`inline-flex items-center gap-1 text-[11px] font-bold px-2 py-0.5 rounded-full ${
                              tx.status === "Settled"
                                ? "text-emerald-600 bg-emerald-50"
                                : tx.status === "Refunded"
                                ? "text-rose-600 bg-rose-50"
                                : "text-amber-600 bg-amber-50"
                            }`}
                          >
                            <CheckCircle2 className="w-3 h-3" /> {tx.status}
                          </span>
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

      {/* ══════════════════════════════════════════════════════ */}
      {/* 2. ORDER MANAGEMENT REPORTS                          */}
      {/* ══════════════════════════════════════════════════════ */}
      {currentTab === "orders" && (
        <div className="space-y-6">
          {/* Key Operational KPIs */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-xs">
              <div className="flex items-center justify-between text-gray-400 mb-2">
                <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Total Orders Logged</span>
                <div className="w-8 h-8 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center">
                  <ShoppingBag className="w-4 h-4" />
                </div>
              </div>
              <div className="text-2xl font-black text-gray-900 tracking-tight">{reportData.orders.totalOrders}</div>
              <div className="flex items-center gap-1.5 text-xs text-blue-600 font-bold mt-2">
                <ArrowUpRight className="w-3.5 h-3.5" />
                <span>{reportData.orders.growth}</span>
                <span className="text-gray-400 font-normal">{reportData.periodLabel}</span>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-xs">
              <div className="flex items-center justify-between text-gray-400 mb-2">
                <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Fulfillment Rate</span>
                <div className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center">
                  <CheckCircle2 className="w-4 h-4" />
                </div>
              </div>
              <div className="text-2xl font-black text-gray-900 tracking-tight">{reportData.orders.fulfillmentRate}</div>
              <div className="flex items-center gap-1.5 text-xs text-emerald-600 font-bold mt-2">
                <span>{reportData.orders.deliveredCount}</span>
                <span className="text-gray-400 font-normal">· {reportData.orders.cancelledCount}</span>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-xs">
              <div className="flex items-center justify-between text-gray-400 mb-2">
                <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Avg Kitchen Prep</span>
                <div className="w-8 h-8 rounded-lg bg-amber-50 text-amber-600 flex items-center justify-center">
                  <Clock className="w-4 h-4" />
                </div>
              </div>
              <div className="text-2xl font-black text-gray-900 tracking-tight">{reportData.orders.avgPrepTime}</div>
              <div className="flex items-center gap-1.5 text-xs text-emerald-600 font-bold mt-2">
                <span>Target: &lt; 15 min</span>
                <span className="text-gray-400 font-normal">· Optimal pace</span>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-xs">
              <div className="flex items-center justify-between text-gray-400 mb-2">
                <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Avg Dine-In Turnover</span>
                <div className="w-8 h-8 rounded-lg bg-purple-50 text-purple-600 flex items-center justify-center">
                  <Users className="w-4 h-4" />
                </div>
              </div>
              <div className="text-2xl font-black text-gray-900 tracking-tight">{reportData.orders.turnover}</div>
              <div className="flex items-center gap-1.5 text-xs text-purple-600 font-bold mt-2">
                <span>Table Velocity</span>
                <span className="text-gray-400 font-normal">· {reportData.orders.turnoverTurns}</span>
              </div>
            </div>
          </div>

          {/* Kitchen Station Speeds & Order Cancellation Breakdown */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Multi-Station Prep Times */}
            <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-xs">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="text-sm font-bold text-gray-900">Kitchen Station Performance</h3>
                  <p className="text-xs text-gray-500 mt-0.5">Average ticket turnaround per station</p>
                </div>
                <ChefHat className="w-5 h-5 text-emerald-600" />
              </div>

              <div className="space-y-4">
                {reportData.orders.stations.map((st, idx) => (
                  <div key={idx} className="p-3 bg-gray-50 rounded-xl border border-gray-100 flex items-center justify-between">
                    <div>
                      <span className="text-xs font-bold text-gray-900 block">{st.name}</span>
                      <span className="text-[11px] text-gray-500">{st.completed.toLocaleString()} orders completed</span>
                    </div>
                    <div className="text-right">
                      <span className="text-sm font-black text-gray-900">{st.time}</span>
                      <span
                        className={`text-[10px] font-bold block ${
                          st.tone === "emerald" ? "text-emerald-600" : "text-amber-600"
                        }`}
                      >
                        {st.onTimeRate}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Cancellation Root Cause & Exceptions */}
            <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-xs">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="text-sm font-bold text-gray-900">Order Cancellation Analysis</h3>
                  <p className="text-xs text-gray-500 mt-0.5">{reportData.orders.cancelledCount} in {reportData.periodLabel}</p>
                </div>
                <AlertTriangle className="w-5 h-5 text-amber-500" />
              </div>

              <div className="space-y-4">
                {reportData.orders.cancellations.map((c, idx) => (
                  <div key={idx}>
                    <div className="flex items-center justify-between text-xs font-semibold mb-1">
                      <span className="text-gray-700">{c.reason}</span>
                      <span className="text-gray-900 font-bold">{c.count} orders ({c.pct}%)</span>
                    </div>
                    <div className="w-full bg-gray-100 rounded-full h-2">
                      <div className={`${c.barColor} h-2 rounded-full transition-all duration-300`} style={{ width: `${c.pct}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Detailed Order Fulfillment Log */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-xs overflow-hidden">
            <div className="p-5 border-b border-gray-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h3 className="text-sm font-bold text-gray-900 flex items-center gap-2">
                  <span>Order Management Audit Trail</span>
                  <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-blue-50 text-blue-700 border border-blue-200">
                    {reportData.periodLabel}
                  </span>
                </h3>
                <p className="text-xs text-gray-500 mt-0.5">Live order performance log for selected timeframe</p>
              </div>
              <div className="relative">
                <Search className="w-3.5 h-3.5 text-gray-400 absolute left-3 top-2.5" />
                <input
                  type="text"
                  placeholder="Filter orders..."
                  value={localSearch}
                  onChange={(e) => setLocalSearch(e.target.value)}
                  className="pl-8 pr-3 py-1.5 text-xs bg-gray-50 border border-gray-200 rounded-lg outline-none focus:border-emerald-500 text-gray-700 w-48"
                />
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="bg-gray-50/80 text-gray-500 font-bold border-b border-gray-100 uppercase tracking-wider text-[10px]">
                    <th className="py-3 px-4">Order ID</th>
                    <th className="py-3 px-4">Date / Time</th>
                    <th className="py-3 px-4">Customer</th>
                    <th className="py-3 px-4">Channel</th>
                    <th className="py-3 px-4">Items</th>
                    <th className="py-3 px-4 text-center">Prep Time</th>
                    <th className="py-3 px-4">Station</th>
                    <th className="py-3 px-4 text-center">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 font-medium text-gray-700">
                  {filteredAuditTrail.length === 0 ? (
                    <tr>
                      <td colSpan={8} className="py-8 text-center text-gray-400 text-xs">
                        No order records match your filter for {reportData.periodLabel}.
                      </td>
                    </tr>
                  ) : (
                    filteredAuditTrail.map((ord) => (
                      <tr key={ord.orderId} className="hover:bg-gray-50/60 transition-colors">
                        <td className="py-3 px-4 font-mono font-bold text-gray-900">{ord.orderId}</td>
                        <td className="py-3 px-4 text-gray-500 whitespace-nowrap">{ord.date}</td>
                        <td className="py-3 px-4 font-semibold text-gray-900">{ord.customer}</td>
                        <td className="py-3 px-4">{ord.channel}</td>
                        <td className="py-3 px-4">{ord.items}</td>
                        <td
                          className={`py-3 px-4 text-center font-bold ${
                            ord.prepColor === "emerald"
                              ? "text-emerald-600"
                              : ord.prepColor === "blue"
                              ? "text-blue-600"
                              : "text-amber-600"
                          }`}
                        >
                          {ord.prepTime}
                        </td>
                        <td className="py-3 px-4">{ord.station}</td>
                        <td className="py-3 px-4 text-center">
                          <span
                            className={`inline-flex items-center gap-1 text-[11px] font-bold px-2.5 py-0.5 rounded-full border ${
                              ord.statusColor === "emerald"
                                ? "text-emerald-700 bg-emerald-50 border-emerald-200"
                                : ord.statusColor === "purple"
                                ? "text-purple-700 bg-purple-50 border-purple-200"
                                : ord.statusColor === "red"
                                ? "text-rose-700 bg-rose-50 border-rose-200"
                                : "text-amber-700 bg-amber-50 border-amber-200"
                            }`}
                          >
                            {ord.status}
                          </span>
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

      {/* ══════════════════════════════════════════════════════ */}
      {/* 3. PRODUCT & INVENTORY REPORTS                       */}
      {/* ══════════════════════════════════════════════════════ */}
      {currentTab === "inventory" && (
        <div className="space-y-6">
          {/* Inventory Health Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-xs">
              <div className="flex items-center justify-between text-gray-400 mb-2">
                <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Active Menu Dishes</span>
                <div className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center">
                  <Package className="w-4 h-4" />
                </div>
              </div>
              <div className="text-2xl font-black text-gray-900 tracking-tight">{reportData.inventory.activeDishes}</div>
              <div className="flex items-center gap-1.5 text-xs text-emerald-600 font-bold mt-2">
                <span>{reportData.inventory.categories}</span>
                <span className="text-gray-400 font-normal">· 100% active</span>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-xs">
              <div className="flex items-center justify-between text-gray-400 mb-2">
                <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Stock Asset Value</span>
                <div className="w-8 h-8 rounded-lg bg-teal-50 text-teal-600 flex items-center justify-center">
                  <DollarSign className="w-4 h-4" />
                </div>
              </div>
              <div className="text-2xl font-black text-gray-900 tracking-tight">{reportData.inventory.stockAssetValue}</div>
              <div className="flex items-center gap-1.5 text-xs text-teal-600 font-bold mt-2">
                <span>Raw Goods ({reportData.periodLabel})</span>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-5 border border-amber-200/80 bg-amber-50/20 shadow-xs">
              <div className="flex items-center justify-between text-gray-400 mb-2">
                <span className="text-xs font-semibold text-amber-800 uppercase tracking-wider">Low Stock Warnings</span>
                <div className="w-8 h-8 rounded-lg bg-amber-100 text-amber-700 flex items-center justify-center">
                  <AlertTriangle className="w-4 h-4" />
                </div>
              </div>
              <div className="text-2xl font-black text-amber-900 tracking-tight">
                {reportData.inventory.lowStockCount} Ingredients
              </div>
              <div className="flex items-center gap-1.5 text-xs text-amber-700 font-bold mt-2">
                <span>Immediate Reorder Required</span>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-xs">
              <div className="flex items-center justify-between text-gray-400 mb-2">
                <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Food Wastage Rate</span>
                <div className="w-8 h-8 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center">
                  <Percent className="w-4 h-4" />
                </div>
              </div>
              <div className="text-2xl font-black text-gray-900 tracking-tight">{reportData.inventory.wastageRate}</div>
              <div className="flex items-center gap-1.5 text-xs text-emerald-600 font-bold mt-2">
                <span>{reportData.inventory.wastageDelta}</span>
                <span className="text-gray-400 font-normal">· &lt; 3% goal</span>
              </div>
            </div>
          </div>

          {/* Menu Matrix: Stars, Plowhorses, Puzzles, Dogs */}
          <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-xs">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="text-sm font-bold text-gray-900">Culinary Menu Matrix (Boston Consulting Model)</h3>
                <p className="text-xs text-gray-500 mt-0.5">Sales velocity vs dish contribution gross margin</p>
              </div>
              <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-100">
                Menu Engineering
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {/* Stars */}
              <div className="p-4 rounded-xl border border-emerald-200 bg-emerald-50/30">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-bold text-emerald-800 flex items-center gap-1">
                    <Star className="w-3.5 h-3.5 fill-emerald-500 text-emerald-500" />
                    <span>STARS (High Vol, High Margin)</span>
                  </span>
                </div>
                <div className="space-y-2 mt-3 text-xs">
                  <div className="flex items-center justify-between font-semibold text-gray-800">
                    <span>Truffle Wagyu Burger</span>
                    <span className="text-emerald-700">76% Margin</span>
                  </div>
                  <div className="flex items-center justify-between font-semibold text-gray-800">
                    <span>Neapolitan Margherita</span>
                    <span className="text-emerald-700">84% Margin</span>
                  </div>
                  <div className="flex items-center justify-between font-semibold text-gray-800">
                    <span>Spicy Salmon Poke</span>
                    <span className="text-emerald-700">71% Margin</span>
                  </div>
                </div>
                <span className="text-[10px] text-emerald-600 font-semibold mt-3 block">
                  Action: Maintain prominent menu placement
                </span>
              </div>

              {/* Plowhorses */}
              <div className="p-4 rounded-xl border border-blue-200 bg-blue-50/30">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-bold text-blue-800 flex items-center gap-1">
                    <span>🐎 PLOWHORSES (High Vol, Low Margin)</span>
                  </span>
                </div>
                <div className="space-y-2 mt-3 text-xs">
                  <div className="flex items-center justify-between font-semibold text-gray-800">
                    <span>Artisan French Fries</span>
                    <span className="text-blue-700">48% Margin</span>
                  </div>
                  <div className="flex items-center justify-between font-semibold text-gray-800">
                    <span>Classic Soft Drinks</span>
                    <span className="text-blue-700">52% Margin</span>
                  </div>
                </div>
                <span className="text-[10px] text-blue-600 font-semibold mt-3 block">
                  Action: Slight price increase or combo bundling
                </span>
              </div>

              {/* Puzzles */}
              <div className="p-4 rounded-xl border border-purple-200 bg-purple-50/30">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-bold text-purple-800 flex items-center gap-1">
                    <span>🧩 PUZZLES (Low Vol, High Margin)</span>
                  </span>
                </div>
                <div className="space-y-2 mt-3 text-xs">
                  <div className="flex items-center justify-between font-semibold text-gray-800">
                    <span>Dry-Aged Ribeye Steak</span>
                    <span className="text-purple-700">82% Margin</span>
                  </div>
                  <div className="flex items-center justify-between font-semibold text-gray-800">
                    <span>Matcha Lava Cake</span>
                    <span className="text-purple-700">79% Margin</span>
                  </div>
                </div>
                <span className="text-[10px] text-purple-600 font-semibold mt-3 block">
                  Action: Feature in chef specials or marketing push
                </span>
              </div>

              {/* Dogs */}
              <div className="p-4 rounded-xl border border-gray-200 bg-gray-50/60">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-bold text-gray-700 flex items-center gap-1">
                    <span>🐕 DOGS (Low Vol, Low Margin)</span>
                  </span>
                </div>
                <div className="space-y-2 mt-3 text-xs">
                  <div className="flex items-center justify-between font-semibold text-gray-700">
                    <span>Gluten-Free Cracker Platter</span>
                    <span className="text-gray-500">38% Margin</span>
                  </div>
                </div>
                <span className="text-[10px] text-red-600 font-semibold mt-3 block">
                  Action: Remove or substitute with higher-margin item
                </span>
              </div>
            </div>
          </div>

          {/* Real-Time Raw Ingredient Stock & Reorder Tracker */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-xs overflow-hidden">
            <div className="p-5 border-b border-gray-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h3 className="text-sm font-bold text-gray-900 flex items-center gap-2">
                  <span>Raw Ingredient Stock &amp; Reorder Level Tracker</span>
                  <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-amber-50 text-amber-700 border border-amber-200">
                    {reportData.periodLabel}
                  </span>
                </h3>
                <p className="text-xs text-gray-500 mt-0.5">Real-time pantry and kitchen walk-in inventory</p>
              </div>
              <span className="text-xs font-bold text-amber-700 bg-amber-50 border border-amber-200 px-3 py-1 rounded-full">
                {reportData.inventory.lowStockCount} Critical Low Stock Alerts
              </span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="bg-gray-50/80 text-gray-500 font-bold border-b border-gray-100 uppercase tracking-wider text-[10px]">
                    <th className="py-3 px-4">Ingredient Name</th>
                    <th className="py-3 px-4">Category</th>
                    <th className="py-3 px-4 text-center">Current Stock</th>
                    <th className="py-3 px-4 text-center">Min Threshold</th>
                    <th className="py-3 px-4 text-center">Stock Status</th>
                    <th className="py-3 px-4 text-right">Estimated Cost</th>
                    <th className="py-3 px-4 text-right">Quick Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 font-medium text-gray-700">
                  {filteredIngredients.map((ing) => (
                    <tr
                      key={ing.name}
                      className={`transition-colors ${
                        ing.status !== "In Stock"
                          ? "bg-amber-50/30 hover:bg-amber-50/50"
                          : "hover:bg-gray-50/60"
                      }`}
                    >
                      <td className="py-3 px-4 font-bold text-gray-900">{ing.name}</td>
                      <td className="py-3 px-4">{ing.category}</td>
                      <td
                        className={`py-3 px-4 text-center font-bold ${
                          ing.status === "Critical Low"
                            ? "text-red-600"
                            : ing.status === "Low Stock"
                            ? "text-amber-600"
                            : "text-emerald-600"
                        }`}
                      >
                        {ing.currentStock}
                      </td>
                      <td className="py-3 px-4 text-center text-gray-500">{ing.minThreshold}</td>
                      <td className="py-3 px-4 text-center">
                        <span
                          className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold border ${
                            ing.status === "Critical Low"
                              ? "bg-red-100 text-red-800 border-red-200"
                              : ing.status === "Low Stock"
                              ? "bg-amber-100 text-amber-800 border-amber-200"
                              : "bg-emerald-100 text-emerald-800 border-emerald-200"
                          }`}
                        >
                          {ing.status}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-right font-bold text-gray-900">{ing.estimatedCost}</td>
                      <td className="py-3 px-4 text-right">
                        {ing.status !== "In Stock" ? (
                          <button
                            onClick={() => setReorderItem(ing.name)}
                            className="px-3 py-1 bg-amber-500 hover:bg-amber-600 text-white rounded-lg text-[11px] font-bold shadow-xs cursor-pointer"
                          >
                            + Reorder PO
                          </button>
                        ) : (
                          <span className="text-[11px] text-gray-400 font-semibold">Healthy</span>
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

      {/* ══════════════════════════════════════════════════════ */}
      {/* 4. CUSTOMER INSIGHTS                                 */}
      {/* ══════════════════════════════════════════════════════ */}
      {currentTab === "customers" && (
        <div className="space-y-6">
          {/* Key Customer Insights KPIs */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-xs">
              <div className="flex items-center justify-between text-gray-400 mb-2">
                <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Total Registered Diners</span>
                <div className="w-8 h-8 rounded-lg bg-purple-50 text-purple-600 flex items-center justify-center">
                  <Users className="w-4 h-4" />
                </div>
              </div>
              <div className="text-2xl font-black text-gray-900 tracking-tight">{reportData.customers.totalDiners}</div>
              <div className="flex items-center gap-1.5 text-xs text-purple-600 font-bold mt-2">
                <ArrowUpRight className="w-3.5 h-3.5" />
                <span>{reportData.customers.growth}</span>
                <span className="text-gray-400 font-normal">{reportData.periodLabel}</span>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-xs">
              <div className="flex items-center justify-between text-gray-400 mb-2">
                <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Repeat Guest Rate</span>
                <div className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center">
                  <Heart className="w-4 h-4" />
                </div>
              </div>
              <div className="text-2xl font-black text-gray-900 tracking-tight">{reportData.customers.repeatRate}</div>
              <div className="flex items-center gap-1.5 text-xs text-emerald-600 font-bold mt-2">
                <span>Strong Brand Loyalty</span>
                <span className="text-gray-400 font-normal">· benchmark: 45%</span>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-xs">
              <div className="flex items-center justify-between text-gray-400 mb-2">
                <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Customer Lifetime Value</span>
                <div className="w-8 h-8 rounded-lg bg-teal-50 text-teal-600 flex items-center justify-center">
                  <DollarSign className="w-4 h-4" />
                </div>
              </div>
              <div className="text-2xl font-black text-gray-900 tracking-tight">{reportData.customers.clv}</div>
              <div className="flex items-center gap-1.5 text-xs text-teal-600 font-bold mt-2">
                <span>Avg Spend / Diner</span>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-xs">
              <div className="flex items-center justify-between text-gray-400 mb-2">
                <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Guest Satisfaction (CSAT)</span>
                <div className="w-8 h-8 rounded-lg bg-amber-50 text-amber-600 flex items-center justify-center">
                  <Star className="w-4 h-4 fill-amber-500 text-amber-500" />
                </div>
              </div>
              <div className="text-2xl font-black text-gray-900 tracking-tight">{reportData.customers.csat}</div>
              <div className="flex items-center gap-1.5 text-xs text-amber-700 font-bold mt-2">
                <span>{reportData.customers.reviewsCount}</span>
              </div>
            </div>
          </div>

          {/* Guest Sentiment & Feedback Quality Ratings */}
          <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-xs">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="text-sm font-bold text-gray-900">Guest Sentiment &amp; Quality Ratings</h3>
                <p className="text-xs text-gray-500 mt-0.5">Audited from {reportData.customers.reviewsCount}</p>
              </div>
              <Star className="w-5 h-5 text-amber-500 fill-amber-500" />
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div className="p-4 bg-emerald-50 border border-emerald-100 rounded-xl">
                <span className="text-[11px] font-bold text-emerald-800 uppercase block">Taste &amp; Temp</span>
                <div className="text-2xl font-black text-emerald-900 mt-0.5">{reportData.customers.sentiment.taste}</div>
                <span className="text-[10px] text-emerald-600 font-bold">● Exceptional Culinary</span>
              </div>
              <div className="p-4 bg-emerald-50 border border-emerald-100 rounded-xl">
                <span className="text-[11px] font-bold text-emerald-800 uppercase block">Staff Hospitality</span>
                <div className="text-2xl font-black text-emerald-900 mt-0.5">{reportData.customers.sentiment.staff}</div>
                <span className="text-[10px] text-emerald-600 font-bold">● 5-Star Service</span>
              </div>
              <div className="p-4 bg-blue-50 border border-blue-100 rounded-xl">
                <span className="text-[11px] font-bold text-blue-800 uppercase block">Order Speed</span>
                <div className="text-2xl font-black text-blue-900 mt-0.5">{reportData.customers.sentiment.speed}</div>
                <span className="text-[10px] text-blue-600 font-bold">● Fast Turnaround</span>
              </div>
              <div className="p-4 bg-purple-50 border border-purple-100 rounded-xl">
                <span className="text-[11px] font-bold text-purple-800 uppercase block">Packaging</span>
                <div className="text-2xl font-black text-purple-900 mt-0.5">{reportData.customers.sentiment.packaging}</div>
                <span className="text-[10px] text-purple-600 font-bold">● Eco-Friendly</span>
              </div>
            </div>
          </div>

          {/* Top VIP Guest Leaderboard Table */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-xs overflow-hidden">
            <div className="p-5 border-b border-gray-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h3 className="text-sm font-bold text-gray-900 flex items-center gap-2">
                  <span>VIP Diners &amp; Frequent Patrons Leaderboard</span>
                  <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-purple-50 text-purple-700 border border-purple-200">
                    {reportData.periodLabel}
                  </span>
                </h3>
                <p className="text-xs text-gray-500 mt-0.5">Top contributing dining guests for selected timeframe</p>
              </div>
              <span className="text-xs font-bold text-purple-700 bg-purple-50 px-2.5 py-1 rounded-full border border-purple-100">
                Top {filteredTopDiners.length} Regulars
              </span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="bg-gray-50/80 text-gray-500 font-bold border-b border-gray-100 uppercase tracking-wider text-[10px]">
                    <th className="py-3 px-4">Diner Name</th>
                    <th className="py-3 px-4">Email</th>
                    <th className="py-3 px-4 text-center">Tier</th>
                    <th className="py-3 px-4 text-center">Orders</th>
                    <th className="py-3 px-4 text-right">Period Spend</th>
                    <th className="py-3 px-4">Favorite Dish</th>
                    <th className="py-3 px-4 text-right">Reward Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 font-medium text-gray-700">
                  {filteredTopDiners.map((diner) => (
                    <tr key={diner.email} className="hover:bg-gray-50/60 transition-colors">
                      <td className="py-3 px-4 font-bold text-gray-900">{diner.name}</td>
                      <td className="py-3 px-4 text-gray-500">{diner.email}</td>
                      <td className="py-3 px-4 text-center">
                        <span
                          className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold border ${
                            diner.tier === "Platinum VIP"
                              ? "bg-purple-100 text-purple-800 border-purple-200"
                              : diner.tier === "Gold Member"
                              ? "bg-amber-100 text-amber-800 border-amber-200"
                              : "bg-slate-100 text-slate-800 border-slate-200"
                          }`}
                        >
                          {diner.tier}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-center font-bold text-gray-900">{diner.orders}</td>
                      <td className="py-3 px-4 text-right font-black text-gray-900">{diner.spend}</td>
                      <td className="py-3 px-4 text-gray-800">{diner.favoriteDish}</td>
                      <td className="py-3 px-4 text-right">
                        <button
                          onClick={() => showToast(diner.toastMsg)}
                          className={`px-2.5 py-1 border rounded-lg text-[11px] font-bold cursor-pointer ${
                            diner.tier === "Platinum VIP"
                              ? "bg-purple-50 hover:bg-purple-100 text-purple-700 border-purple-200"
                              : "bg-amber-50 hover:bg-amber-100 text-amber-700 border-amber-200"
                          }`}
                        >
                          {diner.rewardLabel}
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* Reorder Modal */}
      {reorderItem && (
        <div
          onClick={(e) => {
            if (e.target === e.currentTarget) setReorderItem(null);
          }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 backdrop-blur-xs p-4 animate-in fade-in overscroll-contain overflow-y-auto"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-gray-100 overscroll-contain my-auto"
          >
            <div className="flex items-center justify-between pb-3 border-b border-gray-100">
              <h3 className="text-base font-bold text-gray-900 flex items-center gap-2">
                <Package className="w-5 h-5 text-amber-500" />
                <span>Create Purchase Order</span>
              </h3>
              <button
                onClick={() => setReorderItem(null)}
                className="text-gray-400 hover:text-gray-600 p-1 rounded-lg"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="py-4 space-y-3">
              <p className="text-xs text-gray-600">
                You are generating a restock Purchase Order (PO) for:
              </p>
              <div className="p-3 bg-amber-50 border border-amber-200 rounded-xl text-amber-900 font-bold text-sm">
                {reorderItem}
              </div>
              <p className="text-[11px] text-gray-500">
                Authorized supplier will be immediately notified via Electronic Data Interchange (EDI) and delivery scheduled for tomorrow morning 07:00 AM.
              </p>
            </div>
            <div className="flex items-center justify-end gap-2 pt-3 border-t border-gray-100">
              <button
                onClick={() => setReorderItem(null)}
                className="px-4 py-2 rounded-xl border border-gray-200 text-gray-600 hover:bg-gray-50 text-xs font-bold cursor-pointer"
              >
                Cancel
              </button>
              <button
                onClick={handleConfirmReorder}
                className="px-4 py-2 rounded-xl bg-[#05a363] hover:bg-emerald-700 text-white text-xs font-bold cursor-pointer shadow-xs"
              >
                Confirm &amp; Dispatch PO
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
