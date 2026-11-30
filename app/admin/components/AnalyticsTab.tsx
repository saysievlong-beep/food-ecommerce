"use client";

import React, { useState, useMemo } from "react";
import {
  TrendingUp,
  TrendingDown,
  BarChart3,
  Calendar,
  DollarSign,
  ShoppingBag,
  ArrowUp,
  ArrowDown,
  Sparkles,
  Download,
  Filter,
  CheckCircle2,
  Layers,
  Percent,
  Search,
  X,
  Flame,
  Award,
  ChevronDown,
  ChevronUp,
} from "lucide-react";
import { useOrders } from "../../context/OrderContext";

export type TimeRange = "today" | "week" | "month" | "quarter" | "year" | "custom";
type MetricFocus = "all" | "revenue" | "orders" | "aov" | "peak";
type TableTrendFilter = "all" | "up" | "down";

interface ChartBarData {
  label: string;
  sublabel?: string;
  sales: number;
  orders: number;
  height: string;
}

interface CategoryShare {
  name: string;
  share: number;
  sales: string;
  color: string;
}

export function getViewLabel(r: TimeRange): string {
  switch (r) {
    case "today":
      return "Today (Live)";
    case "week":
      return "Last 7 Days";
    case "month":
      return "This Month (Nov 2026)";
    case "quarter":
      return "This Quarter (Q4 2026)";
    case "year":
      return "Year to Date (2026)";
    case "custom":
      return "Custom Date Range";
  }
}

