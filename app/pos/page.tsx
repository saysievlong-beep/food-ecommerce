"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft, Home, ChevronRight } from "lucide-react";
import POSTab from "../admin/components/POSTab";

export default function StandalonePOSPage() {
  return (
    <div className="min-h-screen bg-[#f3f6fa] flex flex-col">
      {/* Top cashier control bar with breadcrumbs */}
      <header className="h-12 bg-white border-b border-gray-200/80 px-4 sm:px-6 flex items-center justify-between z-20">
        <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 sm:gap-2 text-xs">
          <Link
            href="/"
            className="flex items-center gap-1.5 text-gray-500 hover:text-emerald-700 font-medium transition-colors"
          >
            <Home className="w-3.5 h-3.5 text-gray-400" />
            <span className="hidden sm:inline">Storefront</span>
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-gray-300" />
          <Link
            href="/admin"
            className="text-gray-500 hover:text-emerald-700 font-medium transition-colors"
          >
            <span className="hidden sm:inline">Admin Terminal</span>
            <span className="sm:hidden">Admin</span>
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-gray-300" />
          <span className="font-bold text-emerald-700 flex items-center gap-1.5 bg-emerald-50 border border-emerald-200/70 px-2.5 py-0.5 rounded-full text-[11px]">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
            <span className="hidden sm:inline">Cashier Station</span>
            <span className="sm:hidden">POS</span>
          </span>
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href="/admin"
            className="flex items-center gap-1.5 text-xs font-semibold text-gray-600 hover:text-emerald-700 hover:bg-gray-100 px-2.5 py-1.5 rounded-xl transition-all"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Exit to Admin</span>
            <span className="sm:hidden">Exit</span>
          </Link>
        </div>
      </header>

      {/* Main Full-screen POSLINE Workspace */}
      <main className="flex-1 p-2 sm:p-4 max-w-[1920px] w-full mx-auto">
        <POSTab />
      </main>
    </div>
  );
}
