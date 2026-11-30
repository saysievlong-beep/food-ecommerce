"use client";

import React from "react";
import {
  UtensilsCrossed,
  Package,
  TrendingUp,
  BarChart3,
  ChevronDown,
  ArrowUpRight,
  ArrowUp,
} from "lucide-react";

export default function StatCards() {
  const cards = [
    {
      title: "Available Dish",
      value: "150.00",
      badge: "+ 24 New Add",
      badgeType: "pill",
      icon: UtensilsCrossed,
      iconBg: "bg-[#FDECE7]",
      iconColor: "text-[#E85B42]",
      badgeClass: "bg-[#EAFBF3] text-[#10B981] font-semibold",
    },
    {
      title: "Total Order",
      value: "11,000",
      badge: "60% Done",
      badgePrefixIcon: ArrowUpRight,
      badgeType: "text",
      icon: Package,
      iconBg: "bg-[#EDE9FE]",
      iconColor: "text-[#8B5CF6]",
      badgeClass: "text-[#10B981] font-semibold",
    },
    {
      title: "Total Sale",
      value: "2,77000",
      badge: "7.8% Growth",
      badgePrefixIcon: ArrowUp,
      badgeType: "text",
      icon: TrendingUp,
      iconBg: "bg-[#EFF6FF]",
      iconColor: "text-[#3B82F6]",
      badgeClass: "text-[#10B981] font-semibold",
    },
    {
      title: "Total Profit",
      value: "35,000",
      badge: "4.8% Increase",
      badgePrefixIcon: ArrowUp,
      badgeType: "text",
      icon: BarChart3,
      iconBg: "bg-[#ECFDF5]",
      iconColor: "text-[#10B981]",
      badgeClass: "text-[#10B981] font-semibold",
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
            className="bg-white rounded-2xl p-4 border border-gray-100/90 shadow-[0_2px_8px_rgba(0,0,0,0.02)] hover:shadow-md transition-shadow"
          >
            {/* Top row */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div
                  className={`w-9 h-9 rounded-full ${card.iconBg} flex items-center justify-center shrink-0`}
                >
                  <Icon className={`w-4 h-4 ${card.iconColor}`} />
                </div>
                <span className="text-xs font-medium text-gray-500">
                  {card.title}
                </span>
              </div>
              <button
                className="w-5 h-5 rounded-full border border-gray-200 flex items-center justify-center text-gray-400 hover:text-gray-600 transition-colors"
                title="Options"
              >
                <ChevronDown className="w-3 h-3" />
              </button>
            </div>

            {/* Value */}
            <div className="mt-3">
              <span className="text-2xl font-bold text-gray-900 tracking-tight">
                {card.value}
              </span>
            </div>

            {/* Subtext / Badge */}
            <div className="mt-2 flex items-center">
              {card.badgeType === "pill" ? (
                <span
                  className={`text-[11px] px-2.5 py-0.5 rounded-full inline-flex items-center ${card.badgeClass}`}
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
            </div>
          </div>
        );
      })}
    </div>
  );
}

