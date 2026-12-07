"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft, Home, ChevronRight, Sun, Moon } from "lucide-react";
import POSTab from "../admin/components/POSTab";
import AdminLanguageDropdown from "../admin/components/AdminLanguageDropdown";
import { useAdminTheme } from "../context/AdminThemeContext";
import { useLanguage } from "../context/LanguageContext";

export default function StandalonePOSPage() {
  const { isDark, toggleTheme } = useAdminTheme();
  const { t, isKhmer } = useLanguage();

  return (
    <div
      className={`admin-theme-scope min-h-screen flex flex-col transition-colors duration-200 ${
        isDark ? "dark bg-slate-950 text-slate-100" : "bg-[#f3f6fa] text-slate-800"
      }`}
    >
      {/* Top cashier control bar with breadcrumbs */}
      <header className="h-14 bg-white dark:bg-slate-900 border-b border-gray-200/80 dark:border-slate-800 px-4 sm:px-6 flex items-center justify-between z-20 transition-colors">
        <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 sm:gap-2 text-xs">
          <Link
            href="/"
            className="flex items-center gap-1.5 text-gray-500 dark:text-slate-400 hover:text-emerald-700 dark:hover:text-emerald-400 font-medium transition-colors"
          >
            <Home className="w-3.5 h-3.5 text-gray-400 dark:text-slate-500" />
            <span className="hidden sm:inline">{t("admin.storefront", "Storefront")}</span>
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-gray-300 dark:text-slate-600" />
          <Link
            href="/admin"
            className="text-gray-500 dark:text-slate-400 hover:text-emerald-700 dark:hover:text-emerald-400 font-medium transition-colors"
          >
            <span className="hidden sm:inline">{isKhmer ? "ផ្ទាំងគ្រប់គ្រង" : "Admin Terminal"}</span>
            <span className="sm:hidden">{isKhmer ? "គ្រប់គ្រង" : "Admin"}</span>
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-gray-300 dark:text-slate-600" />
          <span className="font-bold text-emerald-700 dark:text-emerald-300 flex items-center gap-1.5 bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200/70 dark:border-emerald-700/70 px-2.5 py-0.5 rounded-full text-[11px]">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
            <span className="hidden sm:inline">{t("admin.pos", "Cashier Station")}</span>
            <span className="sm:hidden">POS</span>
          </span>
        </nav>

        <div className="flex items-center gap-2">
          <AdminLanguageDropdown />

          <button
            type="button"
            onClick={toggleTheme}
            className="p-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors cursor-pointer"
            title={isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}
            aria-label="Toggle Theme"
          >
            {isDark ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4" />}
          </button>

          <Link
            href="/admin"
            className="flex items-center gap-1.5 text-xs font-semibold text-gray-600 dark:text-slate-300 hover:text-emerald-700 dark:hover:text-emerald-400 hover:bg-gray-100 dark:hover:bg-slate-800 px-2.5 py-1.5 rounded-xl transition-all"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">{isKhmer ? "ត្រឡប់ទៅផ្ទាំងគ្រប់គ្រង" : "Exit to Admin"}</span>
            <span className="sm:hidden">{isKhmer ? "ចេញ" : "Exit"}</span>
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
