"use client";

import React, { useState, useEffect } from "react";
import { ArrowUpRight, TrendingUp } from "lucide-react";

export type ChartTimeframe = "day" | "week" | "month" | "today";

interface RevenueChartCardProps {
  onNavigateReports?: () => void;
  initialTimeframe?: ChartTimeframe;
}

export default function RevenueChartCard({
  onNavigateReports,
  initialTimeframe = "day",
}: RevenueChartCardProps) {
  const [timeframe, setTimeframe] = useState<ChartTimeframe>(initialTimeframe);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  useEffect(() => {
    if (initialTimeframe) {
      setTimeframe(initialTimeframe);
    }
  }, [initialTimeframe]);

  const activeMode: "day" | "week" | "month" =
    timeframe === "today" ? "day" : (timeframe as "day" | "week" | "month");

  // Day data: 8 hourly windows (8 AM to 10 PM)
  const dayData = [
    { label: "08:00", value: "$180", orders: 4, solidHeight: "22%", bgHeight: "55%" },
    { label: "10:00", value: "$320", orders: 7, solidHeight: "38%", bgHeight: "65%" },
    { label: "12:00", value: "$680", orders: 15, solidHeight: "82%", bgHeight: "95%" },
    { label: "14:00", value: "$410", orders: 9, solidHeight: "50%", bgHeight: "75%" },
    { label: "16:00", value: "$290", orders: 6, solidHeight: "34%", bgHeight: "60%" },
    { label: "18:00", value: "$750", orders: 16, solidHeight: "90%", bgHeight: "98%" },
    { label: "20:00", value: "$820", orders: 18, solidHeight: "98%", bgHeight: "100%" },
    { label: "22:00", value: "$390", orders: 8, solidHeight: "46%", bgHeight: "70%" },
  ];

  // Week data: 7 days (Mon to Sun)
  const weekData = [
    { label: "Mon", value: "$2,150", orders: 38, solidHeight: "45%", bgHeight: "70%" },
    { label: "Tue", value: "$2,845", orders: 48, solidHeight: "60%", bgHeight: "80%" },
    { label: "Wed", value: "$2,420", orders: 42, solidHeight: "52%", bgHeight: "75%" },
    { label: "Thu", value: "$2,980", orders: 51, solidHeight: "64%", bgHeight: "85%" },
    { label: "Fri", value: "$3,650", orders: 62, solidHeight: "78%", bgHeight: "92%" },
    { label: "Sat", value: "$4,420", orders: 76, solidHeight: "95%", bgHeight: "100%" },
    { label: "Sun", value: "$3,185", orders: 55, solidHeight: "68%", bgHeight: "88%" },
  ];

  // Month data: 12 months (Jan to Dec)
  const monthData = [
    { label: "Jan", value: "$18.5k", orders: 320, solidHeight: "38%", bgHeight: "65%" },
    { label: "Feb", value: "$22.4k", orders: 390, solidHeight: "68%", bgHeight: "85%" },
    { label: "Mar", value: "$20.1k", orders: 360, solidHeight: "48%", bgHeight: "80%" },
    { label: "Apr", value: "$24.6k", orders: 430, solidHeight: "72%", bgHeight: "92%" },
    { label: "May", value: "$21.8k", orders: 385, solidHeight: "52%", bgHeight: "82%" },
    { label: "Jun", value: "$26.5k", orders: 460, solidHeight: "82%", bgHeight: "95%" },
    { label: "Jul", value: "$19.2k", orders: 340, solidHeight: "44%", bgHeight: "78%" },
    { label: "Aug", value: "$23.8k", orders: 415, solidHeight: "62%", bgHeight: "86%" },
    { label: "Sep", value: "$22.9k", orders: 405, solidHeight: "58%", bgHeight: "88%" },
    { label: "Oct", value: "$25.4k", orders: 450, solidHeight: "70%", bgHeight: "94%" },
    { label: "Nov", value: "$28.2k", orders: 490, solidHeight: "80%", bgHeight: "96%" },
    { label: "Dec", value: "$24.0k", orders: 420, solidHeight: "56%", bgHeight: "84%" },
  ];

  const currentDataset =
    activeMode === "day" ? dayData : activeMode === "week" ? weekData : monthData;

  const summary = {
    day: { total: "$2,845.50", sub: "Today's Gross Sales", peak: "Peak at 20:00 ($820)" },
    week: { total: "$18,650.00", sub: "This Week's Gross", peak: "Peak on Sat ($4,420)" },
    month: { total: "$78,420.00", sub: "This Month's Gross", peak: "Top month: Nov ($28.2k)" },
  }[activeMode];

  return (
    <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-xs flex flex-col justify-between relative group">
      {/* Top Header */}
      <div className="flex items-center justify-between gap-2">
        <div>
          <div className="flex items-center gap-2">
            <TrendingUp className="w-4 h-4 text-emerald-600" />
            <h3 className="text-sm font-bold text-gray-900 tracking-tight">
              Revenue Breakdown
            </h3>
          </div>
          <p className="text-[11px] text-gray-500 font-medium mt-0.5">
            {summary.sub} · <span className="text-emerald-600 font-bold">{summary.peak}</span>
          </p>
        </div>

        {/* Day / Week / Month Segmented Switcher */}
        <div className="flex items-center bg-gray-100 rounded-full p-0.5 text-[11px] font-semibold text-gray-500">
          <button
            type="button"
            onClick={() => setTimeframe("day")}
            className={`px-2.5 py-1 rounded-full transition-all cursor-pointer ${
              activeMode === "day"
                ? "bg-white text-emerald-700 shadow-xs font-bold"
                : "hover:text-gray-900"
            }`}
          >
            Day
          </button>
          <button
            type="button"
            onClick={() => setTimeframe("week")}
            className={`px-2.5 py-1 rounded-full transition-all cursor-pointer ${
              activeMode === "week"
                ? "bg-white text-emerald-700 shadow-xs font-bold"
                : "hover:text-gray-900"
            }`}
          >
            Week
          </button>
          <button
            type="button"
            onClick={() => setTimeframe("month")}
            className={`px-2.5 py-1 rounded-full transition-all cursor-pointer ${
              activeMode === "month"
                ? "bg-white text-emerald-700 shadow-xs font-bold"
                : "hover:text-gray-900"
            }`}
          >
            Month
          </button>
        </div>
      </div>

      {/* Revenue Stat Summary */}
      <div className="mt-3 flex items-baseline justify-between border-b border-gray-100 pb-2.5">
        <div>
          <span className="text-2xl font-black text-gray-900 tracking-tight font-mono">
            {summary.total}
          </span>
          <span className="text-xs text-emerald-600 font-bold ml-2">
            +14.2% Growth
          </span>
        </div>

        {onNavigateReports && (
          <button
            type="button"
            onClick={onNavigateReports}
            className="text-[11px] font-bold text-emerald-700 hover:text-emerald-800 flex items-center gap-1 transition-colors cursor-pointer"
          >
            <span>Full Report</span>
            <ArrowUpRight className="w-3 h-3" />
          </button>
        )}
      </div>

      {/* Bar Chart Area */}
      <div className="mt-4 flex items-end gap-2 h-44 relative">
        {/* Y-Axis Labels */}
        <div className="flex flex-col justify-between h-full text-[10px] text-gray-400 pb-5 pr-1 font-medium select-none font-mono">
          <span>{activeMode === "month" ? "$30k" : activeMode === "week" ? "$5k" : "$1,000"}</span>
          <span>{activeMode === "month" ? "$20k" : activeMode === "week" ? "$3k" : "$750"}</span>
          <span>{activeMode === "month" ? "$10k" : activeMode === "week" ? "$2k" : "$500"}</span>
          <span>{activeMode === "month" ? "$5k" : activeMode === "week" ? "$1k" : "$250"}</span>
          <span>$0</span>
        </div>

        {/* Dynamic Bars Grid */}
        <div className="flex-1 flex items-end justify-between gap-1 sm:gap-2 h-full pb-1">
          {currentDataset.map((d, i) => {
            const isHovered = hoveredIndex === i;
            return (
              <div
                key={i}
                onMouseEnter={() => setHoveredIndex(i)}
                onMouseLeave={() => setHoveredIndex(null)}
                className="flex-1 flex flex-col items-center h-full justify-end relative cursor-pointer group/bar"
              >
                {/* Floating Tooltip */}
                {isHovered && (
                  <div className="absolute -top-12 z-20 px-2 py-1 bg-slate-900 text-white text-[10px] rounded-lg shadow-xl whitespace-nowrap pointer-events-none animate-fadeIn">
                    <div className="font-bold">{d.value}</div>
                    <div className="text-slate-300 text-[9px]">{d.orders} orders</div>
                  </div>
                )}

                {/* Pillar Background & Solid Fill */}
                <div
                  style={{ height: d.bgHeight }}
                  className={`w-full max-w-[16px] rounded-t-sm flex flex-col justify-end transition-all ${
                    isHovered ? "bg-emerald-100" : "bg-[#EAFBF3]"
                  }`}
                >
                  <div
                    style={{ height: d.solidHeight }}
                    className={`w-full rounded-t-sm transition-all duration-200 ${
                      isHovered
                        ? "bg-emerald-500 shadow-md shadow-emerald-500/30 scale-y-105"
                        : "bg-[#05a363]"
                    }`}
                  />
                </div>

                {/* Bar X-Axis Label */}
                <span
                  className={`text-[10px] font-medium mt-1.5 transition-colors ${
                    isHovered ? "text-emerald-700 font-bold" : "text-gray-400"
                  }`}
                >
                  {d.label}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
