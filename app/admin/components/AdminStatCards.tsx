"use client";

import React from "react";
import {
  UtensilsCrossed,
  Package,
  TrendingUp,
  BarChart3,
  ArrowUpRight,
  ArrowUp,
  ChevronRight,
} from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";

interface AdminStatCardsProps {
  availableDishCount?: string;
  totalOrderCount?: string;
  totalSaleAmount?: string;
  totalProfitAmount?: string;
  onNavigateTab?: (tab: any) => void;
}

export default function AdminStatCards({
  availableDishCount = "150",
  totalOrderCount = "11,000",
  totalSaleAmount = "$277,000",
  totalProfitAmount = "$35,000",
  onNavigateTab,
}: AdminStatCardsProps) {
  const { t } = useLanguage();

  // Normalize formatting
  const formattedDishCount = availableDishCount.replace(/\.00$/, "");
  const formattedSaleAmount = totalSaleAmount.startsWith("$")
    ? totalSaleAmount
    : `$${totalSaleAmount.replace("2,77000", "277,000")}`;
  const formattedProfitAmount = totalProfitAmount.startsWith("$")
    ? totalProfitAmount
    : `$${totalProfitAmount}`;

  const cards = [
    {
      tab: "dishes",
      title: t("admin.available_dish", "Available Dish"),
      value: formattedDishCount,
      badge: "+24 New Added",
      badgeType: "pill",
      icon: UtensilsCrossed,
      iconBg: "bg-orange-50 text-orange-600",
      activeBorder: "group-hover:border-orange-300",
      accentBar: "bg-orange-500",
      badgeClass: "bg-emerald-50 text-emerald-700 border border-emerald-200/80 font-bold",
      hint: "Manage active restaurant menu",
    },
    {
      tab: "orders",
      title: t("admin.total_order", "Total Order"),
      value: totalOrderCount,
      badge: "60% Completed",
      badgePrefixIcon: ArrowUpRight,
      badgeType: "text",
      icon: Package,
      iconBg: "bg-purple-50 text-purple-600",
      activeBorder: "group-hover:border-purple-300",
      accentBar: "bg-purple-500",
      badgeClass: "text-emerald-600 font-bold",
      hint: "Track live dining & delivery orders",
    },
    {
      tab: "analytics",
      title: t("admin.total_sale", "Total Sale"),
      value: formattedSaleAmount,
      badge: "7.8% Growth",
      badgePrefixIcon: ArrowUp,
      badgeType: "text",
      icon: TrendingUp,
      iconBg: "bg-blue-50 text-blue-600",
      activeBorder: "group-hover:border-blue-300",
      accentBar: "bg-blue-500",
      badgeClass: "text-emerald-600 font-bold",
      hint: "Explore revenue analytics & trends",
    },
    {
      tab: "reports",
      title: t("admin.total_profit", "Total Profit"),
      value: formattedProfitAmount,
      badge: "4.8% Increase",
      badgePrefixIcon: ArrowUp,
      badgeType: "text",
      icon: BarChart3,
      iconBg: "bg-emerald-50 text-emerald-600",
      activeBorder: "group-hover:border-emerald-300",
      accentBar: "bg-emerald-500",
      badgeClass: "text-emerald-600 font-bold",
      hint: "Inspect detailed financial reports",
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
            title={`Click to open ${card.title}`}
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

            {/* Subtext / Badge */}
            <div className="mt-2 flex items-center justify-between">
              {card.badgeType === "pill" ? (
                <span
                  className={`text-[10px] px-2 py-0.5 rounded-full inline-flex items-center ${card.badgeClass}`}
                >
                  {card.badge}
                </span>
              ) : (
                <span
                  className={`text-[11px] inline-flex items-center gap-1 ${card.badgeClass}`}
                >
                  {BadgeIcon && <BadgeIcon className="w-3 h-3 stroke-[2.5]" />}
                  {card.badge}
                </span>
              )}

              <span className="text-[10px] text-slate-400 font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                View &rarr;
              </span>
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
