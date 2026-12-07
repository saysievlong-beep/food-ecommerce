"use client";

import React, { useState, useEffect } from "react";
import {
  Truck,
  FileText,
  Coins,
  ShoppingCart,
  AlertOctagon,
  Calendar,
  ArrowRight,
  TrendingDown,
  TrendingUp,
  Activity,
  List,
  Sparkles,
  CheckCircle2,
  Clock,
  Layers,
  Radio,
} from "lucide-react";
import { DateRangeFilter } from "./AdminStatCards";

interface TemplateAnalyticsGridProps {
  dateRange?: DateRangeFilter;
  onNavigateTab?: (tab: any) => void;
  onSelectOrder?: (order: any) => void;
}

export default function TemplateAnalyticsGrid({
  dateRange = "today",
  onNavigateTab,
  onSelectOrder,
}: TemplateAnalyticsGridProps) {
  // Chart view vs List view toggles for the 4 charts
  const [chartMode, setChartMode] = useState<{
    deliveries: "chart" | "list";
    orders: "chart" | "list";
    liveSales: "chart" | "list";
    trends: "chart" | "list";
  }>({
    deliveries: "chart",
    orders: "chart",
    liveSales: "chart",
    trends: "chart",
  });

  const [hoveredPoint, setHoveredPoint] = useState<{
    chart: string;
    index: number;
  } | null>(null);

  // Real-time live pulse state (subtle live fluctuations for "today")
  const [livePulseTick, setLivePulseTick] = useState(0);

  useEffect(() => {
    if (dateRange !== "today") return;
    const interval = setInterval(() => {
      setLivePulseTick((prev) => (prev + 1) % 100);
    }, 2500);
    return () => clearInterval(interval);
  }, [dateRange]);

  // Dynamic values matched to current selected dateRange
  const currentValues = {
    today: {
      deliveriesVal: "$2,022.00",
      deliveriesSub: "32 deliveries completed today",
      invoicesVal: "$2,845.50",
      invoicesSub: "48 paid customer invoices",
      liveSalesVal: "$111,076",
      liveSalesSub: "Year-to-date gross sales",
      ordersVal: "48 Orders",
      ordersSub: "12 in kitchen · 36 fulfilled",
      wasteVal: "$184.50",
      wasteSub: "2.1% trim & cold-room waste",
      eventsVal: "$985.20",
      eventsSub: "Net kitchen profit today",
      inProgress: "12",
      completed: "36",
      varDelivery: "↑ 6.4%",
      pctDelivery: "71.1% of sales",
      varInvoices: "↑ 11.8%",
      pctInvoices: "100% settled",
      varSales: "↑ 14.2%",
      varOrders: "↑ 8.5%",
      pctOrders: "98.4% on-time",
      varWaste: "↓ 3.2%",
      pctWaste: "2.1% of COGS",
      profitPct: "↑ 34.6%",
    },
    week: {
      deliveriesVal: "$14,150.00",
      deliveriesSub: "228 deliveries this week",
      invoicesVal: "$18,650.00",
      invoicesSub: "324 weekly customer invoices",
      liveSalesVal: "$111,076",
      liveSalesSub: "$18,650 earned this week",
      ordersVal: "324 Orders",
      ordersSub: "96.2% on-time fulfillment",
      wasteVal: "$640.00",
      wasteSub: "HACCP logged weekly waste",
      eventsVal: "$6,480.00",
      eventsSub: "Net weekly profit",
      inProgress: "14",
      completed: "310",
      varDelivery: "↑ 4.8%",
      pctDelivery: "75.8% of sales",
      varInvoices: "↑ 8.5%",
      pctInvoices: "99.4% settled",
      varSales: "↑ 8.5%",
      varOrders: "↑ 5.2%",
      pctOrders: "96.2% on-time",
      varWaste: "↓ 6.1%",
      pctWaste: "1.8% of COGS",
      profitPct: "↑ 34.7%",
    },
    month: {
      deliveriesVal: "$62,400.00",
      deliveriesSub: "980 orders via courier",
      invoicesVal: "$78,420.00",
      invoicesSub: "1,420 invoices cleared",
      liveSalesVal: "$111,076",
      liveSalesSub: "$78,420 monthly revenue",
      ordersVal: "1,420 Orders",
      ordersSub: "98.4% fulfillment rate",
      wasteVal: "$1,820.00",
      wasteSub: "Raw trim & cold room logs",
      eventsVal: "$26,950.00",
      eventsSub: "Monthly net kitchen profit",
      inProgress: "28",
      completed: "1,392",
      varDelivery: "↑ 12.4%",
      pctDelivery: "79.5% of sales",
      varInvoices: "↑ 14.2%",
      pctInvoices: "99.1% settled",
      varSales: "↑ 14.2%",
      varOrders: "↑ 12.0%",
      pctOrders: "98.4% on-time",
      varWaste: "↓ 8.5%",
      pctWaste: "2.3% of COGS",
      profitPct: "↑ 34.4%",
    },
    year: {
      deliveriesVal: "$580,200",
      deliveriesSub: "12,400 deliveries fulfilled",
      invoicesVal: "$842,500",
      invoicesSub: "Annual gross invoiced (2026)",
      liveSalesVal: "$842,500",
      liveSalesSub: "Full-year cumulative revenue",
      ordersVal: "14,800 Orders",
      ordersSub: "99.1% annual order success",
      wasteVal: "$18,400",
      wasteSub: "HACCP annual food trim",
      eventsVal: "$291,500",
      eventsSub: "Annual net profit (2026)",
      inProgress: "12",
      completed: "14,788",
      varDelivery: "↑ 18.2%",
      pctDelivery: "68.9% of sales",
      varInvoices: "↑ 24.5%",
      pctInvoices: "99.7% settled",
      varSales: "↑ 24.5%",
      varOrders: "↑ 19.3%",
      pctOrders: "99.1% on-time",
      varWaste: "↓ 12.5%",
      pctWaste: "2.18% of COGS",
      profitPct: "↑ 34.6%",
    },
  }[dateRange];

  // Dynamic Timeline Dates per dateRange filter
  const timelineDates = {
    today: ["08:00", "10:00", "12:00", "14:00", "16:00", "18:00", "20:00"],
    week: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
    month: ["01-05", "06-10", "11-15", "16-20", "21-25", "26-30", "Month End"],
    year: ["Jan - Feb", "Mar - Apr", "May - Jun", "Jul - Aug", "Sep - Oct", "Nov - Dec", "2026 Close"],
  }[dateRange];

  // Live real-time nudge offset
  const liveNudge = dateRange === "today" ? Math.sin(livePulseTick * 0.8) * 0.08 : 0;

  // Dynamic Datasets for each chart per dateRange
  const chartDatasets = {
    deliveries: {
      venue1: {
        today: [0.6, 1.2, 2.7, 1.9, 1.4, 2.8 + liveNudge, 2.3],
        week: [1.4, 1.7, 1.5, 2.0, 2.6, 2.9, 2.2],
        month: [1.9, 2.2, 1.8, 2.5, 2.3, 2.9, 2.6],
        year: [1.8, 2.1, 2.4, 2.7, 2.5, 3.0, 2.9],
      }[dateRange],
      venue2: {
        today: [0.3, 0.8, 1.9, 1.3, 1.0, 2.1, 1.7],
        week: [0.9, 1.2, 1.1, 1.4, 2.0, 2.4, 1.8],
        month: [1.3, 1.5, 1.2, 1.8, 1.6, 2.2, 1.9],
        year: [1.2, 1.4, 1.7, 1.9, 1.8, 2.2, 2.1],
      }[dateRange],
      color: "#9333ea",
      gradientId: `purpleGradient-${dateRange}`,
      icon: Truck,
      iconBg: "bg-purple-100 text-purple-600 dark:bg-purple-950/60 dark:text-purple-400",
      title: "Deliveries",
      listData: {
        today: [
          { label: "Express Rider #12 (Grab)", status: "Delivered", time: "12 mins ago", count: "32 items", amount: "$384.50" },
          { label: "TastyByte Scoopy #04", status: "In Transit", time: "22 mins ago", count: "18 items", amount: "$245.00" },
          { label: "Doorstep Fast Drop (VIP)", status: "Delivered", time: "38 mins ago", count: "24 items", amount: "$412.00" },
          { label: "BKK1 Courier Fleet #02", status: "Delivered", time: "45 mins ago", count: "29 items", amount: "$390.50" },
        ],
        week: [
          { label: "Saturday Weekend Rush", status: "Peak", time: "Sat 19:30", count: "84 drops", amount: "$2,840.00" },
          { label: "Friday Night Volume", status: "High", time: "Fri 20:00", count: "72 drops", amount: "$2,450.00" },
          { label: "Thursday Corporate Lunches", status: "Delivered", time: "Thu 12:45", count: "55 drops", amount: "$1,890.00" },
          { label: "Midweek Routine Delivery", status: "Delivered", time: "Wed 13:00", count: "48 drops", amount: "$1,620.00" },
        ],
        month: [
          { label: "Week 4 Payday Surge", status: "Completed", time: "Nov 22-28", count: "340 drops", amount: "$18,400.00" },
          { label: "Week 3 Mid-Month Deliveries", status: "Completed", time: "Nov 15-21", count: "290 drops", amount: "$14,800.00" },
          { label: "Week 2 Corporate Orders", status: "Completed", time: "Nov 08-14", count: "310 drops", amount: "$16,200.00" },
          { label: "Week 1 Promotional Sprint", status: "Completed", time: "Nov 01-07", count: "280 drops", amount: "$13,000.00" },
        ],
        year: [
          { label: "Q4 Holiday Catering Surge", status: "Record", time: "Oct - Dec 2026", count: "3,890 drops", amount: "$248,000.00" },
          { label: "Q3 Summer Dining & Delivery", status: "Fulfilled", time: "Jul - Sep 2026", count: "3,120 drops", amount: "$198,500.00" },
          { label: "Q2 Mid-Year Festival Orders", status: "Fulfilled", time: "Apr - Jun 2026", count: "2,840 drops", amount: "$182,400.00" },
          { label: "Q1 New Year Enterprise Season", status: "Fulfilled", time: "Jan - Mar 2026", count: "2,550 drops", amount: "$151,300.00" },
        ],
      }[dateRange],
    },
    orders: {
      venue1: {
        today: [0.8, 1.5, 2.9, 2.1, 1.6, 3.0 + liveNudge, 2.5],
        week: [1.6, 1.9, 1.8, 2.3, 2.8, 3.0, 2.5],
        month: [2.1, 2.4, 2.0, 2.7, 2.5, 3.0, 2.7],
        year: [2.0, 2.3, 2.6, 2.9, 2.7, 3.1, 3.0],
      }[dateRange],
      venue2: {
        today: [0.4, 0.9, 2.1, 1.5, 1.1, 2.3, 1.9],
        week: [1.1, 1.3, 1.2, 1.6, 2.2, 2.5, 2.0],
        month: [1.5, 1.7, 1.4, 2.0, 1.8, 2.3, 2.1],
        year: [1.4, 1.6, 1.9, 2.1, 2.0, 2.4, 2.3],
      }[dateRange],
      color: "#2563eb",
      gradientId: `blueGradient-${dateRange}`,
      icon: FileText,
      iconBg: "bg-blue-100 text-blue-600 dark:bg-blue-950/60 dark:text-blue-400",
      title: "Orders",
      listData: {
        today: [
          { label: "ORD-1088 · Alex Henderson", status: "In Kitchen", time: "3 mins ago", count: "2 items", amount: "$31.90" },
          { label: "ORD-1087 · Elena Rostova", status: "In Kitchen", time: "12 mins ago", count: "2 items", amount: "$27.40" },
          { label: "ORD-1086 · Marcus Vance", status: "Ready", time: "22 mins ago", count: "1 item", amount: "$16.50" },
          { label: "ORD-1085 · Jessica Chen", status: "Completed", time: "35 mins ago", count: "3 items", amount: "$48.20" },
        ],
        week: [
          { label: "Saturday Dine-In & Takeaway", status: "76 orders", time: "Peak Sat", count: "18 tables", amount: "$4,420.00" },
          { label: "Friday Happy Hour Tickets", status: "62 orders", time: "Peak Fri", count: "15 tables", amount: "$3,650.00" },
          { label: "Thursday Business Dining", status: "51 orders", time: "Thu 13:00", count: "12 tables", amount: "$2,980.00" },
          { label: "Tuesday Chef Tasting Specials", status: "48 orders", time: "Tue 20:00", count: "14 tables", amount: "$2,845.00" },
        ],
        month: [
          { label: "Total November Monthly Flow", status: "1,420 orders", time: "98.4% rate", count: "Active", amount: "$78,420.00" },
          { label: "Week 4 Peak Volume", status: "410 orders", time: "Payday week", count: "Fulfilled", amount: "$24,500.00" },
          { label: "Week 3 Regular Shifts", status: "340 orders", time: "Standard", count: "Fulfilled", amount: "$18,200.00" },
          { label: "Week 2 Lunch Volume", status: "360 orders", time: "Standard", count: "Fulfilled", amount: "$19,400.00" },
        ],
        year: [
          { label: "Fiscal Year 2026 Volume", status: "14,800 orders", time: "Annual total", count: "99.1% rate", amount: "$842,500.00" },
          { label: "Executive & Corporate Contracts", status: "58 accounts", time: "Direct billed", count: "Recurring", amount: "$194,000.00" },
          { label: "Banquet & Private Dining Suites", status: "142 events", time: "VIP bookings", count: "Completed", amount: "$156,000.00" },
          { label: "Express App / Website Online Orders", status: "9,420 orders", time: "TastyByte POS", count: "Automated", amount: "$492,500.00" },
        ],
      }[dateRange],
    },
    liveSales: {
      venue1: {
        today: [0.4, 1.1, 2.8, 1.8, 1.2, 2.9 + liveNudge, 2.6],
        week: [1.5, 1.8, 1.6, 2.1, 2.7, 3.0, 2.4],
        month: [1.8, 2.3, 1.9, 2.6, 2.4, 2.9, 2.6],
        year: [1.5, 1.8, 2.2, 2.5, 2.4, 2.9, 2.8],
      }[dateRange],
      venue2: {
        today: [0.2, 0.6, 1.8, 1.2, 0.8, 2.1, 1.8],
        week: [1.0, 1.2, 1.1, 1.5, 2.1, 2.4, 1.9],
        month: [1.2, 1.6, 1.3, 1.9, 1.7, 2.2, 2.0],
        year: [1.0, 1.3, 1.6, 1.8, 1.7, 2.1, 2.0],
      }[dateRange],
      color: "#4f46e5",
      gradientId: `indigoGradient-${dateRange}`,
      icon: Coins,
      iconBg: "bg-indigo-100 text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-400",
      title: "Live sales",
      listData: {
        today: [
          { label: "ABA PAY KHQR Instant", status: "Settled", time: "Live stream", count: "34 txns", amount: "$1,845.50" },
          { label: "Credit Card Visa/MC", status: "Settled", time: "Cleared", count: "11 txns", amount: "$520.00" },
          { label: "Wing Bank KHQR", status: "Settled", time: "Instant", count: "6 txns", amount: "$280.00" },
          { label: "Cash on Hand (USD/KHR)", status: "Balanced", time: "Drawer #1", count: "8 txns", amount: "$200.00" },
        ],
        week: [
          { label: "ABA KHQR Merchant Gateway", status: "Settled", time: "Weekly auto", count: "215 txns", amount: "$12,400.00" },
          { label: "Visa / Mastercard Card Reader", status: "Settled", time: "Weekly batch", count: "68 txns", amount: "$3,850.00" },
          { label: "Cash Drawer Reconciliations", status: "Reconciled", time: "Daily EOD", count: "42 txns", amount: "$2,400.00" },
          { label: "Corporate Invoiced Accounts", status: "Cleared", time: "Net-7 terms", count: "4 accounts", amount: "$1,200.00" },
        ],
        month: [
          { label: "Total Gross Monthly Revenue", status: "Settled", time: "Month-to-Date", count: "1,420 txns", amount: "$78,420.00" },
          { label: "Digital KHQR Payments (68%)", status: "Settled", time: "Instant gateway", count: "965 txns", amount: "$53,325.00" },
          { label: "International Credit Cards (20%)", status: "Settled", time: "Stripe / Acleda", count: "284 txns", amount: "$15,684.00" },
          { label: "Direct Cash Settlements (12%)", status: "Audited", time: "Vault verified", count: "171 txns", amount: "$9,411.00" },
        ],
        year: [
          { label: "Annual KHQR Gateway Sales (65%)", status: "Settled", time: "Instant Gateway", count: "9,620 txns", amount: "$547,625.00" },
          { label: "Credit Cards Visa/Mastercard (22%)", status: "Settled", time: "Bank Gateway", count: "3,256 txns", amount: "$185,350.00" },
          { label: "Audited Cash & Cheque Vault (13%)", status: "Audited", time: "Fiscal verified", count: "1,924 txns", amount: "$109,525.00" },
          { label: "Year-to-Date Total Gross Revenue", status: "Target 84%", time: "Full Year 2026", count: "14,800 txns", amount: "$842,500.00" },
        ],
      }[dateRange],
    },
    trends: {
      venue1: {
        today: [0.7, 1.3, 2.8, 2.0, 1.5, 2.9 + liveNudge, 2.4],
        week: [1.3, 1.6, 1.5, 1.9, 2.5, 2.8, 2.1],
        month: [2.0, 2.3, 1.9, 2.6, 2.4, 2.9, 2.6],
        year: [1.7, 2.0, 2.4, 2.8, 2.6, 3.1, 2.9],
      }[dateRange],
      venue2: {
        today: [0.3, 0.7, 1.9, 1.4, 1.0, 2.2, 1.7],
        week: [0.9, 1.1, 1.0, 1.3, 1.9, 2.2, 1.7],
        month: [1.4, 1.6, 1.3, 1.9, 1.7, 2.2, 1.9],
        year: [1.1, 1.4, 1.7, 2.0, 1.8, 2.3, 2.1],
      }[dateRange],
      color: "#ec4899",
      gradientId: `pinkGradient-${dateRange}`,
      icon: ShoppingCart,
      iconBg: "bg-pink-100 text-pink-600 dark:bg-pink-950/60 dark:text-pink-400",
      title: "Orders",
      listData: {
        today: [
          { label: "Truffle Wagyu Burger", status: "Top 1", time: "142 orders", count: "4.9★", amount: "$2,556.00" },
          { label: "Salmon Quinoa Poke Bowl", status: "Top 2", time: "118 orders", count: "4.9★", amount: "$1,947.00" },
          { label: "Spicy Basil Stir-Fried Noodles", status: "Top 3", time: "98 orders", count: "4.8★", amount: "$1,440.00" },
          { label: "Classic Caesar & Grilled Chicken", status: "Top 4", time: "86 orders", count: "4.7★", amount: "$1,092.00" },
        ],
        week: [
          { label: "Gourmet Burger Kitchen Line", status: "High Demand", time: "380 sold", count: "4.9★", amount: "$6,840.00" },
          { label: "Woodfire Artisan Pizzas", status: "High Demand", time: "310 sold", count: "4.8★", amount: "$5,890.00" },
          { label: "Healthy Bowls & Fresh Salads", status: "Steady", time: "240 sold", count: "4.9★", amount: "$3,960.00" },
          { label: "Craft Mocktails & Boba Drinks", status: "High Margin", time: "420 sold", count: "4.7★", amount: "$2,100.00" },
        ],
        month: [
          { label: "Signature Wagyu Burger Series", status: "Hero Dish", time: "1,580 sold", count: "4.9★", amount: "$28,440.00" },
          { label: "Artisan Neapolitan Pizzas", status: "Best Seller", time: "1,260 sold", count: "4.8★", amount: "$23,940.00" },
          { label: "Pan-Asian Wok Specialties", status: "Best Seller", time: "980 sold", count: "4.8★", amount: "$14,406.00" },
          { label: "Desserts & Specialty Beverages", status: "High Volume", time: "1,840 sold", count: "4.9★", amount: "$11,634.00" },
        ],
        year: [
          { label: "Annual Hero: Truffle Wagyu Burger", status: "Champion", time: "42,500 sold", count: "4.9★", amount: "$765,000.00" },
          { label: "Salmon Quinoa Poke Bowl Line", status: "Top Healthy", time: "34,200 sold", count: "4.9★", amount: "$564,300.00" },
          { label: "Spicy Basil Stir-Fried Noodles", status: "Top Asian", time: "31,400 sold", count: "4.8★", amount: "$461,580.00" },
          { label: "Woodfire Pizza & Italian Specialties", status: "Top Artisan", time: "28,200 sold", count: "4.8★", amount: "$423,000.00" },
        ],
      }[dateRange],
    },
  };

  // Convert points array [v0...v6] into SVG Path coordinates
  // SVG ViewBox: 0 0 500 180 (padding left: 40, right: 30, top: 25, bottom: 35)
  const getCoordinates = (values: number[]) => {
    const width = 430;
    const height = 115;
    const startX = 40;
    const startY = 25;
    const maxY = 3.0;

    return values.map((val, idx) => {
      const x = startX + (idx / (values.length - 1)) * width;
      const normalizedY = Math.max(0, Math.min(maxY, val));
      const y = startY + height - (normalizedY / maxY) * height;
      return { x, y, val };
    });
  };

  // Build smooth cubic Bézier curve string (Spline)
  const buildSplinePath = (coords: { x: number; y: number }[]) => {
    if (coords.length === 0) return "";
    let d = `M ${coords[0].x.toFixed(1)} ${coords[0].y.toFixed(1)}`;
    for (let i = 0; i < coords.length - 1; i++) {
      const p0 = coords[i === 0 ? i : i - 1];
      const p1 = coords[i];
      const p2 = coords[i + 1];
      const p3 = coords[i + 2 < coords.length ? i + 2 : i + 1];

      const cp1x = p1.x + (p2.x - p0.x) / 5.5;
      const cp1y = p1.y + (p2.y - p0.y) / 5.5;
      const cp2x = p2.x - (p3.x - p1.x) / 5.5;
      const cp2y = p2.y - (p3.y - p1.y) / 5.5;

      d += ` C ${cp1x.toFixed(1)} ${cp1y.toFixed(1)}, ${cp2x.toFixed(1)} ${cp2y.toFixed(1)}, ${p2.x.toFixed(1)} ${p2.y.toFixed(1)}`;
    }
    return d;
  };

  // Build closed area for gradient fill
  const buildAreaPath = (coords: { x: number; y: number }[]) => {
    if (coords.length === 0) return "";
    const curve = buildSplinePath(coords);
    const lastX = coords[coords.length - 1].x;
    const firstX = coords[0].x;
    const baselineY = 140;
    return `${curve} L ${lastX.toFixed(1)} ${baselineY} L ${firstX.toFixed(1)} ${baselineY} Z`;
  };

  return (
    <div className="space-y-4">
      {/* ═══════════════════════════════════════════════════════════════════════
          ROW 1: TWO WIDE HERO HIGHLIGHT CARDS (MATCHING TEMPLATE TOP ROW)
      ════════════════════════════════════════════════════════════════════════ */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Card 1: Deliveries (with "Based on deliveries" top pill) */}
        <div
          onClick={() => onNavigateTab && onNavigateTab("station")}
          className="relative bg-white dark:bg-slate-900 rounded-3xl p-4 sm:p-5 border-2 border-teal-400 dark:border-teal-500/80 shadow-xs hover:shadow-md transition-all duration-200 cursor-pointer group"
        >
          {/* Top Pill: "Based on deliveries" */}
          <div className="absolute -top-3 left-5">
            <span className="px-2.5 py-0.5 rounded-full text-[9px] font-extrabold uppercase tracking-wide bg-teal-500 text-white shadow-xs">
              Based on deliveries
            </span>
          </div>

          <div className="flex items-start justify-between gap-4 mt-0.5">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-purple-100 text-purple-600 dark:bg-purple-950/70 dark:text-purple-300 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                <Truck className="w-4.5 h-4.5" />
              </div>
              <div>
                <div className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white tracking-tight">
                  {currentValues.deliveriesVal}
                </div>
                <div className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                  Delivery Revenue · <span className="text-slate-600 dark:text-slate-300 font-medium">{currentValues.deliveriesSub}</span>
                </div>
              </div>
            </div>

            {/* Top Right Arrow Button */}
            <button
              type="button"
              className="w-7 h-7 rounded-lg bg-slate-50 dark:bg-slate-800 text-slate-400 group-hover:text-teal-600 group-hover:bg-teal-50 dark:group-hover:bg-teal-950/60 flex items-center justify-center transition-all shrink-0 cursor-pointer"
              title="Inspect deliveries"
            >
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Bottom Dual Metric Columns */}
          <div className="grid grid-cols-2 gap-4 mt-3.5 pt-3 border-t border-slate-100 dark:border-slate-800/80 text-xs">
            <div>
              <div className="text-[10px] font-medium text-slate-400">
                Var to previous period
              </div>
              <div className="font-bold text-emerald-600 dark:text-emerald-400 flex items-center gap-1 mt-0.5">
                <span>{currentValues.varDelivery}</span>
              </div>
            </div>
            <div>
              <div className="text-[10px] font-medium text-slate-400">
                Percentage of sales
              </div>
              <div className="font-bold text-emerald-600 dark:text-emerald-400 flex items-center gap-1 mt-0.5">
                <span>{currentValues.pctDelivery}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Card 2: Invoices */}
        <div
          onClick={() => onNavigateTab && onNavigateTab("orders")}
          className="relative bg-white dark:bg-slate-900 rounded-3xl p-4 sm:p-5 border border-slate-200/90 dark:border-slate-800 shadow-xs hover:shadow-md transition-all duration-200 cursor-pointer group"
        >
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-blue-100 text-blue-600 dark:bg-blue-950/70 dark:text-blue-300 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                <FileText className="w-4.5 h-4.5" />
              </div>
              <div>
                <div className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white tracking-tight">
                  {currentValues.invoicesVal}
                </div>
                <div className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                  Invoiced Sales · <span className="text-slate-600 dark:text-slate-300 font-medium">{currentValues.invoicesSub}</span>
                </div>
              </div>
            </div>

            {/* Top Right Arrow Button */}
            <button
              type="button"
              className="w-7 h-7 rounded-lg bg-slate-50 dark:bg-slate-800 text-slate-400 group-hover:text-blue-600 group-hover:bg-blue-50 dark:group-hover:bg-blue-950/60 flex items-center justify-center transition-all shrink-0 cursor-pointer"
              title="Inspect invoices"
            >
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Bottom Dual Metric Columns */}
          <div className="grid grid-cols-2 gap-4 mt-3.5 pt-3 border-t border-slate-100 dark:border-slate-800/80 text-xs">
            <div>
              <div className="text-[10px] font-medium text-slate-400">
                Var to previous period
              </div>
              <div className="font-bold text-emerald-600 dark:text-emerald-400 flex items-center gap-1 mt-0.5">
                <span>{currentValues.varInvoices}</span>
              </div>
            </div>
            <div>
              <div className="text-[10px] font-medium text-slate-400">
                Settlement rate
              </div>
              <div className="font-bold text-emerald-600 dark:text-emerald-400 flex items-center gap-1 mt-0.5">
                <span>{currentValues.pctInvoices}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ═══════════════════════════════════════════════════════════════════════
          ROW 2: FOUR COMPACT KPI CARDS (MATCHING TEMPLATE SECOND ROW)
      ════════════════════════════════════════════════════════════════════════ */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Card 1: Total live sales value */}
        <div
          onClick={() => onNavigateTab && onNavigateTab("reports")}
          className="bg-white dark:bg-slate-900 rounded-3xl p-3.5 sm:p-4 border border-slate-200/80 dark:border-slate-800 shadow-xs hover:shadow-md transition-all duration-200 cursor-pointer group flex flex-col justify-between"
        >
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-full bg-slate-100 text-slate-800 dark:bg-slate-800 dark:text-slate-200 flex items-center justify-center shrink-0">
                <Coins className="w-4 h-4" />
              </div>
              <div>
                <div className="text-lg sm:text-xl font-black text-slate-900 dark:text-white tracking-tight">
                  {currentValues.liveSalesVal}
                </div>
                <div className="text-[10px] font-semibold text-slate-500 dark:text-slate-400">
                  {currentValues.liveSalesSub}
                </div>
              </div>
            </div>

            <button
              type="button"
              className="w-6 h-6 rounded-md bg-slate-50 dark:bg-slate-800 text-slate-400 group-hover:text-slate-900 dark:group-hover:text-white flex items-center justify-center transition-all shrink-0"
            >
              <ArrowRight className="w-3 h-3" />
            </button>
          </div>

          <div className="mt-3 pt-2.5 border-t border-slate-100 dark:border-slate-800 text-xs">
            <div className="text-[9px] text-slate-400">Var to previous period</div>
            <div className="font-bold text-emerald-600 dark:text-emerald-400 mt-0.5 text-[11px]">
              {currentValues.varSales}
            </div>
          </div>
        </div>

        {/* Card 2: Total value orders */}
        <div
          onClick={() => onNavigateTab && onNavigateTab("orders")}
          className="bg-white dark:bg-slate-900 rounded-3xl p-3.5 sm:p-4 border border-slate-200/80 dark:border-slate-800 shadow-xs hover:shadow-md transition-all duration-200 cursor-pointer group flex flex-col justify-between"
        >
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-full bg-pink-100 text-pink-600 dark:bg-pink-950/60 dark:text-pink-300 flex items-center justify-center shrink-0">
                <ShoppingCart className="w-4 h-4" />
              </div>
              <div>
                <div className="text-lg sm:text-xl font-black text-slate-900 dark:text-white tracking-tight">
                  {currentValues.ordersVal}
                </div>
                <div className="text-[10px] font-semibold text-slate-500 dark:text-slate-400">
                  {currentValues.ordersSub}
                </div>
              </div>
            </div>

            <button
              type="button"
              className="w-6 h-6 rounded-md bg-slate-50 dark:bg-slate-800 text-slate-400 group-hover:text-pink-600 flex items-center justify-center transition-all shrink-0"
            >
              <ArrowRight className="w-3 h-3" />
            </button>
          </div>

          <div className="grid grid-cols-2 gap-2 mt-3 pt-2.5 border-t border-slate-100 dark:border-slate-800 text-xs">
            <div>
              <div className="text-[9px] text-slate-400">Var to previous period</div>
              <div className="font-bold text-emerald-600 dark:text-emerald-400 mt-0.5 text-[11px]">
                {currentValues.varOrders}
              </div>
            </div>
            <div>
              <div className="text-[9px] text-slate-400">Percentage of sales</div>
              <div className="font-bold text-emerald-600 dark:text-emerald-400 mt-0.5 text-[11px]">
                {currentValues.pctOrders}
              </div>
            </div>
          </div>
        </div>

        {/* Card 3: Food Waste Cost (clean high-contrast card) */}
        <div
          onClick={() => onNavigateTab && onNavigateTab("product")}
          className="bg-amber-50/70 dark:bg-slate-900 rounded-3xl p-3.5 sm:p-4 border border-amber-200 dark:border-amber-500/40 shadow-xs hover:shadow-md transition-all duration-200 cursor-pointer group flex flex-col justify-between"
        >
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-full bg-amber-100 text-amber-700 dark:bg-amber-500/20 dark:text-amber-300 flex items-center justify-center shrink-0">
                <AlertOctagon className="w-4 h-4" />
              </div>
              <div>
                <div className="text-lg sm:text-xl font-black text-slate-900 dark:text-white tracking-tight">
                  {currentValues.wasteVal}
                </div>
                <div className="text-[10px] font-semibold text-slate-600 dark:text-slate-300">
                  {currentValues.wasteSub}
                </div>
              </div>
            </div>

            <button
              type="button"
              className="w-6 h-6 rounded-md bg-amber-100 dark:bg-slate-800 text-amber-700 dark:text-amber-300 flex items-center justify-center transition-all shrink-0"
            >
              <ArrowRight className="w-3 h-3" />
            </button>
          </div>

          <div className="grid grid-cols-2 gap-2 mt-3 pt-2.5 border-t border-amber-200/70 dark:border-slate-800 text-xs">
            <div>
              <div className="text-[9px] text-slate-500 dark:text-slate-400">Var to previous period</div>
              <div className="font-bold text-emerald-700 dark:text-emerald-400 mt-0.5 text-[11px]">
                {currentValues.varWaste}
              </div>
            </div>
            <div>
              <div className="text-[9px] text-slate-500 dark:text-slate-400">Share of food cost</div>
              <div className="font-bold text-amber-700 dark:text-amber-300 mt-0.5 text-[11px]">
                {currentValues.pctWaste}
              </div>
            </div>
          </div>
        </div>

        {/* Card 4: Net Profit & Kitchen Queue */}
        <div
          onClick={() => onNavigateTab && onNavigateTab("station")}
          className="bg-white dark:bg-slate-900 rounded-3xl p-3.5 sm:p-4 border border-slate-200/80 dark:border-slate-800 shadow-xs hover:shadow-md transition-all duration-200 cursor-pointer group flex flex-col justify-between"
        >
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-full bg-purple-100 text-purple-600 dark:bg-purple-950/60 dark:text-purple-300 flex items-center justify-center shrink-0">
                <Calendar className="w-4 h-4" />
              </div>
              <div>
                <div className="text-lg sm:text-xl font-black text-slate-900 dark:text-white tracking-tight">
                  {currentValues.eventsVal}
                </div>
                <div className="text-[10px] font-semibold text-slate-500 dark:text-slate-400">
                  {currentValues.eventsSub}
                </div>
              </div>
            </div>

            <button
              type="button"
              className="w-6 h-6 rounded-md bg-slate-50 dark:bg-slate-800 text-slate-400 group-hover:text-purple-600 flex items-center justify-center transition-all shrink-0"
            >
              <ArrowRight className="w-3 h-3" />
            </button>
          </div>

          <div className="grid grid-cols-2 gap-2 mt-3 pt-2.5 border-t border-slate-100 dark:border-slate-800 text-xs">
            <div>
              <div className="text-[9px] text-slate-400">In progress</div>
              <div className="font-bold text-slate-700 dark:text-slate-200 text-[11px]">
                {currentValues.inProgress}
              </div>
              <div className="text-[9px] text-slate-400 mt-0.5">Completed: <span className="font-bold text-slate-700 dark:text-slate-200">{currentValues.completed}</span></div>
            </div>
            <div>
              <div className="text-[9px] text-slate-400">Net Margin</div>
              <div className="font-bold text-emerald-600 dark:text-emerald-400 mt-0.5 text-[11px]">
                {currentValues.profitPct}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ═══════════════════════════════════════════════════════════════════════
          ROW 3: FOUR SPLINE AREA CHART CARDS (2x2 GRID MATCHING TEMPLATE)
      ════════════════════════════════════════════════════════════════════════ */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* CHART 1: Deliveries */}
        <ChartCard
          title="Deliveries"
          chartKey="deliveries"
          data={chartDatasets.deliveries}
          mode={chartMode.deliveries}
          timelineDates={timelineDates}
          dateRange={dateRange}
          onToggleMode={(mode) =>
            setChartMode((prev) => ({ ...prev, deliveries: mode }))
          }
          getCoordinates={getCoordinates}
          buildSplinePath={buildSplinePath}
          buildAreaPath={buildAreaPath}
          hoveredPoint={hoveredPoint}
          setHoveredPoint={setHoveredPoint}
        />

        {/* CHART 2: Orders */}
        <ChartCard
          title="Orders"
          chartKey="orders"
          data={chartDatasets.orders}
          mode={chartMode.orders}
          timelineDates={timelineDates}
          dateRange={dateRange}
          onToggleMode={(mode) =>
            setChartMode((prev) => ({ ...prev, orders: mode }))
          }
          getCoordinates={getCoordinates}
          buildSplinePath={buildSplinePath}
          buildAreaPath={buildAreaPath}
          hoveredPoint={hoveredPoint}
          setHoveredPoint={setHoveredPoint}
        />

        {/* CHART 3: Live sales */}
        <ChartCard
          title="Live sales"
          chartKey="liveSales"
          data={chartDatasets.liveSales}
          mode={chartMode.liveSales}
          timelineDates={timelineDates}
          dateRange={dateRange}
          onToggleMode={(mode) =>
            setChartMode((prev) => ({ ...prev, liveSales: mode }))
          }
          getCoordinates={getCoordinates}
          buildSplinePath={buildSplinePath}
          buildAreaPath={buildAreaPath}
          hoveredPoint={hoveredPoint}
          setHoveredPoint={setHoveredPoint}
        />

        {/* CHART 4: Orders / Dishes */}
        <ChartCard
          title="Orders"
          chartKey="trends"
          data={chartDatasets.trends}
          mode={chartMode.trends}
          timelineDates={timelineDates}
          dateRange={dateRange}
          onToggleMode={(mode) =>
            setChartMode((prev) => ({ ...prev, trends: mode }))
          }
          getCoordinates={getCoordinates}
          buildSplinePath={buildSplinePath}
          buildAreaPath={buildAreaPath}
          hoveredPoint={hoveredPoint}
          setHoveredPoint={setHoveredPoint}
        />
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// REUSABLE SPLINE CHART CARD COMPONENT
// ─────────────────────────────────────────────────────────────────────────────
interface ChartCardProps {
  title: string;
  chartKey: string;
  data: any;
  mode: "chart" | "list";
  timelineDates: string[];
  dateRange: DateRangeFilter;
  onToggleMode: (mode: "chart" | "list") => void;
  getCoordinates: (values: number[]) => { x: number; y: number; val: number }[];
  buildSplinePath: (coords: { x: number; y: number }[]) => string;
  buildAreaPath: (coords: { x: number; y: number }[]) => string;
  hoveredPoint: { chart: string; index: number } | null;
  setHoveredPoint: (val: { chart: string; index: number } | null) => void;
}

