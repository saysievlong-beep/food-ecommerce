"use client";

import React, { useState } from "react";
import { SlidersHorizontal } from "lucide-react";

export default function RevenueChartCard() {
  const [mode, setMode] = useState<"Mo" | "Wk">("Mo");

  // 12 Months data matching screenshot: Ja, Fb, Mr, Ap, My, Jn, Jl, Au, Sp, Oc, Nv, Dc
  const monthlyData = [
    { month: "Ja", solidHeight: "38%", bgHeight: "65%" },
    { month: "Fb", solidHeight: "68%", bgHeight: "85%" },
    { month: "Mr", solidHeight: "48%", bgHeight: "80%" },
    { month: "Ap", solidHeight: "72%", bgHeight: "92%" },
    { month: "My", solidHeight: "52%", bgHeight: "82%" },
    { month: "Jn", solidHeight: "82%", bgHeight: "95%" },
    { month: "Jl", solidHeight: "44%", bgHeight: "78%" },
    { month: "Au", solidHeight: "62%", bgHeight: "86%" },
    { month: "Sp", solidHeight: "58%", bgHeight: "88%" },
    { month: "Oc", solidHeight: "70%", bgHeight: "94%" },
    { month: "Nv", solidHeight: "80%", bgHeight: "96%" },
    { month: "Dc", solidHeight: "56%", bgHeight: "84%" },
  ];

  return (
    <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-[0_2px_8px_rgba(0,0,0,0.02)] flex flex-col justify-between">
      {/* Top Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <h3 className="text-sm font-bold text-gray-900 tracking-tight">
            Total Revenue
          </h3>

          {/* Mo / Wk Toggle pill */}
          <div className="flex items-center bg-gray-100 rounded-full p-0.5 text-[11px] font-semibold text-gray-500">
            <button
              onClick={() => setMode("Mo")}
              className={`px-2.5 py-0.5 rounded-full transition-all ${
                mode === "Mo"
                  ? "bg-white text-gray-900 shadow-xs font-bold"
                  : "hover:text-gray-900"
              }`}
            >
              Mo
            </button>
            <button
              onClick={() => setMode("Wk")}
              className={`px-2.5 py-0.5 rounded-full transition-all ${
                mode === "Wk"
                  ? "bg-white text-gray-900 shadow-xs font-bold"
                  : "hover:text-gray-900"
              }`}
            >
              Wk
            </button>
          </div>
        </div>

        <button
          className="text-gray-400 hover:text-gray-600 transition-colors p-1"
          title="Filter chart"
        >
          <SlidersHorizontal className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Bar Chart Area */}
      <div className="mt-6 flex items-end gap-2 h-44">
        {/* Y-Axis Labels */}
        <div className="flex flex-col justify-between h-full text-[10px] text-gray-400 pb-5 pr-1 font-medium select-none">
          <span>$50k</span>
          <span>$40k</span>
          <span>$30k</span>
          <span>$20k</span>
          <span>$10k</span>
        </div>

        {/* 12 Bars */}
        <div className="flex-1 flex items-end justify-between gap-1.5 sm:gap-2 h-full pb-1">
          {monthlyData.map((d, i) => (
            <div key={i} className="flex-1 flex flex-col items-center h-full justify-end group">
              {/* Background Pillar + Foreground Solid Bar */}
              <div
                style={{ height: d.bgHeight }}
                className="w-full max-w-[14px] bg-[#EAFBF3] rounded-t-sm flex flex-col justify-end"
              >
                <div
                  style={{ height: d.solidHeight }}
                  className="w-full bg-[#05a363] rounded-t-sm group-hover:brightness-110 transition-all"
                />
              </div>

              {/* Month label */}
              <span className="text-[10px] text-gray-400 font-medium mt-1.5">
                {d.month}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
