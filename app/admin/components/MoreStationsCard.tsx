"use client";

import React, { useState } from "react";
import { ArrowRight, TrendingUp } from "lucide-react";
import { DateRangeFilter } from "./AdminStatCards";
import { useLanguage } from "../../context/LanguageContext";

export interface DailySaleItem {
  day: string;
  shortDay: string;
  sales: number;
  orders: number;
  isToday?: boolean;
}

const TODAY_HOURLY_SALES: DailySaleItem[] = [
  { day: "08:00 - 10:00", shortDay: "08:00", sales: 340, orders: 4 },
  { day: "10:00 - 12:00", shortDay: "10:00", sales: 520, orders: 5 },
  { day: "12:00 - 14:00 (Lunch Rush)", shortDay: "12:00", sales: 940, orders: 9 },
  { day: "14:00 - 16:00", shortDay: "14:00", sales: 480, orders: 5 },
  { day: "16:00 - 18:00", shortDay: "16:00", sales: 420, orders: 4 },
  { day: "18:00 - 20:00 (Dinner Rush)", shortDay: "18:00", sales: 860, orders: 8 },
  { day: "20:00 - Closing (Live)", shortDay: "20:00", sales: 282, orders: 3, isToday: true },
];

const WEEK_DAILY_SALES: DailySaleItem[] = [
  { day: "Monday", shortDay: "Mon", sales: 2840, orders: 22 },
  { day: "Tuesday", shortDay: "Tue", sales: 3150, orders: 25 },
  { day: "Wednesday", shortDay: "Wed", sales: 2920, orders: 23 },
  { day: "Thursday", shortDay: "Thu", sales: 3480, orders: 27 },
  { day: "Friday", shortDay: "Fri", sales: 4210, orders: 32 },
  { day: "Saturday", shortDay: "Sat", sales: 4650, orders: 36 },
  { day: "Sunday (Today)", shortDay: "Sun", sales: 3842, orders: 28, isToday: true },
];

const MONTH_WEEKLY_SALES: DailySaleItem[] = [
  { day: "Week 1 (01 - 07)", shortDay: "W1", sales: 21400, orders: 172 },
  { day: "Week 2 (08 - 14)", shortDay: "W2", sales: 23150, orders: 184 },
  { day: "Week 3 (15 - 21)", shortDay: "W3", sales: 22800, orders: 179 },
  { day: "Week 4 (22 - 28)", shortDay: "W4", sales: 26400, orders: 210 },
  { day: "Week 5 (Current)", shortDay: "W5", sales: 17326, orders: 138, isToday: true },
];

const YEAR_BIMONTHLY_SALES: DailySaleItem[] = [
  { day: "Jan - Feb 2026", shortDay: "Jan-Feb", sales: 112000, orders: 1940 },
  { day: "Mar - Apr 2026", shortDay: "Mar-Apr", sales: 128500, orders: 2210 },
  { day: "May - Jun 2026", shortDay: "May-Jun", sales: 142000, orders: 2480 },
  { day: "Jul - Aug 2026", shortDay: "Jul-Aug", sales: 138400, orders: 2390 },
  { day: "Sep - Oct 2026", shortDay: "Sep-Oct", sales: 154600, orders: 2670 },
  { day: "Nov - Dec 2026 (Projected)", shortDay: "Nov-Dec", sales: 167000, orders: 2890, isToday: true },
];

interface MoreStationsCardProps {
  todaysOrders?: number;
  completedOrders?: number;
  pendingOrders?: number;
  dateRange?: DateRangeFilter;
  onViewStation?: () => void;
  onViewAnalytics?: () => void;
}

