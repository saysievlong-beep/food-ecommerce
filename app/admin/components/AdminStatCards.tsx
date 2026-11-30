"use client";

import React from "react";
import {
  TrendingUp,
  Package,
  BarChart3,
  Users,
  ArrowUpRight,
  ArrowUp,
  ChevronRight,
} from "lucide-react";

export type DateRangeFilter = "today" | "week" | "month" | "year";

interface AdminStatCardsProps {
  dateRange?: DateRangeFilter;
  availableDishCount?: string;
  totalOrderCount?: string;
  totalSaleAmount?: string;
  totalProfitAmount?: string;
  onNavigateTab?: (tab: any) => void;
}

export default function AdminStatCards({
  dateRange = "today",
  onNavigateTab,
}: AdminStatCardsProps) {
  // Dynamic metrics adapting to the selected Date Range
  const metricsData = {
    today: {
      sales: {
        title: "Today's Sales",
        value: "$2,845.50",
        growth: "+14.2% vs yesterday",
        subtext: "Avg order ticket: $59.28",
      },
      orders: {
        title: "Today's Orders",
        value: "48 Orders",
        growth: "12 In Kitchen · 32 Completed",
        subtext: "Avg turnaround: 14 mins",
      },
      profit: {
        title: "Today's Profit",
        value: "$985.20",
        growth: "+16.5% · 34.6% Net Margin",
        subtext: "COGS food cost: 28.5%",
      },
      customers: {
        title: "Today's Customers",
        value: "36 Diners",
        growth: "14 New Guests · 22 Repeat",
        subtext: "Satisfaction score: 4.9★",
      },
    },
    week: {
      sales: {
        title: "This Week's Sales",
        value: "$18,650.00",
        growth: "+8.5% vs last week",
        subtext: "Daily average: $2,664.28",
      },
      orders: {
        title: "This Week's Orders",
        value: "324 Orders",
        growth: "96.2% On-time fulfillment",
        subtext: "Peak dining day: Saturday",
      },
      profit: {
        title: "This Week's Profit",
        value: "$6,480.00",
        growth: "+10.2% · 34.7% Margin",
        subtext: "Operating expenses in range",
      },
      customers: {
        title: "This Week's Customers",
        value: "215 Diners",
        growth: "68% Repeat diner rate",
        subtext: "Loyalty point redemption: 82",
      },
    },
    month: {
      sales: {
        title: "This Month's Sales",
        value: "$78,420.00",
        growth: "+12.0% vs last month",
        subtext: "On track for $85k target",
      },
      orders: {
        title: "This Month's Orders",
        value: "1,420 Orders",
        growth: "98.4% Fulfillment rate",
        subtext: "Only 4 cancellation refunds",
      },
      profit: {
        title: "This Month's Profit",
        value: "$27,150.00",
        growth: "+13.4% · 34.6% Margin",
        subtext: "Net profit after staff & lease",
      },
      customers: {
        title: "This Month's Customers",
        value: "890 Diners",
        growth: "72% Retention rate",
        subtext: "Dine-in: 54% · Delivery: 46%",
      },
    },
    year: {
      sales: {
        title: "This Year's Sales (2026)",
        value: "$842,500.00",
        growth: "+24.8% vs last year",
        subtext: "Annual goal: $1,000,000.00 (84%)",
      },
      orders: {
        title: "This Year's Orders",
        value: "14,800 Orders",
        growth: "99.1% Annual fulfillment",
        subtext: "Highest volume: Q4 holiday banquets",
      },
      profit: {
        title: "This Year's Profit",
        value: "$298,400.00",
        growth: "+22.4% · 35.4% Net Margin",
        subtext: "Full fiscal year audit verified",
      },
      customers: {
        title: "This Year's Customers",
        value: "8,920 Diners",
        growth: "76% Annual repeat diner rate",
        subtext: "5,400 VIP loyalty members",
      },
    },
  };

  const currentMetrics = metricsData[dateRange] || metricsData.today;

  const cards = [
    {
      tab: "reports",
      title: currentMetrics.sales.title,
      value: currentMetrics.sales.value,
      badge: currentMetrics.sales.growth,
      badgePrefixIcon: ArrowUp,
      icon: TrendingUp,
      iconBg: "bg-emerald-50 text-emerald-600",
      activeBorder: "group-hover:border-emerald-300",
      accentBar: "bg-emerald-500",
      badgeClass: "text-emerald-700 bg-emerald-50 border border-emerald-200/80 font-bold",
      hint: currentMetrics.sales.subtext,
      detailHint: "Open Sales Reports",
    },
    {
      tab: "orders",
      title: currentMetrics.orders.title,
      value: currentMetrics.orders.value,
      badge: currentMetrics.orders.growth,
      badgePrefixIcon: ArrowUpRight,
      icon: Package,
      iconBg: "bg-purple-50 text-purple-600",
      activeBorder: "group-hover:border-purple-300",
      accentBar: "bg-purple-500",
      badgeClass: "text-purple-700 bg-purple-50 border border-purple-200/80 font-bold",
      hint: currentMetrics.orders.subtext,
      detailHint: "Track Live Orders",
    },
    {
      tab: "reports",
      title: currentMetrics.profit.title,
      value: currentMetrics.profit.value,
      badge: currentMetrics.profit.growth,
      badgePrefixIcon: ArrowUp,
      icon: BarChart3,
      iconBg: "bg-blue-50 text-blue-600",
      activeBorder: "group-hover:border-blue-300",
      accentBar: "bg-blue-500",
      badgeClass: "text-blue-700 bg-blue-50 border border-blue-200/80 font-bold",
      hint: currentMetrics.profit.subtext,
      detailHint: "View Profit Analysis",
    },
    {
      tab: "customers",
      title: currentMetrics.customers.title,
      value: currentMetrics.customers.value,
      badge: currentMetrics.customers.growth,
      badgePrefixIcon: ArrowUp,
      icon: Users,
      iconBg: "bg-amber-50 text-amber-600",
      activeBorder: "group-hover:border-amber-300",
      accentBar: "bg-amber-500",
      badgeClass: "text-amber-800 bg-amber-50 border border-amber-200/80 font-bold",
      hint: currentMetrics.customers.subtext,
      detailHint: "Open Customer CRM",
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {cards.map((card, idx) => {
        const Icon = card.icon;
        const BadgeIcon = card.badgePrefixIcon;

        return (
          <div
            key={idx}
            role="button"
            tabIndex={0}
            onClick={() => {
              if (onNavigateTab) onNavigateTab(card.tab);
            }}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                if (onNavigateTab) onNavigateTab(card.tab);
              }
            }}
            className={`bg-white rounded-2xl p-4 sm:p-5 border border-slate-200/80 shadow-xs relative overflow-hidden group cursor-pointer select-none touch-manipulation hover:-translate-y-1 hover:shadow-lg active:scale-[0.98] active:brightness-95 transition-all duration-200 ${card.activeBorder}`}
            title={`Click card to open ${card.detailHint}`}
          >
            {/* Top row */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div
                  className={`w-9 h-9 rounded-xl ${card.iconBg} flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform shadow-2xs`}
                >
                  <Icon className="w-4 h-4" />
                </div>
                <span className="text-xs font-bold text-slate-500 tracking-tight">
                  {card.title}
                </span>
              </div>

              <div className="w-6 h-6 rounded-lg bg-slate-50 group-hover:bg-slate-100 flex items-center justify-center text-slate-400 group-hover:text-slate-700 transition-colors">
                <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
              </div>
            </div>

            {/* Value */}
            <div className="mt-3">
              <span className="text-2xl font-black text-slate-900 tracking-tight">
                {card.value}
              </span>
            </div>

            {/* Subtext / Growth Badge */}
            <div className="mt-2.5 space-y-1.5">
              <div className="flex items-center justify-between">
                <span
                  className={`text-[10px] px-2 py-0.5 rounded-full inline-flex items-center gap-1 ${card.badgeClass}`}
                >
                  {BadgeIcon && <BadgeIcon className="w-2.5 h-2.5 stroke-[2.5]" />}
                  <span>{card.badge}</span>
                </span>
                <span className="text-[10px] font-bold text-emerald-600 opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-0.5">
                  <span>Details</span>
                  <span>&rarr;</span>
                </span>
              </div>
              <p className="text-[11px] text-slate-400 font-medium truncate">
                {card.hint}
              </p>
            </div>

            {/* Bottom accent color indicator */}
            <div
              className={`absolute bottom-0 left-0 right-0 h-1 ${card.accentBar} scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-200`}
            />
          </div>
        );
      })}
    </div>
  );
}
