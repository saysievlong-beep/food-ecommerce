"use client";

import React, { useState } from "react";
import { MoreHorizontal } from "lucide-react";

export default function PerformanceCard() {
  const [metricIndex, setMetricIndex] = useState(0);

  const metrics = [
    { title: "KITCHEN EFFICIENCY", value: "2.375", percentage: 74 },
    { title: "DISPATCH ACCURACY", value: "98.4%", percentage: 98 },
    { title: "PREP TIME SPEED", value: "11.2m", percentage: 88 },
  ];

  const current = metrics[metricIndex];

  const handleToggle = () => {
    setMetricIndex((prev) => (prev + 1) % metrics.length);
  };

  return (
    <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-[0_2px_8px_rgba(0,0,0,0.02)] flex flex-col justify-between">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-bold text-gray-900 tracking-tight">
          Performance
        </h3>
        <button
          onClick={handleToggle}
          className="text-gray-400 hover:text-gray-600 transition-colors"
          title="Toggle metric"
        >
          <MoreHorizontal className="w-4 h-4" />
        </button>
      </div>

      {/* Semicircle Gauge SVG */}
      <div
        onClick={handleToggle}
        className="my-3 flex flex-col items-center justify-center cursor-pointer select-none group"
      >
        <div className="relative w-44 h-24 flex items-center justify-center">
          <svg className="w-44 h-24 overflow-visible" viewBox="0 0 160 90">
            {/* Background Arc */}
            <path
              d="M 20 80 A 60 60 0 0 1 140 80"
              fill="none"
              stroke="#F0FDF4"
              strokeWidth="12"
              strokeLinecap="round"
            />
            {/* Foreground Solid Emerald Arc */}
            <path
              d="M 20 80 A 60 60 0 0 1 140 80"
              fill="none"
              stroke="#047857"
              strokeWidth="12"
              strokeLinecap="round"
              strokeDasharray="188"
              strokeDashoffset={188 - (188 * current.percentage) / 100}
              className="transition-all duration-700"
            />
          </svg>

          {/* Value in Center */}
          <div className="absolute bottom-0 flex flex-col items-center text-center">
            <span className="text-[9px] font-bold tracking-wider text-gray-400 uppercase">
              {current.title}
            </span>
            <span className="text-2xl font-black text-gray-900 leading-none mt-1 group-hover:scale-105 transition-transform">
              {current.value}
            </span>
          </div>
        </div>

        {/* Subtext info */}
        <p className="text-[10px] text-gray-400 text-center mt-3 max-w-[200px] leading-tight">
          Click to toggle between speed, satisfaction &amp; accuracy indices
        </p>
      </div>

      {/* Legend at bottom */}
      <div className="flex items-center justify-center gap-5 text-[11px] text-gray-500 pt-2 border-t border-gray-50">
        <div className="flex items-center gap-1.5 font-medium">
          <span className="w-2 h-2 rounded-full bg-[#047857]" />
          <span>View Count</span>
        </div>
        <div className="flex items-center gap-1.5 font-medium">
          <span className="w-2 h-2 rounded-full bg-[#10B981]" />
          <span>Percentage {current.percentage}%</span>
        </div>
      </div>
    </div>
  );
}