export default function MoreStationsCard({
  todaysOrders = 28,
  completedOrders = 24,
  pendingOrders = 2,
  dateRange = "today",
  onViewStation,
  onViewAnalytics,
}: MoreStationsCardProps) {
  const { isKhmer } = useLanguage();
  const [hoveredDay, setHoveredDay] = useState<DailySaleItem | null>(null);

  // Pick dataset according to dateRange
  const activeDataset: DailySaleItem[] =
    dateRange === "today"
      ? TODAY_HOURLY_SALES
      : dateRange === "week"
      ? WEEK_DAILY_SALES
      : dateRange === "month"
      ? MONTH_WEEKLY_SALES
      : YEAR_BIMONTHLY_SALES;

  const currentItem = activeDataset.find((d) => d.isToday) || activeDataset[activeDataset.length - 1];
  const totalSales = activeDataset.reduce((acc, d) => acc + d.sales, 0);
  const averageSales = Math.round(totalSales / activeDataset.length);
  const maxSale = Math.max(...activeDataset.map((d) => d.sales));

  // Range metadata
  const rangeMeta = {
    today: {
      title: isKhmer ? "លទ្ធផលការលក់ប្រចាំថ្ងៃ" : "Result Sales Every Day",
      badge: isKhmer ? "ផ្ទាល់តាមម៉ោង" : "Live Hourly",
      mainAmount: `$${totalSales.toLocaleString()}`,
      trend: "+18.4%",
      goal: isKhmer ? "គោលដៅ៖ $4,200 (91%)" : "Goal: $4,200 (91%)",
      b1Val: `$${totalSales.toLocaleString()}`,
      b1Lbl: isKhmer ? "ការលក់ថ្ងៃនេះ" : "Today Sales",
      b2Val: `$${maxSale.toLocaleString()}`,
      b2Lbl: isKhmer ? "ម៉ោងលក់ដាច់បំផុត" : "Peak Hour",
      b3Val: `$${averageSales.toLocaleString()}`,
      b3Lbl: isKhmer ? "មធ្យមក្នុង១ម៉ោង" : "Hourly Avg",
    },
    week: {
      title: isKhmer ? "លទ្ធផលការលក់សប្តាហ៍នេះ" : "Result Sales This Week",
      badge: isKhmer ? "សរុប ៧ ថ្ងៃ" : "7-Day Total",
      mainAmount: `$${totalSales.toLocaleString()}`,
      trend: "+14.2%",
      goal: isKhmer ? "គោលដៅ៖ $28,000 (89%)" : "Goal: $28,000 (89%)",
      b1Val: `$${(totalSales / 1000).toFixed(1)}k`,
      b1Lbl: isKhmer ? "ការលក់សប្តាហ៍នេះ" : "Week Sales",
      b2Val: `$${(maxSale / 1000).toFixed(1)}k`,
      b2Lbl: isKhmer ? "ថ្ងៃលក់ដាច់បំផុត" : "Best Day",
      b3Val: `$${averageSales.toLocaleString()}`,
      b3Lbl: isKhmer ? "មធ្យមប្រចាំថ្ងៃ" : "Daily Avg",
    },
    month: {
      title: isKhmer ? "លទ្ធផលការលក់ខែនេះ" : "Result Sales This Month",
      badge: isKhmer ? "សរុប ៣០ ថ្ងៃ" : "30-Day Sprint",
      mainAmount: `$${totalSales.toLocaleString()}`,
      trend: "+21.5%",
      goal: isKhmer ? "គោលដៅ៖ $120,000 (93%)" : "Goal: $120,000 (93%)",
      b1Val: `$${(totalSales / 1000).toFixed(1)}k`,
      b1Lbl: isKhmer ? "ការលក់ខែនេះ" : "Month Sales",
      b2Val: `$${(maxSale / 1000).toFixed(1)}k`,
      b2Lbl: isKhmer ? "សប្តាហ៍ល្អបំផុត" : "Best Week",
      b3Val: `$${(averageSales / 1000).toFixed(1)}k`,
      b3Lbl: isKhmer ? "មធ្យមប្រចាំសប្តាហ៍" : "Weekly Avg",
    },
    year: {
      title: isKhmer ? "លទ្ធផលការលក់ឆ្នាំនេះ (2026)" : "Result Sales This Year (2026)",
      badge: isKhmer ? "ប្រចាំឆ្នាំ 2026" : "Annual 2026",
      mainAmount: `$${totalSales.toLocaleString()}`,
      trend: "+24.8%",
      goal: isKhmer ? "គោលដៅ៖ $1,000,000 (84%)" : "Goal: $1,000,000 (84%)",
      b1Val: `$${(totalSales / 1000).toFixed(1)}k`,
      b1Lbl: isKhmer ? "ការលក់ប្រចាំឆ្នាំ" : "Year Sales",
      b2Val: `$${(maxSale / 1000).toFixed(1)}k`,
      b2Lbl: isKhmer ? "រយៈពេលខ្ពស់បំផុត" : "Peak Period",
      b3Val: `$${(averageSales / 1000).toFixed(1)}k`,
      b3Lbl: isKhmer ? "មធ្យម ២ ខែម្តង" : "Bi-Month Avg",
    },
  }[dateRange];

  const handleNavigate = () => {
    if (onViewAnalytics) onViewAnalytics();
    else if (onViewStation) onViewStation();
  };

  return (
    <div className="bg-white dark:bg-slate-900 rounded-2xl p-3.5 sm:p-4 border border-slate-200/80 dark:border-slate-800 shadow-xs flex flex-col justify-between hover:shadow-md transition-all duration-300">
      {/* Top Header */}
      <div>
        <div className="flex items-center justify-between">
          <button
            onClick={handleNavigate}
            className="flex items-center gap-1.5 text-sm font-bold text-slate-900 dark:text-white hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors cursor-pointer group"
          >
            <span className="tracking-tight">{rangeMeta.title}</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform text-emerald-600" />
          </button>

          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 border border-emerald-200 dark:border-emerald-800 transition-all">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
            {rangeMeta.badge}
          </span>
        </div>

        <p className="text-[11px] text-slate-400 dark:text-slate-500 mt-1">
          {isKhmer ? "ប្រសិទ្ធភាពចំណូល និងការវិភាគតាមពេលវេលា" : "Revenue performance & timeline breakdown."}
        </p>

        {/* Current Range Sales Callout & Target */}
        <div className="mt-3 flex items-baseline justify-between">
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-black text-slate-900 dark:text-white tracking-tight transition-all duration-300">
              {rangeMeta.mainAmount}
            </span>
            <span className="text-[11px] font-bold text-emerald-600 dark:text-emerald-400 flex items-center gap-0.5">
              <TrendingUp className="w-3 h-3" />
              {rangeMeta.trend}
            </span>
          </div>

          <span className="text-[10px] font-semibold text-slate-400">
            {hoveredDay ? (
              <span className="text-emerald-600 font-bold">
                {hoveredDay.day}: ${hoveredDay.sales.toLocaleString()} ({hoveredDay.orders} orders)
              </span>
            ) : (
              rangeMeta.goal
            )}
          </span>
        </div>
      </div>

      {/* Dynamic Sales Result Micro Bars */}
      <div className="my-3 pt-1">
        <div className="flex items-end justify-between gap-1.5 h-16 px-1">
          {activeDataset.map((item) => {
            const heightPercent = Math.max(14, Math.round((item.sales / maxSale) * 100));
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
                    className={`w-full rounded-md transition-all duration-500 ease-out ${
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
        {/* Box 1 */}
        <div className="bg-[#05a363] hover:bg-emerald-700 transition-all rounded-xl p-3 text-center text-white flex flex-col justify-center items-center shadow-xs select-none">
          <div className="text-xl font-black tracking-tight leading-none transition-all duration-300">
            {rangeMeta.b1Val}
          </div>
          <span className="text-[10px] font-semibold text-emerald-100 mt-1.5 leading-tight">
            {rangeMeta.b1Lbl}
          </span>
        </div>

        {/* Box 2 */}
        <div className="bg-[#05a363] hover:bg-emerald-700 transition-all rounded-xl p-3 text-center text-white flex flex-col justify-center items-center shadow-xs select-none">
          <div className="text-xl font-black tracking-tight leading-none transition-all duration-300">
            {rangeMeta.b2Val}
          </div>
          <span className="text-[10px] font-semibold text-emerald-100 mt-1.5 leading-tight">
            {rangeMeta.b2Lbl}
          </span>
        </div>

        {/* Box 3 */}
        <div className="bg-[#05a363] hover:bg-emerald-700 transition-all rounded-xl p-3 text-center text-white flex flex-col justify-center items-center shadow-xs select-none">
          <div className="text-xl font-black tracking-tight leading-none transition-all duration-300">
            {rangeMeta.b3Val}
          </div>
          <span className="text-[10px] font-semibold text-emerald-100 mt-1.5 leading-tight">
            {rangeMeta.b3Lbl}
          </span>
        </div>
      </div>
    </div>
  );
}