function ChartCard({
  title,
  chartKey,
  data,
  mode,
  timelineDates,
  dateRange,
  onToggleMode,
  getCoordinates,
  buildSplinePath,
  buildAreaPath,
  hoveredPoint,
  setHoveredPoint,
}: ChartCardProps) {
  const Icon = data.icon;
  const v1Coords = getCoordinates(data.venue1);
  const v2Coords = getCoordinates(data.venue2);

  const splinePath1 = buildSplinePath(v1Coords);
  const areaPath1 = buildAreaPath(v1Coords);
  const splinePath2 = buildSplinePath(v2Coords);

  return (
    <div className="bg-white dark:bg-slate-900 rounded-3xl p-4 border border-slate-200/80 dark:border-slate-800 shadow-xs flex flex-col justify-between transition-all duration-300">
      {/* Header Row */}
      <div className="flex items-center justify-between gap-3 mb-1.5">
        <div className="flex items-center gap-2.5">
          <div className={`w-8 h-8 rounded-full ${data.iconBg} flex items-center justify-center shrink-0`}>
            <Icon className="w-4 h-4" />
          </div>
          <div className="flex items-center gap-2">
            <h3 className="text-sm font-black text-slate-900 dark:text-white tracking-tight">
              {title}
            </h3>
            {dateRange === "today" ? (
              <span className="inline-flex items-center gap-1 text-[9px] font-black uppercase tracking-wider text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/60 px-2 py-0.5 rounded-full border border-emerald-200/80 dark:border-emerald-800/60">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                Live
              </span>
            ) : dateRange === "week" ? (
              <span className="inline-flex items-center gap-1 text-[9px] font-bold text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-950/60 px-2 py-0.5 rounded-full border border-blue-200/80 dark:border-blue-800/60">
                This Week
              </span>
            ) : dateRange === "month" ? (
              <span className="inline-flex items-center gap-1 text-[9px] font-bold text-purple-600 dark:text-purple-400 bg-purple-50 dark:bg-purple-950/60 px-2 py-0.5 rounded-full border border-purple-200/80 dark:border-purple-800/60">
                This Month
              </span>
            ) : (
              <span className="inline-flex items-center gap-1 text-[9px] font-black uppercase tracking-wider text-emerald-700 dark:text-emerald-300 bg-emerald-100/70 dark:bg-emerald-950/80 px-2 py-0.5 rounded-full border border-emerald-300/80 dark:border-emerald-700/60">
                This Year (2026)
              </span>
            )}
          </div>
        </div>

        {/* Toggle Switch Buttons: Chart vs List (from template) */}
        <div className="flex items-center bg-slate-100 dark:bg-slate-800 p-0.5 rounded-lg border border-slate-200 dark:border-slate-700">
          <button
            type="button"
            onClick={() => onToggleMode("chart")}
            className={`p-1.5 rounded-md transition-all cursor-pointer ${
              mode === "chart"
                ? "bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-xs"
                : "text-slate-400 hover:text-slate-700 dark:hover:text-slate-200"
            }`}
            title="Chart View"
          >
            <Activity className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={() => onToggleMode("list")}
            className={`p-1.5 rounded-md transition-all cursor-pointer ${
              mode === "list"
                ? "bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-xs"
                : "text-slate-400 hover:text-slate-700 dark:hover:text-slate-200"
            }`}
            title="List View"
          >
            <List className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Main Body: Either Spline Area Chart or List View */}
      {mode === "chart" ? (
        <div className="relative w-full overflow-hidden select-none">
          <svg
            viewBox="0 0 500 180"
            className="w-full h-36 sm:h-44 overflow-visible"
          >
            <defs>
              <linearGradient id={data.gradientId} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={data.color} stopOpacity="0.28" />
                <stop offset="70%" stopColor={data.color} stopOpacity="0.06" />
                <stop offset="100%" stopColor={data.color} stopOpacity="0.00" />
              </linearGradient>
            </defs>

            {/* Subtle Horizontal Grid lines & Y scale labels */}
            {[3, 2, 1].map((scale) => {
              const y = 25 + 115 - (scale / 3.0) * 115;
              return (
                <g key={scale}>
                  <line
                    x1="35"
                    y1={y}
                    x2="480"
                    y2={y}
                    stroke="currentColor"
                    strokeOpacity="0.06"
                    strokeDasharray="3 3"
                    className="text-slate-900 dark:text-slate-100"
                  />
                  <text
                    x="25"
                    y={y + 3}
                    textAnchor="end"
                    className="text-[10px] font-semibold fill-slate-300 dark:fill-slate-600"
                  >
                    {scale}
                  </text>
                </g>
              );
            })}

            {/* Vertical grid lines at date points */}
            {timelineDates.map((date: string, idx: number) => {
              const x = 40 + (idx / Math.max(1, timelineDates.length - 1)) * 430;
              return (
                <g key={`${date}-${idx}`}>
                  <line
                    x1={x}
                    y1="25"
                    x2={x}
                    y2="140"
                    stroke="currentColor"
                    strokeOpacity="0.06"
                    className="text-slate-900 dark:text-slate-100"
                  />
                  <text
                    x={x}
                    y="160"
                    textAnchor="middle"
                    className="text-[10px] font-bold fill-slate-400 dark:fill-slate-500 transition-all duration-500"
                  >
                    {date}
                  </text>
                </g>
              );
            })}

            {/* Curve 2: Venue 2 (Subtle gray comparison line from template) */}
            <path
              d={splinePath2}
              fill="none"
              stroke="#94a3b8"
              strokeWidth="1.6"
              strokeOpacity="0.45"
              className="transition-all duration-700 ease-in-out"
            />

            {/* Curve 1: Venue 1 (Gradient Filled Area) */}
            <path
              d={areaPath1}
              fill={`url(#${data.gradientId})`}
              className="transition-all duration-700 ease-in-out"
            />

            {/* Curve 1: Primary Colored Spline Path */}
            <path
              d={splinePath1}
              fill="none"
              stroke={data.color}
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="transition-all duration-700 ease-in-out"
            />

            {/* Interactive Dots on Primary Spline Path */}
            {v1Coords.map((coord, idx) => {
              const isHovered =
                hoveredPoint?.chart === chartKey && hoveredPoint?.index === idx;
              return (
                <g key={idx}>
                  <circle
                    cx={coord.x}
                    cy={coord.y}
                    r={isHovered ? 5.5 : 3.5}
                    fill={data.color}
                    className="cursor-pointer transition-all duration-700 ease-in-out"
                    onMouseEnter={() =>
                      setHoveredPoint({ chart: chartKey, index: idx })
                    }
                    onMouseLeave={() => setHoveredPoint(null)}
                  />
                  {isHovered && (
                    <circle
                      cx={coord.x}
                      cy={coord.y}
                      r="9"
                      fill={data.color}
                      fillOpacity="0.2"
                      className="animate-pulse"
                    />
                  )}
                </g>
              );
            })}
          </svg>

          {/* Hover Tooltip display */}
          {hoveredPoint && hoveredPoint.chart === chartKey && (
            <div className="absolute top-2 right-4 bg-slate-900 text-white text-[11px] font-bold px-2.5 py-1 rounded-xl shadow-lg flex items-center gap-2 pointer-events-none z-20">
              <span className="w-2 h-2 rounded-full" style={{ backgroundColor: data.color }} />
              <span>{timelineDates[hoveredPoint.index]}:</span>
              <span className="text-emerald-400 font-mono">{data.venue1[hoveredPoint.index]}k</span>
            </div>
          )}

          {/* Legend row at bottom (from template: ● Venue 1   ● Venue 2) */}
          <div className="flex items-center gap-5 mt-2 pl-4 text-xs font-semibold text-slate-500 dark:text-slate-400">
            <div className="flex items-center gap-2">
              <span
                className="w-2.5 h-2.5 rounded-full"
                style={{ backgroundColor: data.color }}
              />
              <span>Venue 1 (Primary)</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-slate-400 opacity-60" />
              <span>Venue 2 (Baseline)</span>
            </div>
          </div>
        </div>
      ) : (
        /* List Mode: Detailed real operational data */
        <div className="mt-2 space-y-2.5 min-h-[140px] flex flex-col justify-center">
          {data.listData.map((row: any, i: number) => (
            <div
              key={i}
              className="flex items-center justify-between p-2 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800 text-xs hover:bg-slate-100/80 transition-colors"
            >
              <div className="flex items-center gap-2.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                <div>
                  <div className="font-bold text-slate-800 dark:text-slate-200 text-[11px]">
                    {row.label}
                  </div>
                  <div className="text-[9px] text-slate-400">
                    {row.time} · {row.count}
                  </div>
                </div>
              </div>
              <div className="text-right">
                <div className="font-black text-slate-900 dark:text-white text-[11px]">
                  {row.amount}
                </div>
                <span className="text-[8px] font-bold px-1.5 py-0.2 rounded-md bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">
                  {row.status}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
