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
  X,
  ExternalLink,
  ShieldCheck,
  CreditCard,
  QrCode,
  Banknote,
  Smartphone,
  Heart,
  Award,
} from "lucide-react";
import { useOrders } from "../../context/OrderContext";

export type ReportType = "sales" | "orders" | "inventory" | "customers";

interface ReportsTabProps {
  activeSubTab?: ReportType;
  onSubTabChange?: (tab: ReportType) => void;
  searchFilter?: string;
}

export default function ReportsTab({
  activeSubTab = "sales",
  onSubTabChange,
  searchFilter = "",
}: ReportsTabProps) {
  const { orders } = useOrders();
  const [currentTab, setCurrentTab] = useState<ReportType>(activeSubTab);
  const [timeRange, setTimeRange] = useState<"today" | "week" | "month" | "quarter" | "year">("month");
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
      showToast("Live analytics and reporting indices updated successfully.");
    }, 700);
  };

  const handleExportCSV = () => {
    let csvContent = "data:text/csv;charset=utf-8,";
    if (currentTab === "sales") {
      csvContent += "Transaction ID,Date,Customer,Channel,Gross Sales,Tax,Discount,Net Revenue,Status\n";
      csvContent += "TX-9042,2024-10-26,Sarah Connor,Dine-In Table 4,$78.50,$7.85,$0.00,$86.35,Settled\n";
      csvContent += "TX-9041,2024-10-26,Alex Vance,Takeaway Counter,$42.00,$4.20,$5.00,$41.20,Settled\n";
      csvContent += "TX-9040,2024-10-26,David Kim,Online Storefront,$64.00,$6.40,$0.00,$70.40,Settled\n";
      csvContent += "TX-9039,2024-10-26,Walk-in Guest,Dine-In Table 2,$29.50,$2.95,$0.00,$32.45,Settled\n";
    } else if (currentTab === "orders") {
      csvContent += "Order ID,Customer,Channel,Items Count,Turnaround Min,Kitchen Station,Status\n";
      csvContent += "TB-1024,Sarah Connor,Dine-In Table 4,4,12.5,Station B (Pizza),Delivered\n";
      csvContent += "TB-1023,Alex Vance,Takeaway,2,9.2,Station A (Grill),Delivered\n";
      csvContent += "TB-1022,David Kim,Delivery,3,24.1,Station C (Wok),Delivered\n";
    } else if (currentTab === "inventory") {
      csvContent += "Ingredient SKU,Category,Current Stock,Min Threshold,Unit,Status,Reorder Cost\n";
      csvContent += "WAGYU-PATTY-01,Meat,14,30,pcs,Low Stock,$180.00\n";
      csvContent += "MOZZ-BUFALA-02,Dairy,8,15,kg,Low Stock,$95.00\n";
      csvContent += "SALMON-FILLET-03,Seafood,4.5,10,kg,Low Stock,$120.00\n";
      csvContent += "BRIOCHE-BUN-04,Bakery,95,50,pcs,Healthy,$45.00\n";
    } else {
      csvContent += "Customer ID,Full Name,Email,Tier,Orders Count,Lifetime Spend,CSAT Rating\n";
      csvContent += "C-01,Alex Vance,alex.vance@example.com,Gold Member,18,$485.50,5.0\n";
      csvContent += "C-02,Sarah Connor,sarah.c@sky.net,Platinum VIP,24,$620.00,5.0\n";
      csvContent += "C-03,David Kim,david.kim@seoul.kr,Silver Member,9,$215.00,4.8\n";
    }

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `TastyByte_${currentTab}_report_${timeRange}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    showToast(`Exported ${currentTab.toUpperCase()} report to CSV.`);
  };

  const handlePrint = () => {
    window.print();
  };

  // Reorder Modal State for Inventory
  const [reorderItem, setReorderItem] = useState<string | null>(null);
  const handleConfirmReorder = () => {
    showToast(`Purchase Order dispatched for ${reorderItem}! Vendor confirmed delivery.`);
    setReorderItem(null);
  };

  // Sub-tabs definition
  const subTabs = [
    {
      id: "sales" as ReportType,
      label: "Sales & Revenue Reports",
      shortLabel: "Sales & Revenue",
      icon: DollarSign,
      badge: "$42.8k MTD",
      color: "emerald",
      desc: "Gross & net revenue, average ticket, payment channels, & hourly sales rushes.",
    },
    {
      id: "orders" as ReportType,
      label: "Order Management Reports",
      shortLabel: "Order Management",
      icon: ShoppingBag,
      badge: "98.2% On-Time",
      color: "blue",
      desc: "Turnaround duration, station fulfillment speed, channel split, & delay audits.",
    },
    {
      id: "inventory" as ReportType,
      label: "Product & Inventory Reports",
      shortLabel: "Product & Inventory",
      icon: Package,
      badge: "4 Low Stock",
      color: "amber",
      desc: "Culinary Stars vs Dogs menu matrix, raw ingredient levels, & waste tracking.",
    },
    {
      id: "customers" as ReportType,
      label: "Customer Insights",
      shortLabel: "Customer Insights",
      icon: Users,
      badge: "3,840 Diners",
      color: "purple",
      desc: "VIP loyalty distribution, retention rates, CSAT sentiment, & patron lifetime value.",
    },
  ];

  return (
    <div className="space-y-6">
      {/* Toast Alert */}
      {toastMessage && (
        <div className="fixed top-5 right-5 z-50 bg-gray-900 text-white px-4 py-3 rounded-xl shadow-xl flex items-center gap-2.5 text-xs font-semibold animate-in fade-in slide-in-from-top-3 duration-200">
          <CheckCircle2 className="w-4 h-4 text-emerald-400" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Header & Breadcrumb */}
      <div className="bg-white rounded-2xl p-5 sm:p-6 border border-gray-100 shadow-[0_2px_8px_rgba(0,0,0,0.02)] flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-xs font-medium text-gray-400 mb-1">
            <span>Admin</span>
            <ChevronRight className="w-3.5 h-3.5 text-gray-300" />
            <span className="text-gray-600 font-semibold">Reports &amp; Intelligence</span>
            <ChevronRight className="w-3.5 h-3.5 text-gray-300" />
            <span className="text-[#05a363] font-bold">
              {subTabs.find((t) => t.id === currentTab)?.shortLabel}
            </span>
          </div>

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
          {/* Timeframe Dropdown */}
          <div className="flex items-center bg-gray-50 border border-gray-200 rounded-xl p-1 text-xs font-semibold text-gray-600">
            <Calendar className="w-3.5 h-3.5 text-gray-400 ml-2 mr-1.5" />
            <select
              value={timeRange}
              onChange={(e) => setTimeRange(e.target.value as any)}
              className="bg-transparent pr-2 py-1 outline-none text-xs font-semibold text-gray-700 cursor-pointer"
            >
              <option value="today">Today (Live)</option>
              <option value="week">Last 7 Days</option>
              <option value="month">This Month (Oct 2024)</option>
              <option value="quarter">This Quarter (Q4)</option>
              <option value="year">Year to Date (2024)</option>
            </select>
          </div>

          {/* Refresh button */}
          <button
            onClick={handleRefresh}
            title="Refresh Data"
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
              <div className="text-2xl font-black text-gray-900 tracking-tight">$42,850.00</div>
              <div className="flex items-center gap-1.5 text-xs text-emerald-600 font-bold mt-2">
                <ArrowUpRight className="w-3.5 h-3.5" />
                <span>+14.8%</span>
                <span className="text-gray-400 font-normal">vs previous month</span>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-xs">
              <div className="flex items-center justify-between text-gray-400 mb-2">
                <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Net Operating Profit</span>
                <div className="w-8 h-8 rounded-lg bg-teal-50 text-teal-600 flex items-center justify-center">
                  <TrendingUp className="w-4 h-4" />
                </div>
              </div>
              <div className="text-2xl font-black text-gray-900 tracking-tight">$29,995.00</div>
              <div className="flex items-center gap-1.5 text-xs text-teal-600 font-bold mt-2">
                <Percent className="w-3.5 h-3.5" />
                <span>70.0% Net Margin</span>
                <span className="text-gray-400 font-normal">after food cost</span>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-xs">
              <div className="flex items-center justify-between text-gray-400 mb-2">
                <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Average Order Value</span>
                <div className="w-8 h-8 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center">
                  <ShoppingBag className="w-4 h-4" />
                </div>
              </div>
              <div className="text-2xl font-black text-gray-900 tracking-tight">$33.48</div>
              <div className="flex items-center gap-1.5 text-xs text-blue-600 font-bold mt-2">
                <ArrowUpRight className="w-3.5 h-3.5" />
                <span>+$2.10</span>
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
              <div className="text-2xl font-black text-gray-900 tracking-tight">$4,285.00</div>
              <div className="flex items-center gap-1.5 text-xs text-purple-600 font-bold mt-2">
                <span>10% VAT Collected</span>
                <span className="text-gray-400 font-normal">· audited</span>
              </div>
            </div>
          </div>

          {/* Payment & Channel Distribution Breakdown */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Payment Method Breakdown */}
            <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-xs">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="text-sm font-bold text-gray-900">Revenue by Payment Method</h3>
                  <p className="text-xs text-gray-500 mt-0.5">Real-time split of collected tenders</p>
                </div>
                <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-100">
                  100% Reconciled
                </span>
              </div>

              <div className="space-y-4">
                <div>
                  <div className="flex items-center justify-between text-xs font-semibold mb-1">
                    <span className="flex items-center gap-2 text-gray-700">
                      <QrCode className="w-4 h-4 text-emerald-600" />
                      <span>KHQR / ABA Pay</span>
                    </span>
                    <span className="text-gray-900 font-bold">$16,280.00 (38%)</span>
                  </div>
                  <div className="w-full bg-gray-100 rounded-full h-2">
                    <div className="bg-emerald-500 h-2 rounded-full" style={{ width: "38%" }} />
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between text-xs font-semibold mb-1">
                    <span className="flex items-center gap-2 text-gray-700">
                      <CreditCard className="w-4 h-4 text-blue-600" />
                      <span>Credit / Debit Cards (Visa/Mastercard)</span>
                    </span>
                    <span className="text-gray-900 font-bold">$15,420.00 (36%)</span>
                  </div>
                  <div className="w-full bg-gray-100 rounded-full h-2">
                    <div className="bg-blue-500 h-2 rounded-full" style={{ width: "36%" }} />
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between text-xs font-semibold mb-1">
                    <span className="flex items-center gap-2 text-gray-700">
                      <Banknote className="w-4 h-4 text-amber-600" />
                      <span>Cash on Hand / Counter</span>
                    </span>
                    <span className="text-gray-900 font-bold">$7,710.00 (18%)</span>
                  </div>
                  <div className="w-full bg-gray-100 rounded-full h-2">
                    <div className="bg-amber-500 h-2 rounded-full" style={{ width: "18%" }} />
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between text-xs font-semibold mb-1">
                    <span className="flex items-center gap-2 text-gray-700">
                      <Smartphone className="w-4 h-4 text-purple-600" />
                      <span>Apple Pay / Digital Wallets</span>
                    </span>
                    <span className="text-gray-900 font-bold">$3,440.00 (8%)</span>
                  </div>
                  <div className="w-full bg-gray-100 rounded-full h-2">
                    <div className="bg-purple-500 h-2 rounded-full" style={{ width: "8%" }} />
                  </div>
                </div>
              </div>
            </div>

            {/* Sales by Dining Fulfillment Mode */}
            <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-xs">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="text-sm font-bold text-gray-900">Sales by Dining Mode</h3>
                  <p className="text-xs text-gray-500 mt-0.5">Dine-in vs Counter POS vs Delivery</p>
                </div>
                <span className="text-xs font-bold text-gray-600 bg-gray-100 px-2.5 py-1 rounded-full">
                  1,280 Orders
                </span>
              </div>

              <div className="grid grid-cols-3 gap-3 mb-5">
                <div className="p-3 bg-emerald-50/70 border border-emerald-100 rounded-xl text-center">
                  <span className="text-[11px] font-bold text-emerald-800 uppercase block">Dine-In</span>
                  <div className="text-lg font-black text-emerald-900 mt-0.5">$23,560</div>
                  <span className="text-[10px] text-emerald-600 font-bold">55% of volume</span>
                </div>
                <div className="p-3 bg-blue-50/70 border border-blue-100 rounded-xl text-center">
                  <span className="text-[11px] font-bold text-blue-800 uppercase block">Takeaway</span>
                  <div className="text-lg font-black text-blue-900 mt-0.5">$11,140</div>
                  <span className="text-[10px] text-blue-600 font-bold">26% of volume</span>
                </div>
                <div className="p-3 bg-purple-50/70 border border-purple-100 rounded-xl text-center">
                  <span className="text-[11px] font-bold text-purple-800 uppercase block">Delivery</span>
                  <div className="text-lg font-black text-purple-900 mt-0.5">$8,150</div>
                  <span className="text-[10px] text-purple-600 font-bold">19% of volume</span>
                </div>
              </div>

              {/* Peak Hourly Rushes */}
              <div className="border-t border-gray-100 pt-4">
                <h4 className="text-xs font-bold text-gray-700 mb-2">Peak Trading Hours</h4>
                <div className="space-y-2 text-xs">
                  <div className="flex items-center justify-between text-gray-600">
                    <span>Lunch Rush (11:30 AM – 2:00 PM)</span>
                    <span className="font-bold text-gray-900">$14,280.00</span>
                  </div>
                  <div className="flex items-center justify-between text-gray-600">
                    <span>Afternoon Lull (2:00 PM – 5:30 PM)</span>
                    <span className="font-bold text-gray-900">$4,120.00</span>
                  </div>
                  <div className="flex items-center justify-between text-gray-600">
                    <span className="text-emerald-700 font-semibold">★ Prime Dinner Rush (6:00 PM – 9:30 PM)</span>
                    <span className="font-bold text-emerald-700">$21,350.00</span>
                  </div>
                  <div className="flex items-center justify-between text-gray-600">
                    <span>Late Night (9:30 PM – 11:00 PM)</span>
                    <span className="font-bold text-gray-900">$3,100.00</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Revenue Audit Table */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-xs overflow-hidden">
            <div className="p-5 border-b border-gray-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h3 className="text-sm font-bold text-gray-900">Recent Revenue Transactions</h3>
                <p className="text-xs text-gray-500 mt-0.5">Audited settled sales orders</p>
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
                  <tr className="hover:bg-gray-50/60 transition-colors">
                    <td className="py-3 px-4 font-mono font-bold text-gray-900">#TX-9042</td>
                    <td className="py-3 px-4 font-semibold text-gray-900">Sarah Connor (VIP)</td>
                    <td className="py-3 px-4">
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
                        Table 4 (Dine-In)
                      </span>
                    </td>
                    <td className="py-3 px-4 flex items-center gap-1.5">
                      <CreditCard className="w-3.5 h-3.5 text-blue-500" />
                      <span>Visa Card</span>
                    </td>
                    <td className="py-3 px-4 text-right">$78.50</td>
                    <td className="py-3 px-4 text-right">$7.85</td>
                    <td className="py-3 px-4 text-right text-gray-400">$0.00</td>
                    <td className="py-3 px-4 text-right font-black text-gray-900">$86.35</td>
                    <td className="py-3 px-4 text-center">
                      <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full">
                        <CheckCircle2 className="w-3 h-3" /> Settled
                      </span>
                    </td>
                  </tr>

                  <tr className="hover:bg-gray-50/60 transition-colors">
                    <td className="py-3 px-4 font-mono font-bold text-gray-900">#TX-9041</td>
                    <td className="py-3 px-4 font-semibold text-gray-900">Alex Vance</td>
                    <td className="py-3 px-4">
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-blue-50 text-blue-700 border border-blue-200">
                        Takeaway Counter
                      </span>
                    </td>
                    <td className="py-3 px-4 flex items-center gap-1.5">
                      <QrCode className="w-3.5 h-3.5 text-emerald-500" />
                      <span>ABA KHQR</span>
                    </td>
                    <td className="py-3 px-4 text-right">$42.00</td>
                    <td className="py-3 px-4 text-right">$4.20</td>
                    <td className="py-3 px-4 text-right text-amber-600 font-bold">-$5.00</td>
                    <td className="py-3 px-4 text-right font-black text-gray-900">$41.20</td>
                    <td className="py-3 px-4 text-center">
                      <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full">
                        <CheckCircle2 className="w-3 h-3" /> Settled
                      </span>
                    </td>
                  </tr>

                  <tr className="hover:bg-gray-50/60 transition-colors">
                    <td className="py-3 px-4 font-mono font-bold text-gray-900">#TX-9040</td>
                    <td className="py-3 px-4 font-semibold text-gray-900">David Kim</td>
                    <td className="py-3 px-4">
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-purple-50 text-purple-700 border border-purple-200">
                        Delivery Storefront
                      </span>
                    </td>
                    <td className="py-3 px-4 flex items-center gap-1.5">
                      <CreditCard className="w-3.5 h-3.5 text-blue-500" />
                      <span>Mastercard</span>
                    </td>
                    <td className="py-3 px-4 text-right">$64.00</td>
                    <td className="py-3 px-4 text-right">$6.40</td>
                    <td className="py-3 px-4 text-right text-gray-400">$0.00</td>
                    <td className="py-3 px-4 text-right font-black text-gray-900">$70.40</td>
                    <td className="py-3 px-4 text-center">
                      <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full">
                        <CheckCircle2 className="w-3 h-3" /> Settled
                      </span>
                    </td>
                  </tr>

                  <tr className="hover:bg-gray-50/60 transition-colors">
                    <td className="py-3 px-4 font-mono font-bold text-gray-900">#TX-9039</td>
                    <td className="py-3 px-4 font-semibold text-gray-900">Walk-in Patron</td>
                    <td className="py-3 px-4">
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
                        Table 2 (Dine-In)
                      </span>
                    </td>
                    <td className="py-3 px-4 flex items-center gap-1.5">
                      <Banknote className="w-3.5 h-3.5 text-amber-500" />
                      <span>Cash USD</span>
                    </td>
                    <td className="py-3 px-4 text-right">$29.50</td>
                    <td className="py-3 px-4 text-right">$2.95</td>
                    <td className="py-3 px-4 text-right text-gray-400">$0.00</td>
                    <td className="py-3 px-4 text-right font-black text-gray-900">$32.45</td>
                    <td className="py-3 px-4 text-center">
                      <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full">
                        <CheckCircle2 className="w-3 h-3" /> Settled
                      </span>
                    </td>
                  </tr>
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
              <div className="text-2xl font-black text-gray-900 tracking-tight">1,280 Orders</div>
              <div className="flex items-center gap-1.5 text-xs text-blue-600 font-bold mt-2">
                <ArrowUpRight className="w-3.5 h-3.5" />
                <span>+8.5% volume</span>
                <span className="text-gray-400 font-normal">this period</span>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-xs">
              <div className="flex items-center justify-between text-gray-400 mb-2">
                <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Fulfillment Rate</span>
                <div className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center">
                  <CheckCircle2 className="w-4 h-4" />
                </div>
              </div>
              <div className="text-2xl font-black text-gray-900 tracking-tight">98.2%</div>
              <div className="flex items-center gap-1.5 text-xs text-emerald-600 font-bold mt-2">
                <span>1,257 Delivered</span>
                <span className="text-gray-400 font-normal">· 23 Cancelled</span>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-xs">
              <div className="flex items-center justify-between text-gray-400 mb-2">
                <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Avg Kitchen Prep</span>
                <div className="w-8 h-8 rounded-lg bg-amber-50 text-amber-600 flex items-center justify-center">
                  <Clock className="w-4 h-4" />
                </div>
              </div>
              <div className="text-2xl font-black text-gray-900 tracking-tight">13.5 min</div>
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
              <div className="text-2xl font-black text-gray-900 tracking-tight">42.0 min</div>
              <div className="flex items-center gap-1.5 text-xs text-purple-600 font-bold mt-2">
                <span>Table Velocity</span>
                <span className="text-gray-400 font-normal">· 2.4 turns/table</span>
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
                <div className="p-3 bg-gray-50 rounded-xl border border-gray-100 flex items-center justify-between">
                  <div>
                    <span className="text-xs font-bold text-gray-900 block">Station A: Grill &amp; Burgers</span>
                    <span className="text-[11px] text-gray-500">412 orders completed</span>
                  </div>
                  <div className="text-right">
                    <span className="text-sm font-black text-gray-900">11.2 min</span>
                    <span className="text-[10px] text-emerald-600 font-bold block">99.1% on-time</span>
                  </div>
                </div>

                <div className="p-3 bg-gray-50 rounded-xl border border-gray-100 flex items-center justify-between">
                  <div>
                    <span className="text-xs font-bold text-gray-900 block">Station B: Woodfire Pizza</span>
                    <span className="text-[11px] text-gray-500">348 orders completed</span>
                  </div>
                  <div className="text-right">
                    <span className="text-sm font-black text-gray-900">15.4 min</span>
                    <span className="text-[10px] text-amber-600 font-bold block">96.2% on-time</span>
                  </div>
                </div>

                <div className="p-3 bg-gray-50 rounded-xl border border-gray-100 flex items-center justify-between">
                  <div>
                    <span className="text-xs font-bold text-gray-900 block">Station C: Wok &amp; Asian Bowls</span>
                    <span className="text-[11px] text-gray-500">315 orders completed</span>
                  </div>
                  <div className="text-right">
                    <span className="text-sm font-black text-gray-900">12.0 min</span>
                    <span className="text-[10px] text-emerald-600 font-bold block">98.4% on-time</span>
                  </div>
                </div>

                <div className="p-3 bg-gray-50 rounded-xl border border-gray-100 flex items-center justify-between">
                  <div>
                    <span className="text-xs font-bold text-gray-900 block">Station D: Bar &amp; Beverages</span>
                    <span className="text-[11px] text-gray-500">205 orders completed</span>
                  </div>
                  <div className="text-right">
                    <span className="text-sm font-black text-gray-900">4.1 min</span>
                    <span className="text-[10px] text-emerald-600 font-bold block">100% on-time</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Cancellation Root Cause & Exceptions */}
            <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-xs">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="text-sm font-bold text-gray-900">Order Cancellation Analysis</h3>
                  <p className="text-xs text-gray-500 mt-0.5">23 total exceptions (1.8% rate)</p>
                </div>
                <AlertTriangle className="w-5 h-5 text-amber-500" />
              </div>

              <div className="space-y-4">
                <div>
                  <div className="flex items-center justify-between text-xs font-semibold mb-1">
                    <span className="text-gray-700">Out of Stock Ingredient (Fresh Salmon)</span>
                    <span className="text-gray-900 font-bold">10 orders (43.5%)</span>
                  </div>
                  <div className="w-full bg-gray-100 rounded-full h-2">
                    <div className="bg-amber-500 h-2 rounded-full" style={{ width: "43.5%" }} />
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between text-xs font-semibold mb-1">
                    <span className="text-gray-700">Customer Change of Mind / Timeout</span>
                    <span className="text-gray-900 font-bold">6 orders (26.1%)</span>
                  </div>
                  <div className="w-full bg-gray-100 rounded-full h-2">
                    <div className="bg-blue-500 h-2 rounded-full" style={{ width: "26.1%" }} />
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between text-xs font-semibold mb-1">
                    <span className="text-gray-700">Kitchen Rush Delay Exceeded</span>
                    <span className="text-gray-900 font-bold">4 orders (17.4%)</span>
                  </div>
                  <div className="w-full bg-gray-100 rounded-full h-2">
                    <div className="bg-red-500 h-2 rounded-full" style={{ width: "17.4%" }} />
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between text-xs font-semibold mb-1">
                    <span className="text-gray-700">Accidental Double POS Entry</span>
                    <span className="text-gray-900 font-bold">3 orders (13.0%)</span>
                  </div>
                  <div className="w-full bg-gray-100 rounded-full h-2">
                    <div className="bg-purple-500 h-2 rounded-full" style={{ width: "13.0%" }} />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Detailed Order Fulfillment Log */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-xs overflow-hidden">
            <div className="p-5 border-b border-gray-100 flex items-center justify-between">
              <div>
                <h3 className="text-sm font-bold text-gray-900">Order Management Audit Trail</h3>
                <p className="text-xs text-gray-500 mt-0.5">Live order performance log</p>
              </div>
              <span className="text-xs font-bold text-gray-500">Auto-synced</span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="bg-gray-50/80 text-gray-500 font-bold border-b border-gray-100 uppercase tracking-wider text-[10px]">
                    <th className="py-3 px-4">Order ID</th>
                    <th className="py-3 px-4">Customer</th>
                    <th className="py-3 px-4">Channel</th>
                    <th className="py-3 px-4">Items</th>
                    <th className="py-3 px-4 text-center">Prep Time</th>
                    <th className="py-3 px-4">Station</th>
                    <th className="py-3 px-4 text-center">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 font-medium text-gray-700">
                  <tr className="hover:bg-gray-50/60 transition-colors">
                    <td className="py-3 px-4 font-mono font-bold text-gray-900">#TB-1024</td>
                    <td className="py-3 px-4 font-semibold text-gray-900">Sarah Connor</td>
                    <td className="py-3 px-4">Table 4 (Dine-In)</td>
                    <td className="py-3 px-4">Truffle Pizza, Caesar Salad, Red Wine</td>
                    <td className="py-3 px-4 text-center font-bold text-emerald-600">12.5 min</td>
                    <td className="py-3 px-4">Station B (Woodfire Pizza)</td>
                    <td className="py-3 px-4 text-center">
                      <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200">
                        Delivered
                      </span>
                    </td>
                  </tr>

                  <tr className="hover:bg-gray-50/60 transition-colors">
                    <td className="py-3 px-4 font-mono font-bold text-gray-900">#TB-1023</td>
                    <td className="py-3 px-4 font-semibold text-gray-900">Alex Vance</td>
                    <td className="py-3 px-4">Counter Takeaway</td>
                    <td className="py-3 px-4">Smash Double Burger, Fries, Coke</td>
                    <td className="py-3 px-4 text-center font-bold text-emerald-600">9.2 min</td>
                    <td className="py-3 px-4">Station A (Grill &amp; Burgers)</td>
                    <td className="py-3 px-4 text-center">
                      <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200">
                        Delivered
                      </span>
                    </td>
                  </tr>

                  <tr className="hover:bg-gray-50/60 transition-colors">
                    <td className="py-3 px-4 font-mono font-bold text-gray-900">#TB-1022</td>
                    <td className="py-3 px-4 font-semibold text-gray-900">David Kim</td>
                    <td className="py-3 px-4">Delivery Dispatch</td>
                    <td className="py-3 px-4">Spicy Salmon Poke Bowl, Miso Soup</td>
                    <td className="py-3 px-4 text-center font-bold text-blue-600">24.1 min</td>
                    <td className="py-3 px-4">Station C (Wok &amp; Asian)</td>
                    <td className="py-3 px-4 text-center">
                      <span className="inline-flex items-center gap-1 text-[11px] font-bold text-purple-700 bg-purple-50 px-2.5 py-0.5 rounded-full border border-purple-200">
                        Out for Delivery
                      </span>
                    </td>
                  </tr>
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
              <div className="text-2xl font-black text-gray-900 tracking-tight">48 Items</div>
              <div className="flex items-center gap-1.5 text-xs text-emerald-600 font-bold mt-2">
                <span>6 Categories</span>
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
              <div className="text-2xl font-black text-gray-900 tracking-tight">$18,650.00</div>
              <div className="flex items-center gap-1.5 text-xs text-teal-600 font-bold mt-2">
                <span>Raw Goods on hand</span>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-5 border border-amber-200/80 bg-amber-50/20 shadow-xs">
              <div className="flex items-center justify-between text-gray-400 mb-2">
                <span className="text-xs font-semibold text-amber-800 uppercase tracking-wider">Low Stock Warnings</span>
                <div className="w-8 h-8 rounded-lg bg-amber-100 text-amber-700 flex items-center justify-center">
                  <AlertTriangle className="w-4 h-4" />
                </div>
              </div>
              <div className="text-2xl font-black text-amber-900 tracking-tight">4 Ingredients</div>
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
              <div className="text-2xl font-black text-gray-900 tracking-tight">1.6%</div>
              <div className="flex items-center gap-1.5 text-xs text-emerald-600 font-bold mt-2">
                <span>-0.4% improvement</span>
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
                <h3 className="text-sm font-bold text-gray-900">Raw Ingredient Stock &amp; Reorder Level Tracker</h3>
                <p className="text-xs text-gray-500 mt-0.5">Real-time pantry and kitchen walk-in inventory</p>
              </div>
              <span className="text-xs font-bold text-amber-700 bg-amber-50 border border-amber-200 px-3 py-1 rounded-full">
                4 Critical Low Stock Alerts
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
                  <tr className="bg-amber-50/30 hover:bg-amber-50/50 transition-colors">
                    <td className="py-3 px-4 font-bold text-gray-900">Wagyu Beef Patties (A5 Grade)</td>
                    <td className="py-3 px-4">Butcher / Proteins</td>
                    <td className="py-3 px-4 text-center font-bold text-red-600">14 pcs</td>
                    <td className="py-3 px-4 text-center text-gray-500">30 pcs</td>
                    <td className="py-3 px-4 text-center">
                      <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-red-100 text-red-800 border border-red-200">
                        Critical Low
                      </span>
                    </td>
                    <td className="py-3 px-4 text-right font-bold text-gray-900">$180.00</td>
                    <td className="py-3 px-4 text-right">
                      <button
                        onClick={() => setReorderItem("Wagyu Beef Patties (A5)")}
                        className="px-3 py-1 bg-amber-500 hover:bg-amber-600 text-white rounded-lg text-[11px] font-bold shadow-xs cursor-pointer"
                      >
                        + Reorder PO
                      </button>
                    </td>
                  </tr>

                  <tr className="bg-amber-50/30 hover:bg-amber-50/50 transition-colors">
                    <td className="py-3 px-4 font-bold text-gray-900">Fresh Salmon Fillets (Sashimi Grade)</td>
                    <td className="py-3 px-4">Seafood / Raw Bar</td>
                    <td className="py-3 px-4 text-center font-bold text-red-600">4.5 kg</td>
                    <td className="py-3 px-4 text-center text-gray-500">12.0 kg</td>
                    <td className="py-3 px-4 text-center">
                      <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-red-100 text-red-800 border border-red-200">
                        Critical Low
                      </span>
                    </td>
                    <td className="py-3 px-4 text-right font-bold text-gray-900">$120.00</td>
                    <td className="py-3 px-4 text-right">
                      <button
                        onClick={() => setReorderItem("Fresh Salmon Fillets")}
                        className="px-3 py-1 bg-amber-500 hover:bg-amber-600 text-white rounded-lg text-[11px] font-bold shadow-xs cursor-pointer"
                      >
                        + Reorder PO
                      </button>
                    </td>
                  </tr>

                  <tr className="bg-amber-50/30 hover:bg-amber-50/50 transition-colors">
                    <td className="py-3 px-4 font-bold text-gray-900">Mozzarella di Bufala</td>
                    <td className="py-3 px-4">Dairy &amp; Cheeses</td>
                    <td className="py-3 px-4 text-center font-bold text-amber-600">8.0 kg</td>
                    <td className="py-3 px-4 text-center text-gray-500">18.0 kg</td>
                    <td className="py-3 px-4 text-center">
                      <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-amber-100 text-amber-800 border border-amber-200">
                        Low Stock
                      </span>
                    </td>
                    <td className="py-3 px-4 text-right font-bold text-gray-900">$95.00</td>
                    <td className="py-3 px-4 text-right">
                      <button
                        onClick={() => setReorderItem("Mozzarella di Bufala")}
                        className="px-3 py-1 bg-amber-500 hover:bg-amber-600 text-white rounded-lg text-[11px] font-bold shadow-xs cursor-pointer"
                      >
                        + Reorder PO
                      </button>
                    </td>
                  </tr>

                  <tr className="hover:bg-gray-50/60 transition-colors">
                    <td className="py-3 px-4 font-bold text-gray-900">Artisan Brioche Buns</td>
                    <td className="py-3 px-4">Bakery</td>
                    <td className="py-3 px-4 text-center font-bold text-emerald-600">95 pcs</td>
                    <td className="py-3 px-4 text-center text-gray-500">50 pcs</td>
                    <td className="py-3 px-4 text-center">
                      <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-800 border border-emerald-200">
                        In Stock
                      </span>
                    </td>
                    <td className="py-3 px-4 text-right font-bold text-gray-900">$45.00</td>
                    <td className="py-3 px-4 text-right">
                      <span className="text-[11px] text-gray-400 font-semibold">Healthy</span>
                    </td>
                  </tr>

                  <tr className="hover:bg-gray-50/60 transition-colors">
                    <td className="py-3 px-4 font-bold text-gray-900">San Marzano Italian Tomatoes</td>
                    <td className="py-3 px-4">Pantry Canned</td>
                    <td className="py-3 px-4 text-center font-bold text-emerald-600">45 cans</td>
                    <td className="py-3 px-4 text-center text-gray-500">25 cans</td>
                    <td className="py-3 px-4 text-center">
                      <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-800 border border-emerald-200">
                        In Stock
                      </span>
                    </td>
                    <td className="py-3 px-4 text-right font-bold text-gray-900">$65.00</td>
                    <td className="py-3 px-4 text-right">
                      <span className="text-[11px] text-gray-400 font-semibold">Healthy</span>
                    </td>
                  </tr>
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
              <div className="text-2xl font-black text-gray-900 tracking-tight">3,840 Diners</div>
              <div className="flex items-center gap-1.5 text-xs text-purple-600 font-bold mt-2">
                <ArrowUpRight className="w-3.5 h-3.5" />
                <span>+12.4% new guests</span>
                <span className="text-gray-400 font-normal">this month</span>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-xs">
              <div className="flex items-center justify-between text-gray-400 mb-2">
                <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Repeat Guest Rate</span>
                <div className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center">
                  <Heart className="w-4 h-4" />
                </div>
              </div>
              <div className="text-2xl font-black text-gray-900 tracking-tight">64.8%</div>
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
              <div className="text-2xl font-black text-gray-900 tracking-tight">$192.40</div>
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
              <div className="text-2xl font-black text-gray-900 tracking-tight">4.9 / 5.0</div>
              <div className="flex items-center gap-1.5 text-xs text-amber-700 font-bold mt-2">
                <span>1,420 Verified Reviews</span>
              </div>
            </div>
          </div>

          {/* Guest Sentiment & Feedback Quality Ratings */}
          <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-xs">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="text-sm font-bold text-gray-900">Guest Sentiment &amp; Quality Ratings</h3>
                <p className="text-xs text-gray-500 mt-0.5">Audited from 1,420 post-dining verified reviews</p>
              </div>
              <Star className="w-5 h-5 text-amber-500 fill-amber-500" />
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div className="p-4 bg-emerald-50 border border-emerald-100 rounded-xl">
                <span className="text-[11px] font-bold text-emerald-800 uppercase block">Taste &amp; Temp</span>
                <div className="text-2xl font-black text-emerald-900 mt-0.5">98%</div>
                <span className="text-[10px] text-emerald-600 font-bold">● Exceptional Culinary</span>
              </div>
              <div className="p-4 bg-emerald-50 border border-emerald-100 rounded-xl">
                <span className="text-[11px] font-bold text-emerald-800 uppercase block">Staff Hospitality</span>
                <div className="text-2xl font-black text-emerald-900 mt-0.5">99%</div>
                <span className="text-[10px] text-emerald-600 font-bold">● 5-Star Service</span>
              </div>
              <div className="p-4 bg-blue-50 border border-blue-100 rounded-xl">
                <span className="text-[11px] font-bold text-blue-800 uppercase block">Order Speed</span>
                <div className="text-2xl font-black text-blue-900 mt-0.5">93%</div>
                <span className="text-[10px] text-blue-600 font-bold">● Fast Turnaround</span>
              </div>
              <div className="p-4 bg-purple-50 border border-purple-100 rounded-xl">
                <span className="text-[11px] font-bold text-purple-800 uppercase block">Packaging</span>
                <div className="text-2xl font-black text-purple-900 mt-0.5">97%</div>
                <span className="text-[10px] text-purple-600 font-bold">● Eco-Friendly</span>
              </div>
            </div>
          </div>

          {/* Top VIP Guest Leaderboard Table */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-xs overflow-hidden">
            <div className="p-5 border-b border-gray-100 flex items-center justify-between">
              <div>
                <h3 className="text-sm font-bold text-gray-900">VIP Diners &amp; Frequent Patrons Leaderboard</h3>
                <p className="text-xs text-gray-500 mt-0.5">Top contributing dining guests</p>
              </div>
              <span className="text-xs font-bold text-purple-700 bg-purple-50 px-2.5 py-1 rounded-full border border-purple-100">
                Top 5 Regulars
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
                    <th className="py-3 px-4 text-right">Lifetime Spend</th>
                    <th className="py-3 px-4">Favorite Dish</th>
                    <th className="py-3 px-4 text-right">Reward Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 font-medium text-gray-700">
                  <tr className="hover:bg-gray-50/60 transition-colors">
                    <td className="py-3 px-4 font-bold text-gray-900">Michael Chang</td>
                    <td className="py-3 px-4 text-gray-500">michael.chang@tech.io</td>
                    <td className="py-3 px-4 text-center">
                      <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-purple-100 text-purple-800 border border-purple-200">
                        Platinum VIP
                      </span>
                    </td>
                    <td className="py-3 px-4 text-center font-bold text-gray-900">31</td>
                    <td className="py-3 px-4 text-right font-black text-gray-900">$890.00</td>
                    <td className="py-3 px-4 text-gray-800">Dry-Aged Ribeye Steak</td>
                    <td className="py-3 px-4 text-right">
                      <button
                        onClick={() => showToast("Gift voucher sent to Michael Chang!")}
                        className="px-2.5 py-1 bg-purple-50 hover:bg-purple-100 text-purple-700 border border-purple-200 rounded-lg text-[11px] font-bold cursor-pointer"
                      >
                        Gift $15 Off
                      </button>
                    </td>
                  </tr>

                  <tr className="hover:bg-gray-50/60 transition-colors">
                    <td className="py-3 px-4 font-bold text-gray-900">Sarah Connor</td>
                    <td className="py-3 px-4 text-gray-500">sarah.c@sky.net</td>
                    <td className="py-3 px-4 text-center">
                      <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-purple-100 text-purple-800 border border-purple-200">
                        Platinum VIP
                      </span>
                    </td>
                    <td className="py-3 px-4 text-center font-bold text-gray-900">24</td>
                    <td className="py-3 px-4 text-right font-black text-gray-900">$620.00</td>
                    <td className="py-3 px-4 text-gray-800">Neapolitan Margherita</td>
                    <td className="py-3 px-4 text-right">
                      <button
                        onClick={() => showToast("VIP Dining invitation sent to Sarah Connor!")}
                        className="px-2.5 py-1 bg-purple-50 hover:bg-purple-100 text-purple-700 border border-purple-200 rounded-lg text-[11px] font-bold cursor-pointer"
                      >
                        Gift $15 Off
                      </button>
                    </td>
                  </tr>

                  <tr className="hover:bg-gray-50/60 transition-colors">
                    <td className="py-3 px-4 font-bold text-gray-900">Alex Vance</td>
                    <td className="py-3 px-4 text-gray-500">alex.vance@example.com</td>
                    <td className="py-3 px-4 text-center">
                      <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-amber-100 text-amber-800 border border-amber-200">
                        Gold Member
                      </span>
                    </td>
                    <td className="py-3 px-4 text-center font-bold text-gray-900">18</td>
                    <td className="py-3 px-4 text-right font-black text-gray-900">$485.50</td>
                    <td className="py-3 px-4 text-gray-800">Truffle Wagyu Burger</td>
                    <td className="py-3 px-4 text-right">
                      <button
                        onClick={() => showToast("Free beverage coupon sent to Alex Vance!")}
                        className="px-2.5 py-1 bg-amber-50 hover:bg-amber-100 text-amber-700 border border-amber-200 rounded-lg text-[11px] font-bold cursor-pointer"
                      >
                        Gift Reward
                      </button>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* Reorder Modal */}
      {reorderItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 backdrop-blur-xs p-4 animate-in fade-in">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-gray-100">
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
