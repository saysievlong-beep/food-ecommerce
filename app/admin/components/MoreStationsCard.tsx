"use client";

import React, { useState } from "react";
import { ArrowRight, TrendingUp, DollarSign, Calendar, Sparkles } from "lucide-react";

interface DailySaleItem {
  day: string;
  shortDay: string;
  sales: number;
  orders: number;
  isToday?: boolean;
}

const DEFAULT_DAILY_SALES: DailySaleItem[] = [
  { day: "Monday", shortDay: "Mon", sales: 2840, orders: 22 },
  { day: "Tuesday", shortDay: "Tue", sales: 3150, orders: 25 },
  { day: "Wednesday", shortDay: "Wed", sales: 2920, orders: 23 },
  { day: "Thursday", shortDay: "Thu", sales: 3480, orders: 27 },
  { day: "Friday", shortDay: "Fri", sales: 4210, orders: 32 },
  { day: "Saturday", shortDay: "Sat", sales: 4650, orders: 36 },
  { day: "Sunday (Today)", shortDay: "Sun", sales: 3842, orders: 28, isToday: true },
];

interface MoreStationsCardProps {
  todaysOrders?: number;
  completedOrders?: number;
  pendingOrders?: number;
  onViewStation?: () => void;
  onViewAnalytics?: () => void;
}

export default function MoreStationsCard({
  todaysOrders = 28,
  completedOrders = 24,
  pendingOrders = 2,
  onViewStation,
  onViewAnalytics,
}: MoreStationsCardProps) {
  const [hoveredDay, setHoveredDay] = useState<DailySaleItem | null>(null);

  // Daily sales metrics
  const todayItem = DEFAULT_DAILY_SALES.find((d) => d.isToday) || DEFAULT_DAILY_SALES[6];
  const totalWeekSales = DEFAULT_DAILY_SALES.reduce((acc, d) => acc + d.sales, 0);
  const dailyAverageSales = Math.round(totalWeekSales / DEFAULT_DAILY_SALES.length);
  const maxSale = Math.max(...DEFAULT_DAILY_SALES.map((d) => d.sales));

  const handleNavigate = () => {
    if (onViewAnalytics) onViewAnalytics();
    else if (onViewStation) onViewStation();
  };

  return (
    <div className="bg-white dark:bg-slate-900 rounded-2xl p-5 border border-slate-200/80 dark:border-slate-800 shadow-xs flex flex-col justify-between hover:shadow-md transition-all duration-200">
      {/* Top Header */}
      <div>
        <div className="flex items-center justify-between">
          <button
            onClick={handleNavigate}
            className="flex items-center gap-1.5 text-sm font-bold text-slate-900 dark:text-white hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors cursor-pointer group"
          >
            <span className="tracking-tight">Result Sales Every Day</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform text-emerald-600" />
          </button>

          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 border border-emerald-200 dark:border-emerald-800">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
            Live Daily
          </span>
        </div>

        <p className="text-[11px] text-slate-400 dark:text-slate-500 mt-1">
          Revenue performance &amp; daily goal breakdown.
        </p>

        {/* Today's Sales Callout & Target */}
        <div className="mt-3 flex items-baseline justify-between">
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-black text-slate-900 dark:text-white tracking-tight">
              ${todayItem.sales.toLocaleString()}
            </span>
            <span className="text-[11px] font-bold text-emerald-600 dark:text-emerald-400 flex items-center gap-0.5">
              <TrendingUp className="w-3 h-3" />
              +18.4%
            </span>
          </div>

          <span className="text-[10px] font-semibold text-slate-400">
            {hoveredDay ? (
              <span className="text-emerald-600 font-bold">
                {hoveredDay.day}: ${hoveredDay.sales.toLocaleString()}
              </span>
            ) : (
              "Goal: $4,200 (91%)"
            )}
          </span>
        </div>
      </div>

      {/* 7-Day Sales Result Micro Bars */}
      <div className="my-3 pt-1">
        <div className="flex items-end justify-between gap-1.5 h-16 px-1">
          {DEFAULT_DAILY_SALES.map((item) => {
            const heightPercent = Math.round((item.sales / maxSale) * 100);
            const isHovered = hoveredDay?.shortDay === item.shortDay;

            return (
              <div
                key={item.shortDay}
                className="flex-1 flex flex-col items-center gap-1.5 group cursor-pointer"
                onMouseEnter={() => setHoveredDay(item)}
                onMouseLeave={() => setHoveredDay(null)}
              >
                {/* Bar */}
                <div className="w-full max-w-[28px] h-12 bg-slate-100 dark:bg-slate-800 rounded-lg flex items-end overflow-hidden p-0.5 relative">
                  <div
                    style={{ height: `${heightPercent}%` }}
                    className={`w-full rounded-md transition-all duration-300 ${
                      item.isToday
                        ? "bg-gradient-to-t from-emerald-600 to-teal-500 shadow-xs"
                        : isHovered
                        ? "bg-emerald-500"
                        : "bg-slate-300 dark:bg-slate-600"
                    }`}
                  />
                </div>

                {/* Day label */}
                <span
                  className={`text-[10px] font-bold transition-colors ${
                    item.isToday
                      ? "text-emerald-600 dark:text-emerald-400 font-black"
                      : "text-slate-400 dark:text-slate-500 group-hover:text-slate-700"
                  }`}
                >
                  {item.shortDay}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* 3 Solid Emerald Result Cards */}
      <div className="grid grid-cols-3 gap-2.5 mt-2">
        {/* Box 1: Today Sales */}
        <div className="bg-[#05a363] hover:bg-emerald-700 transition-all rounded-xl p-3 text-center text-white flex flex-col justify-center items-center shadow-xs select-none">
          <div className="text-xl font-black tracking-tight leading-none">
            ${todayItem.sales.toLocaleString()}
          </div>
          <span className="text-[10px] font-semibold text-emerald-100 mt-1.5 leading-tight">
            Today Sales
          </span>
        </div>

        {/* Box 2: 7-Day Total Sales */}
        <div className="bg-[#05a363] hover:bg-emerald-700 transition-all rounded-xl p-3 text-center text-white flex flex-col justify-center items-center shadow-xs select-none">
          <div className="text-xl font-black tracking-tight leading-none">
            ${(totalWeekSales / 1000).toFixed(1)}k
          </div>
          <span className="text-[10px] font-semibold text-emerald-100 mt-1.5 leading-tight">
            Week Sales
          </span>
        </div>

        {/* Box 3: Daily Average */}
        <div className="bg-[#05a363] hover:bg-emerald-700 transition-all rounded-xl p-3 text-center text-white flex flex-col justify-center items-center shadow-xs select-none">
          <div className="text-xl font-black tracking-tight leading-none">
            ${dailyAverageSales.toLocaleString()}
          </div>
          <span className="text-[10px] font-semibold text-emerald-100 mt-1.5 leading-tight">
            Daily Avg
          </span>
        </div>
      </div>
    </div>
  );
}