export default function AnalyticsTab() {
  const { orders } = useOrders();
  const [timeRange, setTimeRange] = useState<TimeRange>("month");
  const [customStartDate, setCustomStartDate] = useState("2026-11-01");
  const [customEndDate, setCustomEndDate] = useState("2026-11-12");
  const [hoveredBarIndex, setHoveredBarIndex] = useState<number | null>(null);
  const [isExporting, setIsExporting] = useState(false);
  const [selectedMetric, setSelectedMetric] = useState<MetricFocus>("all");
  const [trendFilter, setTrendFilter] = useState<TableTrendFilter>("all");
  const [searchTableQuery, setSearchTableQuery] = useState("");
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [sortField, setSortField] = useState<"period" | "sales" | "orders" | "growth">("period");
  const [sortDirection, setSortDirection] = useState<"asc" | "desc">("desc");

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3200);
  };

  // Catch dynamic data from live orders in OrderContext
  const liveOrdersStats = useMemo(() => {
    const totalLiveSales = orders.reduce(
      (sum, o) => sum + (typeof o.bill?.total === "number" ? o.bill.total : 0),
      0
    );
    const totalLiveOrdersCount = orders.length;

    // Tally live category breakdown
    const categoryCounts: Record<string, number> = {};
    orders.forEach((o) => {
      o.items?.forEach((item) => {
        const cat = item.category || "General";
        categoryCounts[cat] = (categoryCounts[cat] || 0) + item.price * item.quantity;
      });
    });

    return {
      totalLiveSales,
      totalLiveOrdersCount,
      categoryCounts,
    };
  }, [orders]);

  // Dynamic data sets synchronized with Report date options: today, week, month, quarter, year, custom
  const analyticsData = useMemo(() => {
    const liveRevenue = liveOrdersStats.totalLiveSales;
    const liveOrderCount = liveOrdersStats.totalLiveOrdersCount;

    // 1. Today (Live) - Hourly Breakdown
    if (timeRange === "today") {
      const baseBars = [
        { label: "08h", sublabel: "08:00 AM Breakfast Opening", sales: 420, orders: 28 },
        { label: "10h", sublabel: "10:00 AM Coffee & Pastries", sales: 860, orders: 52 },
        { label: "12h", sublabel: "12:00 PM Lunch Rush Peak", sales: 2480, orders: 134 },
        { label: "14h", sublabel: "02:00 PM Afternoon Window", sales: 920, orders: 48 },
        { label: "16h", sublabel: "04:00 PM High-Tea Shift", sales: 1180, orders: 64 },
        { label: "18h", sublabel: "06:00 PM Dinner Rush Kickoff", sales: 2840, orders: 148 },
        { label: "20h", sublabel: "08:00 PM Prime Dining Hour", sales: 3420, orders: 176 },
        { label: "22h", sublabel: "10:00 PM Late Night Delivery", sales: 1240, orders: 68 },
      ];

      baseBars[6].sales += Math.round(liveRevenue);
      baseBars[6].orders += liveOrderCount;

      const maxSales = Math.max(...baseBars.map((b) => b.sales), 1);
      const chartBars: ChartBarData[] = baseBars.map((b) => ({
        ...b,
        height: `${Math.round((b.sales / maxSales) * 100)}%`,
      }));

      const totalRevenue = baseBars.reduce((sum, b) => sum + b.sales, 0);
      const totalOrders = baseBars.reduce((sum, b) => sum + b.orders, 0);

      const categories: CategoryShare[] = [
        { name: "Artisan Pizzas", share: 36, sales: `$${(totalRevenue * 0.36).toLocaleString("en-US", { maximumFractionDigits: 0 })}`, color: "bg-emerald-500" },
        { name: "Gourmet Burgers", share: 29, sales: `$${(totalRevenue * 0.29).toLocaleString("en-US", { maximumFractionDigits: 0 })}`, color: "bg-teal-500" },
        { name: "Asian Specialties", share: 20, sales: `$${(totalRevenue * 0.20).toLocaleString("en-US", { maximumFractionDigits: 0 })}`, color: "bg-amber-500" },
        { name: "Beverages & Boba", share: 10, sales: `$${(totalRevenue * 0.10).toLocaleString("en-US", { maximumFractionDigits: 0 })}`, color: "bg-blue-500" },
        { name: "Desserts & Sweets", share: 5, sales: `$${(totalRevenue * 0.05).toLocaleString("en-US", { maximumFractionDigits: 0 })}`, color: "bg-purple-500" },
      ];

      return {
        title: "Today (Live) Operational Breakdown & Hourly Curve",
        subtitle: "Real-time kitchen line throughput and hourly diner traffic for today",
        totalRevenue,
        totalOrders,
        growth: "+11.8%",
        growthPositive: true,
        comparisonPeriod: "vs yesterday",
        peakMetric: "08:00 PM Prime ($3,420.00)",
        aov: (totalRevenue / (totalOrders || 1)).toFixed(2),
        chartBars,
        categories,
        insight: "Peak volume concentrated in Lunch (12:00–13:30) and Dinner (19:30–21:00). Pre-prep helped maintain sub-12m ticket times.",
      };
    }

    // 2. Last 7 Days
    if (timeRange === "week") {
      const baseBars = [
        { label: "Mon", sublabel: "Monday", sales: 2450, orders: 110 },
        { label: "Tue", sublabel: "Tuesday", sales: 3120, orders: 142 },
        { label: "Wed", sublabel: "Wednesday", sales: 2890, orders: 125 },
        { label: "Thu", sublabel: "Thursday", sales: 3780, orders: 168 },
        { label: "Fri", sublabel: "Friday", sales: 5420, orders: 245 },
        { label: "Sat", sublabel: "Saturday", sales: 6150, orders: 280 },
        { label: "Sun", sublabel: "Sunday", sales: 4630, orders: 205 },
      ];

      const currentDayIdx = new Date().getDay() === 0 ? 6 : new Date().getDay() - 1;
      baseBars[currentDayIdx].sales += Math.round(liveRevenue);
      baseBars[currentDayIdx].orders += liveOrderCount;

      const maxSales = Math.max(...baseBars.map((b) => b.sales), 1);
      const chartBars: ChartBarData[] = baseBars.map((b) => ({
        ...b,
        height: `${Math.round((b.sales / maxSales) * 100)}%`,
      }));

      const totalRevenue = baseBars.reduce((sum, b) => sum + b.sales, 0);
      const totalOrders = baseBars.reduce((sum, b) => sum + b.orders, 0);

      const categories: CategoryShare[] = [
        { name: "Artisan Pizzas", share: 38, sales: `$${(totalRevenue * 0.38).toLocaleString("en-US", { maximumFractionDigits: 0 })}`, color: "bg-emerald-500" },
        { name: "Gourmet Burgers", share: 27, sales: `$${(totalRevenue * 0.27).toLocaleString("en-US", { maximumFractionDigits: 0 })}`, color: "bg-teal-500" },
        { name: "Asian Specialties", share: 21, sales: `$${(totalRevenue * 0.21).toLocaleString("en-US", { maximumFractionDigits: 0 })}`, color: "bg-amber-500" },
        { name: "Beverages & Boba", share: 9, sales: `$${(totalRevenue * 0.09).toLocaleString("en-US", { maximumFractionDigits: 0 })}`, color: "bg-blue-500" },
        { name: "Desserts & Sweets", share: 5, sales: `$${(totalRevenue * 0.05).toLocaleString("en-US", { maximumFractionDigits: 0 })}`, color: "bg-purple-500" },
      ];

      return {
        title: "Last 7 Days Revenue Performance",
        subtitle: "Mon - Sun order activity and peak rush breakdown",
        totalRevenue,
        totalOrders,
        growth: "+18.4%",
        growthPositive: true,
        comparisonPeriod: "vs previous 7 days",
        peakMetric: "Saturday ($6,150.00)",
        aov: (totalRevenue / (totalOrders || 1)).toFixed(2),
        chartBars,
        categories,
        insight: "Weekend dinner surges (Fri–Sun) drive 57% of weekly sales. Artisan Pizzas lead order frequency.",
      };
    }

    // 3. This Month (Nov 2026)
    if (timeRange === "month") {
      const baseBars = [
        { label: "Wk 1", sublabel: "Nov 1 - 7", sales: 26800, orders: 1040 },
        { label: "Wk 2", sublabel: "Nov 8 - 14", sales: 29400, orders: 1180 },
        { label: "Wk 3", sublabel: "Nov 15 - 21", sales: 35600, orders: 1420 },
        { label: "Wk 4", sublabel: "Nov 22 - 28", sales: 32900, orders: 1310 },
        { label: "End", sublabel: "Nov 29 - 30", sales: 12450, orders: 490 },
      ];

      baseBars[1].sales += Math.round(liveRevenue);
      baseBars[1].orders += liveOrderCount;

      const maxSales = Math.max(...baseBars.map((b) => b.sales), 1);
      const chartBars: ChartBarData[] = baseBars.map((b) => ({
        ...b,
        height: `${Math.round((b.sales / maxSales) * 100)}%`,
      }));

      const totalRevenue = baseBars.reduce((sum, b) => sum + b.sales, 0);
      const totalOrders = baseBars.reduce((sum, b) => sum + b.orders, 0);

      const categories: CategoryShare[] = [
        { name: "Artisan Pizzas", share: 37, sales: `$${(totalRevenue * 0.37).toLocaleString("en-US", { maximumFractionDigits: 0 })}`, color: "bg-emerald-500" },
        { name: "Gourmet Burgers", share: 28, sales: `$${(totalRevenue * 0.28).toLocaleString("en-US", { maximumFractionDigits: 0 })}`, color: "bg-teal-500" },
        { name: "Asian Specialties", share: 20, sales: `$${(totalRevenue * 0.20).toLocaleString("en-US", { maximumFractionDigits: 0 })}`, color: "bg-amber-500" },
        { name: "Beverages & Boba", share: 10, sales: `$${(totalRevenue * 0.10).toLocaleString("en-US", { maximumFractionDigits: 0 })}`, color: "bg-blue-500" },
        { name: "Desserts & Sweets", share: 5, sales: `$${(totalRevenue * 0.05).toLocaleString("en-US", { maximumFractionDigits: 0 })}`, color: "bg-purple-500" },
      ];

      return {
        title: "This Month (Nov 2026) Revenue & Category Aggregation",
        subtitle: "30-day cumulative dining transactions and growth trajectory",
        totalRevenue,
        totalOrders,
        growth: "+14.6%",
        growthPositive: true,
        comparisonPeriod: "vs previous month",
        peakMetric: "Week 3 ($35,600.00)",
        aov: (totalRevenue / (totalOrders || 1)).toFixed(2),
        chartBars,
        categories,
        insight: "Mid-month payday surge delivered peak volume in Week 3. Family bundles and combo orders up +22%.",
      };
    }

    // 4. This Quarter (Q4 2026)
    if (timeRange === "quarter") {
      const baseBars = [
        { label: "Oct", sublabel: "October 2026", sales: 141800, orders: 5620 },
        { label: "Nov", sublabel: "November 2026", sales: 158200, orders: 6280 },
        { label: "Dec", sublabel: "December 2026 (Proj.)", sales: 148900, orders: 5910 },
      ];

      baseBars[1].sales += Math.round(liveRevenue);
      baseBars[1].orders += liveOrderCount;

      const maxSales = Math.max(...baseBars.map((b) => b.sales), 1);
      const chartBars: ChartBarData[] = baseBars.map((b) => ({
        ...b,
        height: `${Math.round((b.sales / maxSales) * 100)}%`,
      }));

      const totalRevenue = baseBars.reduce((sum, b) => sum + b.sales, 0);
      const totalOrders = baseBars.reduce((sum, b) => sum + b.orders, 0);

      const categories: CategoryShare[] = [
        { name: "Artisan Pizzas", share: 38, sales: `$${(totalRevenue * 0.38).toLocaleString("en-US", { maximumFractionDigits: 0 })}`, color: "bg-emerald-500" },
        { name: "Gourmet Burgers", share: 27, sales: `$${(totalRevenue * 0.27).toLocaleString("en-US", { maximumFractionDigits: 0 })}`, color: "bg-teal-500" },
        { name: "Asian Specialties", share: 20, sales: `$${(totalRevenue * 0.20).toLocaleString("en-US", { maximumFractionDigits: 0 })}`, color: "bg-amber-500" },
        { name: "Beverages & Boba", share: 10, sales: `$${(totalRevenue * 0.10).toLocaleString("en-US", { maximumFractionDigits: 0 })}`, color: "bg-blue-500" },
        { name: "Desserts & Sweets", share: 5, sales: `$${(totalRevenue * 0.05).toLocaleString("en-US", { maximumFractionDigits: 0 })}`, color: "bg-purple-500" },
      ];

      return {
        title: "This Quarter (Q4 2026) Culinary Revenue",
        subtitle: "Quarterly breakdown across October, November & December 2026",
        totalRevenue,
        totalOrders,
        growth: "+16.5%",
        growthPositive: true,
        comparisonPeriod: "vs Q3 2026",
        peakMetric: "November ($158,200.00)",
        aov: (totalRevenue / (totalOrders || 1)).toFixed(2),
        chartBars,
        categories,
        insight: "Q4 holiday dining and corporate year-end catering lifted November revenue +11.6% over October.",
      };
    }

    // 5. Year to Date (2026) - 12 Monthly data points
    if (timeRange === "year") {
      const baseBars = [
        { label: "Ja", sublabel: "January", sales: 94200, orders: 3820 },
        { label: "Fb", sublabel: "February", sales: 112400, orders: 4450 },
        { label: "Mr", sublabel: "March", sales: 105800, orders: 4190 },
        { label: "Ap", sublabel: "April", sales: 128500, orders: 5120 },
        { label: "My", sublabel: "May", sales: 118200, orders: 4680 },
        { label: "Jn", sublabel: "June", sales: 139400, orders: 5540 },
        { label: "Jl", sublabel: "July", sales: 114600, orders: 4560 },
        { label: "Au", sublabel: "August", sales: 126900, orders: 5040 },
        { label: "Sp", sublabel: "September", sales: 122400, orders: 4890 },
        { label: "Oc", sublabel: "October", sales: 141800, orders: 5620 },
        { label: "Nv", sublabel: "November", sales: 158200, orders: 6280 },
        { label: "Dc", sublabel: "December", sales: 148900, orders: 5910 },
      ];

      baseBars[10].sales += Math.round(liveRevenue);
      baseBars[10].orders += liveOrderCount;

      const maxSales = Math.max(...baseBars.map((b) => b.sales), 1);
      const chartBars: ChartBarData[] = baseBars.map((b) => ({
        ...b,
        height: `${Math.round((b.sales / maxSales) * 100)}%`,
      }));

      const totalRevenue = baseBars.reduce((sum, b) => sum + b.sales, 0);
      const totalOrders = baseBars.reduce((sum, b) => sum + b.orders, 0);

      const categories: CategoryShare[] = [
        { name: "Artisan Pizzas", share: 38, sales: `$${(totalRevenue * 0.38).toLocaleString("en-US", { maximumFractionDigits: 0 })}`, color: "bg-emerald-500" },
        { name: "Gourmet Burgers", share: 26, sales: `$${(totalRevenue * 0.26).toLocaleString("en-US", { maximumFractionDigits: 0 })}`, color: "bg-teal-500" },
        { name: "Asian Specialties", share: 21, sales: `$${(totalRevenue * 0.21).toLocaleString("en-US", { maximumFractionDigits: 0 })}`, color: "bg-amber-500" },
        { name: "Beverages & Boba", share: 10, sales: `$${(totalRevenue * 0.10).toLocaleString("en-US", { maximumFractionDigits: 0 })}`, color: "bg-blue-500" },
        { name: "Desserts & Sweets", share: 5, sales: `$${(totalRevenue * 0.05).toLocaleString("en-US", { maximumFractionDigits: 0 })}`, color: "bg-purple-500" },
      ];

      return {
        title: "Year to Date (2026) Financial Review & Sales Trajectory",
        subtitle: "12-month historical revenue aggregation and forecasting",
        totalRevenue,
        totalOrders,
        growth: "+29.7%",
        growthPositive: true,
        comparisonPeriod: "vs previous year",
        peakMetric: "November ($158,200.00)",
        aov: (totalRevenue / (totalOrders || 1)).toFixed(2),
        chartBars,
        categories,
        insight: "Q4 holiday sales generated record volume ($448.9k). Customer retention grew by +18% year-over-year.",
      };
    }

    // 6. Custom Date Range
    const start = new Date(customStartDate);
    const end = new Date(customEndDate);
    const diffDays = Math.max(
      1,
      Math.min(14, Math.ceil(Math.abs(end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24)) + 1)
    );
    const validDays = Number.isFinite(diffDays) ? diffDays : 7;
    const baseDaily = [3240, 3890, 4120, 3560, 4980, 5640, 4420, 3680, 4150, 4720, 5210, 4890, 3940, 4380];
    const baseBars = Array.from({ length: validDays }, (_, i) => {
      const d = new Date(start.getTime() + i * 86400000);
      const validDate = !isNaN(d.getTime());
      const label = validDate
        ? `${d.getMonth() + 1}/${d.getDate()}`
        : `D${i + 1}`;
      const sublabel = validDate
        ? d.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })
        : `Day ${i + 1}`;
      const sales = baseDaily[i % baseDaily.length];
      const ordersCnt = Math.round(sales / 33.5);
      return { label, sublabel, sales, orders: ordersCnt };
    });

    if (baseBars.length > 0) {
      baseBars[baseBars.length - 1].sales += Math.round(liveRevenue);
      baseBars[baseBars.length - 1].orders += liveOrderCount;
    }

    const maxSales = Math.max(...baseBars.map((b) => b.sales), 1);
    const chartBars: ChartBarData[] = baseBars.map((b) => ({
      ...b,
      height: `${Math.round((b.sales / maxSales) * 100)}%`,
    }));

    const totalRevenue = baseBars.reduce((sum, b) => sum + b.sales, 0);
    const totalOrders = baseBars.reduce((sum, b) => sum + b.orders, 0);
    const topBar = baseBars.reduce((best, b) => (b.sales > best.sales ? b : best), baseBars[0]);

    const categories: CategoryShare[] = [
      { name: "Artisan Pizzas", share: 37, sales: `$${(totalRevenue * 0.37).toLocaleString("en-US", { maximumFractionDigits: 0 })}`, color: "bg-emerald-500" },
      { name: "Gourmet Burgers", share: 28, sales: `$${(totalRevenue * 0.28).toLocaleString("en-US", { maximumFractionDigits: 0 })}`, color: "bg-teal-500" },
      { name: "Asian Specialties", share: 20, sales: `$${(totalRevenue * 0.20).toLocaleString("en-US", { maximumFractionDigits: 0 })}`, color: "bg-amber-500" },
      { name: "Beverages & Boba", share: 10, sales: `$${(totalRevenue * 0.10).toLocaleString("en-US", { maximumFractionDigits: 0 })}`, color: "bg-blue-500" },
      { name: "Desserts & Sweets", share: 5, sales: `$${(totalRevenue * 0.05).toLocaleString("en-US", { maximumFractionDigits: 0 })}`, color: "bg-purple-500" },
    ];

    return {
      title: `Custom Range Analytics (${customStartDate} to ${customEndDate})`,
      subtitle: `${validDays}-day selected window across all dining & delivery channels`,
      totalRevenue,
      totalOrders,
      growth: "+12.4%",
      growthPositive: true,
      comparisonPeriod: "vs prior window",
      peakMetric: `${topBar.sublabel} ($${topBar.sales.toLocaleString("en-US")})`,
      aov: (totalRevenue / (totalOrders || 1)).toFixed(2),
      chartBars,
      categories,
      insight: `Custom window spans ${validDays} day(s) with peak sales on ${topBar.sublabel}.`,
    };
  }, [timeRange, customStartDate, customEndDate, liveOrdersStats]);

  // ── GENERATE UP / DOWN BREAKDOWN ROWS FOR THE TABLE ──
  const breakdownRows = useMemo(() => {
    const bars = analyticsData.chartBars;
    const maxSales = Math.max(...bars.map((b) => b.sales), 1);

    return bars.map((b, index) => {
      const prev = index > 0 ? bars[index - 1] : null;
      const salesDiff = prev ? b.sales - prev.sales : 0;
      const salesPct = prev && prev.sales > 0 ? ((b.sales - prev.sales) / prev.sales) * 100 : 0;
      const ordersDiff = prev ? b.orders - prev.orders : 0;
      const aov = b.sales / (b.orders || 1);
      const isUp = salesDiff >= 0;
      const isPeak = b.sales === maxSales;

      let badgeTag = "Steady";
      if (isPeak) {
        badgeTag = "Peak Record";
      } else if (salesPct >= 15) {
        badgeTag = "Strong Surge";
      } else if (salesPct > 0) {
        badgeTag = "Positive";
      } else if (salesPct < 0) {
        badgeTag = "Volume Dip";
      }

      return {
        id: `${b.label}-${index}`,
        index,
        label: b.label,
        periodName: b.sublabel || b.label,
        sales: b.sales,
        orders: b.orders,
        aov,
        salesDiff,
        salesPct,
        ordersDiff,
        isUp,
        isBaseline: index === 0,
        isPeak,
        badgeTag,
        heightPct: Math.round((b.sales / maxSales) * 100),
      };
    });
  }, [analyticsData]);

  // Filter & sort table rows
  const filteredAndSortedRows = useMemo(() => {
    const result = breakdownRows.filter((r) => {
      if (trendFilter === "up" && (!r.isUp || r.isBaseline)) return false;
      if (trendFilter === "down" && (r.isUp || r.isBaseline)) return false;
      if (searchTableQuery.trim()) {
        const q = searchTableQuery.toLowerCase().trim();
        return (
          r.periodName.toLowerCase().includes(q) ||
          r.label.toLowerCase().includes(q) ||
          r.badgeTag.toLowerCase().includes(q)
        );
      }
      return true;
    });

    result.sort((a, b) => {
      let comp = 0;
      if (sortField === "period") comp = a.index - b.index;
      if (sortField === "sales") comp = a.sales - b.sales;
      if (sortField === "orders") comp = a.orders - b.orders;
      if (sortField === "growth") comp = a.salesPct - b.salesPct;
      return sortDirection === "desc" ? -comp : comp;
    });

    return result;
  }, [breakdownRows, trendFilter, searchTableQuery, sortField, sortDirection]);

  const upPeriodsCount = breakdownRows.filter((r) => r.isUp && !r.isBaseline).length;
  const downPeriodsCount = breakdownRows.filter((r) => !r.isUp && !r.isBaseline).length;

  // CSV Export feature
  const handleExportData = () => {
    setIsExporting(true);
    try {
      const headers = "Period,Sales ($),Orders,AOV ($),Trend,Change (%)\n";
      const rows = breakdownRows
        .map(
          (r) =>
            `"${r.periodName}",${r.sales},${r.orders},${r.aov.toFixed(2)},"${
              r.isBaseline ? "Baseline" : r.isUp ? "UP" : "DOWN"
            }",${r.salesPct.toFixed(1)}%`
        )
        .join("\n");
      const blob = new Blob([headers + rows], { type: "text/csv;charset=utf-8;" });
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.setAttribute("download", `TastyByte_Analytics_${timeRange.toUpperCase()}.csv`);
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      showToast("Downloaded detailed UP/DOWN analytics CSV.");
    } catch {
      // ignore
    } finally {
      setTimeout(() => setIsExporting(false), 600);
    }
  };

  const handleCardClick = (metric: MetricFocus, label: string) => {
    const nextMetric = selectedMetric === metric ? "all" : metric;
    setSelectedMetric(nextMetric);
    if (nextMetric === "all") {
      setSortField("period");
      showToast("Showing all performance indicators");
    } else if (nextMetric === "revenue") {
      setSortField("sales");
      setSortDirection("desc");
      showToast("Focused on Revenue: Table sorted by highest sales with UP/DOWN deltas");
    } else if (nextMetric === "orders") {
      setSortField("orders");
      setSortDirection("desc");
      showToast("Focused on Total Orders: Table sorted by highest order volume");
    } else if (nextMetric === "aov") {
      setSortField("growth");
      setSortDirection("desc");
      showToast("Focused on Basket Value (AOV): Table highlights growth spikes");
    } else if (nextMetric === "peak") {
      setTrendFilter("all");
      setSortField("sales");
      setSortDirection("desc");
      showToast("Focused on Peak Volume: Showing peak surge vs off-peak periods");
    }
  };

  return (
    <div className="space-y-5 animate-fadeIn">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-slate-900 text-white px-4 py-3 rounded-2xl shadow-2xl text-xs font-bold flex items-center gap-2.5 border border-slate-700 animate-in fade-in slide-in-from-bottom-3 duration-200">
          <Sparkles className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>{toastMessage}</span>
          <button
            onClick={() => setToastMessage(null)}
            className="ml-2 text-slate-400 hover:text-white cursor-pointer"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* Top Header Card & Time Range Switcher */}
      <div className="bg-white rounded-2xl p-4 sm:p-5 border border-slate-200/90 shadow-2xs flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-base font-extrabold text-slate-900 tracking-tight">
              {analyticsData.title}
            </h2>
            {orders.length > 0 && (
              <span className="text-[10px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200/80 px-2 py-0.5 rounded-full flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                Live: {orders.length} orders caught
              </span>
            )}
          </div>
          <p className="text-xs text-slate-500 mt-0.5">
            {analyticsData.subtitle}
          </p>
        </div>

        {/* Dynamic Controls: Export + Time Range Toggle */}
        <div className="flex flex-wrap items-center gap-2 self-start sm:self-center">
          <button
            onClick={handleExportData}
            disabled={isExporting}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold text-slate-600 hover:text-slate-900 bg-slate-50 hover:bg-slate-100 border border-slate-200 transition-colors cursor-pointer disabled:opacity-50"
            title="Download CSV report for this period"
          >
            <Download className="w-3.5 h-3.5 text-slate-500" />
            <span>{isExporting ? "Exporting..." : "Export CSV"}</span>
          </button>

          {/* Timeframe Dropdown (Matches Reports Tab) */}
          <div className="flex items-center bg-gray-50 border border-gray-200 rounded-xl p-1 text-xs font-semibold text-gray-600">
            <Calendar className="w-3.5 h-3.5 text-gray-400 ml-2 mr-1.5" />
            <select
              id="analytics-granularity-select"
              value={timeRange}
              onChange={(e) => {
                const r = e.target.value as TimeRange;
                setTimeRange(r);
                setSelectedMetric("all");
                showToast(`Switched view to: ${getViewLabel(r)}`);
              }}
              className="bg-transparent pr-2 py-1 outline-none text-xs font-semibold text-gray-700 cursor-pointer"
            >
              <option value="today">Today (Live)</option>
              <option value="week">Last 7 Days</option>
              <option value="month">This Month (Nov 2026)</option>
              <option value="quarter">This Quarter (Q4 2026)</option>
              <option value="year">Year to Date (2026)</option>
              <option value="custom">Custom Date Range...</option>
            </select>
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
        </div>
      </div>

      {/* ── 4 SUMMARY KPI INDICATOR CARDS (RESPONSIVE TOUCH & INTERACTIVE) ── */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        {/* Card 1: Total Revenue */}
        <div
          role="button"
          tabIndex={0}
          aria-pressed={selectedMetric === "revenue"}
          onClick={() => handleCardClick("revenue", "Period Revenue")}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              handleCardClick("revenue", "Period Revenue");
            }
          }}
          className={`p-4 sm:p-5 rounded-2xl border transition-all duration-200 relative overflow-hidden group cursor-pointer select-none touch-manipulation hover:-translate-y-1 hover:shadow-md active:scale-[0.97] active:brightness-95 ${
            selectedMetric === "revenue"
              ? "border-emerald-500 ring-2 ring-emerald-400/30 bg-emerald-50/40 shadow-md"
              : "bg-white border-slate-100 hover:border-emerald-200"
          }`}
        >
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
              Period Revenue
            </span>
            <div className="flex items-center gap-1.5">
              {selectedMetric === "revenue" && (
                <span className="text-[9px] font-black uppercase px-2 py-0.5 rounded-full bg-emerald-600 text-white shadow-xs">
                  Active
                </span>
              )}
              <div className="w-8 h-8 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center group-hover:scale-110 transition-transform">
                <DollarSign className="w-4 h-4" />
              </div>
            </div>
          </div>
          <div className="text-xl sm:text-2xl font-black text-slate-900 mt-2">
            ${analyticsData.totalRevenue.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </div>
          <div className="flex items-center gap-1 text-[11px] text-emerald-600 font-bold mt-1">
            <ArrowUp className="w-3 h-3" />
            <span>{analyticsData.growth} {analyticsData.comparisonPeriod}</span>
          </div>
          <div
            className={`absolute bottom-0 left-0 right-0 h-1 bg-emerald-500 transition-transform origin-left ${
              selectedMetric === "revenue" ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
            }`}
          />
        </div>

        {/* Card 2: Total Orders */}
        <div
          role="button"
          tabIndex={0}
          aria-pressed={selectedMetric === "orders"}
          onClick={() => handleCardClick("orders", "Total Orders")}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              handleCardClick("orders", "Total Orders");
            }
          }}
          className={`p-4 sm:p-5 rounded-2xl border transition-all duration-200 relative overflow-hidden group cursor-pointer select-none touch-manipulation hover:-translate-y-1 hover:shadow-md active:scale-[0.97] active:brightness-95 ${
            selectedMetric === "orders"
              ? "border-blue-500 ring-2 ring-blue-400/30 bg-blue-50/40 shadow-md"
              : "bg-white border-slate-100 hover:border-blue-200"
          }`}
        >
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
              Total Orders
            </span>
            <div className="flex items-center gap-1.5">
              {selectedMetric === "orders" && (
                <span className="text-[9px] font-black uppercase px-2 py-0.5 rounded-full bg-blue-600 text-white shadow-xs">
                  Active
                </span>
              )}
              <div className="w-8 h-8 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center group-hover:scale-110 transition-transform">
                <ShoppingBag className="w-4 h-4" />
              </div>
            </div>
          </div>
          <div className="text-xl sm:text-2xl font-black text-slate-900 mt-2">
            {analyticsData.totalOrders.toLocaleString("en-US")}
          </div>
          <div className="text-[11px] text-blue-600 font-semibold mt-1 flex items-center gap-1">
            <CheckCircle2 className="w-3 h-3 text-blue-500" />
            <span>Fulfilled &amp; delivered</span>
          </div>
          <div
            className={`absolute bottom-0 left-0 right-0 h-1 bg-blue-500 transition-transform origin-left ${
              selectedMetric === "orders" ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
            }`}
          />
        </div>

        {/* Card 3: Average Order Value */}
        <div
          role="button"
          tabIndex={0}
          aria-pressed={selectedMetric === "aov"}
          onClick={() => handleCardClick("aov", "Average Order Value")}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              handleCardClick("aov", "Average Order Value");
            }
          }}
          className={`p-4 sm:p-5 rounded-2xl border transition-all duration-200 relative overflow-hidden group cursor-pointer select-none touch-manipulation hover:-translate-y-1 hover:shadow-md active:scale-[0.97] active:brightness-95 ${
            selectedMetric === "aov"
              ? "border-amber-500 ring-2 ring-amber-400/30 bg-amber-50/40 shadow-md"
              : "bg-white border-slate-100 hover:border-amber-200"
          }`}
        >
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
              Average Order Value
            </span>
            <div className="flex items-center gap-1.5">
              {selectedMetric === "aov" && (
                <span className="text-[9px] font-black uppercase px-2 py-0.5 rounded-full bg-amber-600 text-white shadow-xs">
                  Active
                </span>
              )}
              <div className="w-8 h-8 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center group-hover:scale-110 transition-transform">
                <TrendingUp className="w-4 h-4" />
              </div>
            </div>
          </div>
          <div className="text-xl sm:text-2xl font-black text-slate-900 mt-2">
            ${analyticsData.aov}
          </div>
          <div className="text-[11px] text-amber-700 font-semibold mt-1">
            Per transaction basket
          </div>
          <div
            className={`absolute bottom-0 left-0 right-0 h-1 bg-amber-500 transition-transform origin-left ${
              selectedMetric === "aov" ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
            }`}
          />
        </div>

        {/* Card 4: Peak Performance Period */}
        <div
          role="button"
          tabIndex={0}
          aria-pressed={selectedMetric === "peak"}
          onClick={() => handleCardClick("peak", "Peak Volume")}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              handleCardClick("peak", "Peak Volume");
            }
          }}
          className={`p-4 sm:p-5 rounded-2xl border transition-all duration-200 relative overflow-hidden group cursor-pointer select-none touch-manipulation hover:-translate-y-1 hover:shadow-md active:scale-[0.97] active:brightness-95 ${
            selectedMetric === "peak"
              ? "border-purple-500 ring-2 ring-purple-400/30 bg-purple-50/40 shadow-md"
              : "bg-white border-slate-100 hover:border-purple-200"
          }`}
        >
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
              Peak Volume
            </span>
            <div className="flex items-center gap-1.5">
              {selectedMetric === "peak" && (
                <span className="text-[9px] font-black uppercase px-2 py-0.5 rounded-full bg-purple-600 text-white shadow-xs">
                  Active
                </span>
              )}
              <div className="w-8 h-8 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center group-hover:scale-110 transition-transform">
                <Calendar className="w-4 h-4" />
              </div>
            </div>
          </div>
          <div className="text-sm sm:text-base font-black text-purple-900 mt-2 truncate">
            {analyticsData.peakMetric}
          </div>
          <div className="text-[11px] text-purple-600 font-bold mt-1 flex items-center gap-1">
            <Flame className="w-3 h-3 text-purple-500" />
            <span>Highest ticket period</span>
          </div>
          <div
            className={`absolute bottom-0 left-0 right-0 h-1 bg-purple-500 transition-transform origin-left ${
              selectedMetric === "peak" ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
            }`}
          />
        </div>
      </div>

      {/* ── NEW SECTION: THE "UP OR DOWN" PERFORMANCE BREAKDOWN TABLE ── */}
      <div className="bg-white rounded-2xl p-5 sm:p-6 border border-slate-200/90 shadow-2xs space-y-4">
        {/* Table Header Bar */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 pb-3 border-b border-slate-100">
          <div>
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center">
                <TrendingUp className="w-4 h-4" />
              </div>
              <h3 className="text-sm font-black text-slate-900">
                Period Trend Ledger: What is UP or DOWN?
              </h3>
              <span className="px-2 py-0.5 rounded-full text-[10px] font-black bg-emerald-100 text-emerald-800">
                {timeRange.toUpperCase()} Breakdown
              </span>
            </div>
            <p className="text-xs text-slate-500 mt-1">
              Detailed breakdown of revenue, order volume, and ticket changes showing exactly which periods surged (UP) or dipped (DOWN).
            </p>
          </div>

          {/* Quick Filter Buttons & Search */}
          <div className="flex items-center gap-2 flex-wrap">
            {/* UP / DOWN filter pills */}
            <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl">
              <button
                onClick={() => setTrendFilter("all")}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                  trendFilter === "all"
                    ? "bg-white text-slate-900 shadow-2xs"
                    : "text-slate-500 hover:text-slate-900"
                }`}
              >
                All ({breakdownRows.length})
              </button>
              <button
                onClick={() => setTrendFilter("up")}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1 cursor-pointer ${
                  trendFilter === "up"
                    ? "bg-emerald-600 text-white shadow-2xs"
                    : "text-emerald-700 hover:bg-emerald-50"
                }`}
              >
                <ArrowUp className="w-3 h-3" />
                <span>UP ({upPeriodsCount})</span>
              </button>
              <button
                onClick={() => setTrendFilter("down")}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1 cursor-pointer ${
                  trendFilter === "down"
                    ? "bg-rose-600 text-white shadow-2xs"
                    : "text-rose-700 hover:bg-rose-50"
                }`}
              >
                <ArrowDown className="w-3 h-3" />
                <span>DOWN ({downPeriodsCount})</span>
              </button>
            </div>

            {/* Search Input */}
            <div className="relative min-w-[150px]">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchTableQuery}
                onChange={(e) => setSearchTableQuery(e.target.value)}
                placeholder="Search period..."
                className="w-full pl-8 pr-3 py-1.5 text-xs rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:border-emerald-500 transition-all"
              />
            </div>
          </div>
        </div>

        {/* Highlight Summary Pills */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
          <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-100 flex items-center justify-between">
            <div>
              <span className="text-[10px] font-bold text-emerald-800 uppercase tracking-wider block">
                Trending UP
              </span>
              <span className="text-lg font-black text-emerald-900">
                {upPeriodsCount} periods
              </span>
            </div>
            <div className="w-7 h-7 rounded-lg bg-emerald-200/60 text-emerald-800 flex items-center justify-center">
              <ArrowUp className="w-4 h-4" />
            </div>
          </div>

          <div className="p-3 rounded-xl bg-rose-50 border border-rose-100 flex items-center justify-between">
            <div>
              <span className="text-[10px] font-bold text-rose-800 uppercase tracking-wider block">
                Trending DOWN
              </span>
              <span className="text-lg font-black text-rose-900">
                {downPeriodsCount} periods
              </span>
            </div>
            <div className="w-7 h-7 rounded-lg bg-rose-200/60 text-rose-800 flex items-center justify-center">
              <ArrowDown className="w-4 h-4" />
            </div>
          </div>

          <div className="p-3 rounded-xl bg-blue-50 border border-blue-100 flex items-center justify-between">
            <div>
              <span className="text-[10px] font-bold text-blue-800 uppercase tracking-wider block">
                Net Cumulative Growth
              </span>
              <span className="text-lg font-black text-blue-900">
                {analyticsData.growth}
              </span>
            </div>
            <div className="w-7 h-7 rounded-lg bg-blue-200/60 text-blue-800 flex items-center justify-center">
              <Percent className="w-4 h-4" />
            </div>
          </div>

          <div className="p-3 rounded-xl bg-purple-50 border border-purple-100 flex items-center justify-between">
            <div>
              <span className="text-[10px] font-bold text-purple-800 uppercase tracking-wider block">
                All-Time Peak
              </span>
              <span className="text-xs font-black text-purple-900 truncate block">
                {analyticsData.peakMetric}
              </span>
            </div>
            <div className="w-7 h-7 rounded-lg bg-purple-200/60 text-purple-800 flex items-center justify-center">
              <Flame className="w-4 h-4" />
            </div>
          </div>
        </div>

        {/* The Actual Table */}
        <div className="overflow-x-auto rounded-xl border border-slate-100">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-100 text-slate-500 font-bold uppercase tracking-wider text-[10px]">
                <th
                  onClick={() => {
                    setSortField("period");
                    setSortDirection(sortField === "period" && sortDirection === "asc" ? "desc" : "asc");
                  }}
                  className="py-3 px-4 cursor-pointer hover:text-slate-900 select-none"
                >
                  <div className="flex items-center gap-1">
                    <span>Period / Timeline</span>
                    {sortField === "period" && (sortDirection === "asc" ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />)}
                  </div>
                </th>
                <th
                  onClick={() => {
                    setSortField("sales");
                    setSortDirection(sortField === "sales" && sortDirection === "desc" ? "asc" : "desc");
                  }}
                  className="py-3 px-4 cursor-pointer hover:text-slate-900 select-none"
                >
                  <div className="flex items-center gap-1">
                    <span>Gross Revenue ($)</span>
                    {sortField === "sales" && (sortDirection === "asc" ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />)}
                  </div>
                </th>
                <th
                  onClick={() => {
                    setSortField("orders");
                    setSortDirection(sortField === "orders" && sortDirection === "desc" ? "asc" : "desc");
                  }}
                  className="py-3 px-4 cursor-pointer hover:text-slate-900 select-none"
                >
                  <div className="flex items-center gap-1">
                    <span>Orders</span>
                    {sortField === "orders" && (sortDirection === "asc" ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />)}
                  </div>
                </th>
                <th className="py-3 px-4">Avg Basket (AOV)</th>
                <th
                  onClick={() => {
                    setSortField("growth");
                    setSortDirection(sortField === "growth" && sortDirection === "desc" ? "asc" : "desc");
                  }}
                  className="py-3 px-4 cursor-pointer hover:text-slate-900 select-none"
                >
                  <div className="flex items-center gap-1">
                    <span>Status: UP or DOWN?</span>
                    {sortField === "growth" && (sortDirection === "asc" ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />)}
                  </div>
                </th>
                <th className="py-3 px-4 text-right">Performance Tag</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredAndSortedRows.length === 0 ? (
                <tr>
                  <td colSpan={6} className="py-8 text-center text-slate-400">
                    No periods matching query
                  </td>
                </tr>
              ) : (
                filteredAndSortedRows.map((row) => {
                  return (
                    <tr
                      key={row.id}
                      className={`transition-colors hover:bg-slate-50/80 ${
                        row.isPeak
                          ? "bg-purple-50/20 font-semibold"
                          : row.isUp && !row.isBaseline
                          ? "hover:bg-emerald-50/20"
                          : !row.isUp
                          ? "hover:bg-rose-50/20"
                          : ""
                      }`}
                    >
                      {/* Period Name */}
                      <td className="py-3.5 px-4 font-bold text-slate-900">
                        <div className="flex items-center gap-2">
                          <span className="w-7 h-7 rounded-lg bg-slate-100 text-slate-700 flex items-center justify-center text-[11px] font-black">
                            {row.label}
                          </span>
                          <div>
                            <span className="text-xs font-bold text-slate-900 block">
                              {row.periodName}
                            </span>
                            {row.isPeak && (
                              <span className="text-[10px] text-purple-600 font-extrabold flex items-center gap-0.5">
                                <Flame className="w-2.5 h-2.5" /> Highest Volume Period
                              </span>
                            )}
                          </div>
                        </div>
                      </td>

                      {/* Gross Revenue */}
                      <td className="py-3.5 px-4">
                        <div className="font-extrabold text-slate-900">
                          ${row.sales.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                        </div>
                        {/* Micro Progress Bar */}
                        <div className="w-24 h-1.5 bg-slate-100 rounded-full mt-1 overflow-hidden">
                          <div
                            style={{ width: `${row.heightPct}%` }}
                            className={`h-full rounded-full ${
                              row.isPeak
                                ? "bg-purple-500"
                                : row.isUp
                                ? "bg-emerald-500"
                                : "bg-slate-400"
                            }`}
                          />
                        </div>
                      </td>

                      {/* Total Orders */}
                      <td className="py-3.5 px-4">
                        <span className="font-bold text-slate-800">
                          {row.orders.toLocaleString("en-US")}
                        </span>
                        {!row.isBaseline && row.ordersDiff !== 0 && (
                          <span
                            className={`text-[10px] ml-1.5 font-bold ${
                              row.ordersDiff > 0 ? "text-emerald-600" : "text-rose-500"
                            }`}
                          >
                            ({row.ordersDiff > 0 ? `+${row.ordersDiff}` : row.ordersDiff})
                          </span>
                        )}
                      </td>

                      {/* AOV */}
                      <td className="py-3.5 px-4 font-semibold text-slate-700">
                        ${row.aov.toFixed(2)}
                      </td>

                      {/* UP OR DOWN INDICATOR COLUMN */}
                      <td className="py-3.5 px-4">
                        {row.isBaseline ? (
                          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-xl text-[11px] font-bold bg-slate-100 text-slate-600 border border-slate-200">
                            <span>● Baseline</span>
                          </span>
                        ) : row.isUp ? (
                          <div className="inline-flex items-center gap-1 px-2.5 py-1 rounded-xl text-[11px] font-black bg-emerald-50 text-emerald-700 border border-emerald-200/80 shadow-2xs">
                            <ArrowUp className="w-3.5 h-3.5 text-emerald-600 stroke-[3]" />
                            <span>UP +{row.salesPct.toFixed(1)}%</span>
                            <span className="text-[10px] font-semibold text-emerald-600 hidden sm:inline">
                              (+${row.salesDiff.toLocaleString("en-US")})
                            </span>
                          </div>
                        ) : (
                          <div className="inline-flex items-center gap-1 px-2.5 py-1 rounded-xl text-[11px] font-black bg-rose-50 text-rose-700 border border-rose-200/80 shadow-2xs">
                            <ArrowDown className="w-3.5 h-3.5 text-rose-600 stroke-[3]" />
                            <span>DOWN {row.salesPct.toFixed(1)}%</span>
                            <span className="text-[10px] font-semibold text-rose-600 hidden sm:inline">
                              (-${Math.abs(row.salesDiff).toLocaleString("en-US")})
                            </span>
                          </div>
                        )}
                      </td>

                      {/* Performance Tag */}
                      <td className="py-3.5 px-4 text-right">
                        <span
                          className={`inline-block px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                            row.isPeak
                              ? "bg-purple-100 text-purple-800 border border-purple-200"
                              : row.badgeTag === "Strong Surge"
                              ? "bg-emerald-100 text-emerald-800 border border-emerald-200"
                              : row.badgeTag === "Volume Dip"
                              ? "bg-rose-100 text-rose-800 border border-rose-200"
                              : "bg-slate-100 text-slate-700"
                          }`}
                        >
                          {row.badgeTag}
                        </span>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Main Bar Chart & Category Share Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* Sales Dynamic Bar Chart */}
        <div className="lg:col-span-2 bg-white rounded-2xl p-5 border border-slate-200/90 shadow-2xs flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between">
              <div>
                <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block">
                  Gross Sales Progression
                </span>
                <div className="text-2xl font-black text-slate-900 mt-0.5">
                  ${analyticsData.totalRevenue.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </div>
              </div>
              <div className="flex items-center gap-1 text-emerald-600 font-bold text-xs bg-emerald-50 px-2.5 py-1 rounded-xl border border-emerald-200/60">
                <ArrowUp className="w-3.5 h-3.5" />
                <span>{analyticsData.growth} {analyticsData.comparisonPeriod}</span>
              </div>
            </div>

            {/* Interactive Visual Bar Chart */}
            <div className="h-64 pt-6 flex items-end justify-between gap-1.5 sm:gap-3 border-b border-slate-100 pb-3">
              {analyticsData.chartBars.map((d, i) => {
                const isHovered = hoveredBarIndex === i;
                return (
                  <div
                    key={i}
                    onMouseEnter={() => setHoveredBarIndex(i)}
                    onMouseLeave={() => setHoveredBarIndex(null)}
                    className="flex-1 flex flex-col items-center gap-2 group cursor-pointer relative"
                  >
                    {/* Tooltip on hover */}
                    <div
                      className={`absolute -top-11 z-20 transition-all duration-200 pointer-events-none whitespace-nowrap bg-slate-900 text-white text-[11px] font-bold px-2.5 py-1.5 rounded-xl shadow-xl flex items-center gap-1.5 ${
                        isHovered ? "opacity-100 scale-100" : "opacity-0 scale-95"
                      }`}
                    >
                      <span>${d.sales.toLocaleString("en-US")}</span>
                      <span className="text-emerald-400">({d.orders} orders)</span>
                    </div>

                    {/* The Bar */}
                    <div className="w-full max-w-[46px] h-48 bg-slate-100/90 rounded-xl overflow-hidden flex flex-col justify-end p-0.5 transition-colors group-hover:bg-slate-200">
                      <div
                        style={{ height: d.height }}
                        className={`w-full bg-gradient-to-t from-emerald-600 to-teal-400 rounded-lg transition-all duration-700 ease-out shadow-xs ${
                          isHovered ? "brightness-110 ring-2 ring-emerald-300" : ""
                        }`}
                      />
                    </div>

                    {/* Axis Labels */}
                    <div className="text-center leading-none">
                      <span className="text-xs font-bold text-slate-700 group-hover:text-emerald-700 block transition-colors">
                        {d.label}
                      </span>
                      {d.sublabel && (
                        <span className="text-[9px] text-slate-400 font-medium block mt-0.5">
                          {d.sublabel}
                        </span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Chart Subtext Footer */}
          <div className="flex flex-wrap items-center justify-between text-xs text-slate-400 pt-3 gap-2">
            <span>Peak Window: <strong className="text-slate-700">{analyticsData.peakMetric}</strong></span>
            <span>Average Order Basket: <strong className="text-slate-700">${analyticsData.aov}</strong></span>
          </div>
        </div>

        {/* Category Share Breakdown */}
        <div className="bg-white rounded-2xl p-5 border border-slate-200/90 shadow-2xs space-y-4 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider block">
                  Category Mix
                </h3>
                <p className="text-base font-extrabold text-slate-900 mt-0.5">
                  Culinary Sales Share
                </p>
              </div>
              <span className="text-[11px] font-bold text-slate-500 bg-slate-100 px-2 py-0.5 rounded-lg capitalize">
                {timeRange}
              </span>
            </div>

            {/* Segmented bar */}
            <div className="h-3 w-full rounded-full overflow-hidden flex bg-slate-100 mt-4 shadow-inner">
              {analyticsData.categories.map((c, i) => (
                <div
                  key={i}
                  style={{ width: `${c.share}%` }}
                  className={`${c.color} h-full transition-all duration-500`}
                  title={`${c.name}: ${c.share}%`}
                />
              ))}
            </div>

            {/* Category List */}
            <div className="space-y-3 pt-3">
              {analyticsData.categories.map((c, i) => (
                <div key={i} className="flex items-center justify-between text-xs hover:bg-slate-50 p-1.5 rounded-lg transition-colors">
                  <div className="flex items-center gap-2">
                    <span className={`w-2.5 h-2.5 rounded-full ${c.color} shrink-0`} />
                    <span className="font-semibold text-slate-700">{c.name}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="font-extrabold text-slate-900">{c.sales}</span>
                    <span className="text-[11px] text-slate-400 font-medium">
                      ({c.share}%)
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* AI / Statistical Insight Banner */}
          <div className="p-3 bg-gradient-to-r from-emerald-50 to-teal-50 rounded-xl border border-emerald-100 text-[11px] text-emerald-950 space-y-1">
            <div className="font-bold flex items-center gap-1 text-emerald-800">
              <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
              <span>Performance Insight ({getViewLabel(timeRange)})</span>
            </div>
            <p className="text-emerald-900/80 leading-relaxed">
              {analyticsData.insight}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
