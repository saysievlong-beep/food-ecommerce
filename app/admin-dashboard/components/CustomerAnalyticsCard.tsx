"use client";

import React from "react";
import { Users, MoreHorizontal, Smartphone, Monitor, Store } from "lucide-react";
import { useDeviceFont } from "../../context/DeviceFontContext";

interface CustomerAnalyticsCardProps {
  onViewMore?: () => void;
}

export default function CustomerAnalyticsCard({
  onViewMore,
}: CustomerAnalyticsCardProps) {
  const { device } = useDeviceFont();

  return (
    <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-[0_2px_8px_rgba(0,0,0,0.02)] flex flex-col justify-between">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded-full bg-[#EAFBF3] text-[#05a363] flex items-center justify-center">
            <Users className="w-3.5 h-3.5" />
          </div>
          <h3 className="text-sm font-bold text-gray-900 tracking-tight">
            Your Customer
          </h3>
        </div>

        <button
          className="text-gray-400 hover:text-gray-600 transition-colors cursor-pointer"
          title="Device breakdown"
        >
          <MoreHorizontal className="w-4 h-4" />
        </button>
      </div>

      {/* Online & On Shop Stats */}
      <div className="my-3 space-y-3">
        <div className="flex items-center justify-between">
          <div>
            <div className="text-xl font-black text-gray-900 tracking-tight leading-none">
              3,753
            </div>
            <span className="text-[11px] text-gray-400 font-medium mt-0.5 block">
              Online
            </span>
          </div>

          <div className="text-right">
            <div className="text-xl font-black text-gray-900 tracking-tight leading-none">
              5,413
            </div>
            <span className="text-[11px] text-gray-400 font-medium mt-0.5 block">
              On Shop
            </span>
          </div>
        </div>

        {/* Diagonal Striped Green Progress Bar matching screenshot */}
        <div className="w-full h-5 rounded-full overflow-hidden shadow-inner bg-[#EAFBF3]">
          <div
            className="w-full h-full rounded-full transition-all"
            style={{
              backgroundImage:
                "repeating-linear-gradient(45deg, #05a363, #05a363 12px, #0fa968 12px, #0fa968 24px)",
            }}
          />
        </div>

        {/* Real-time Device Distribution (Understands client device) */}
        <div className="pt-2 border-t border-gray-100 flex items-center justify-between text-[10px] text-gray-500">
          <div className="flex items-center gap-1.5 font-medium">
            <span className="flex items-center gap-0.5 text-purple-700 font-semibold">
              <Smartphone className="w-2.5 h-2.5" /> 58% Mobile
            </span>
            <span className="text-gray-300">•</span>
            <span className="flex items-center gap-0.5 text-blue-700 font-semibold">
              <Monitor className="w-2.5 h-2.5" /> 32% Desktop
            </span>
            <span className="text-gray-300">•</span>
            <span className="flex items-center gap-0.5 text-amber-700 font-semibold">
              <Store className="w-2.5 h-2.5" /> 10% POS
            </span>
          </div>

          <span className="px-1.5 py-0.5 rounded-full bg-emerald-50 text-emerald-800 font-bold border border-emerald-200 capitalize">
            You: {device.template === "iphone" ? "iPhone" : device.template === "android" ? "Android" : device.template === "ipad" ? "iPad" : device.type}
          </span>
        </div>
      </div>

      {/* View More Link at bottom */}
      <div className="pt-2 text-center border-t border-gray-50">
        <button
          onClick={onViewMore}
          className="text-xs font-bold text-[#05a363] hover:text-emerald-800 transition-colors cursor-pointer"
        >
          View More
        </button>
      </div>
    </div>
  );
}
