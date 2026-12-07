"use client";

import React, { useState } from "react";
import { Folder, Plus, Download, FileText } from "lucide-react";

interface ReportsCardProps {
  onViewAllReports?: () => void;
}

export default function ReportsCard({ onViewAllReports }: ReportsCardProps) {
  const [reports, setReports] = useState([
    { title: "October Report", year: "2024" },
  ]);

  const handleCreateNew = () => {
    const month = prompt("Enter report month (e.g., November Report):", "November Report");
    if (month) {
      setReports([...reports, { title: month, year: "2024" }]);
    }
  };

  const handleDownloadPDF = () => {
    window.print();
  };

  return (
    <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-[0_2px_8px_rgba(0,0,0,0.02)] flex flex-col justify-between">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-bold text-gray-900 tracking-tight">
          Last Reports
        </h3>
        <button
          onClick={onViewAllReports ? onViewAllReports : () => alert("All monthly reports archive opened.")}
          className="text-xs font-semibold text-gray-400 hover:text-emerald-700 transition-colors cursor-pointer"
        >
          See all
        </button>
      </div>

      {/* Reports Grid (October Report + Create New) */}
      <div className="grid grid-cols-2 gap-3 my-4">
        {/* Existing Report Card */}
        <div className="bg-[#fcfdfd] border border-gray-100/90 rounded-2xl p-4 flex flex-col items-center justify-center text-center hover:border-emerald-200 transition-colors cursor-pointer group">
          <div className="w-8 h-8 rounded-full bg-[#EAFBF3] text-[#05a363] flex items-center justify-center mb-2 group-hover:scale-105 transition-transform">
            <Folder className="w-4 h-4 fill-[#05a363]" />
          </div>
          <span className="text-xs font-bold text-gray-900 leading-tight">
            October Report
          </span>
          <span className="text-[10px] text-gray-400 mt-0.5">2024</span>
        </div>

        {/* Create New Dashed Card */}
        <button
          type="button"
          onClick={handleCreateNew}
          className="border-2 border-dashed border-emerald-300 bg-white rounded-2xl p-4 flex flex-col items-center justify-center text-center hover:bg-emerald-50/40 hover:border-emerald-400 transition-all cursor-pointer group"
        >
          <div className="w-8 h-8 rounded-full bg-[#EAFBF3] text-[#05a363] flex items-center justify-center mb-2 group-hover:scale-110 transition-transform">
            <Plus className="w-4 h-4 stroke-[2.5]" />
          </div>
          <span className="text-xs font-bold text-[#05a363] leading-tight">
            Create New
          </span>
        </button>
      </div>

      {/* Download PDF Solid Green Button */}
      <button
        onClick={handleDownloadPDF}
        className="w-full py-2.5 rounded-xl bg-[#05a363] hover:bg-emerald-700 text-white text-xs font-bold transition-all shadow-xs flex items-center justify-center gap-2 cursor-pointer"
      >
        <span>Download PDF</span>
        <Download className="w-3.5 h-3.5" />
      </button>
    </div>
  );
}
