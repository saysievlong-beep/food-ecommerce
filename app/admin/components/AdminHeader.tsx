"use client";

import React, { useState } from "react";
import {
  Maximize2,
  LogOut,
  Menu,
  Store,
  Sun,
  Moon,
} from "lucide-react";
import NotificationDropdown from "./NotificationDropdown";
import AdminProfileDropdown from "./AdminProfileDropdown";
import AdminQuickPreferencesDropdown from "./AdminQuickPreferencesDropdown";
import AdminLanguageDropdown from "./AdminLanguageDropdown";
import { useLanguage } from "../../context/LanguageContext";
import { useAdminTheme } from "../../context/AdminThemeContext";

import AdminGlobalSearch from "./AdminGlobalSearch";

interface AdminHeaderProps {
  onOpenSidebar: () => void;
  isSidebarCollapsed?: boolean;
  onToggleCollapse?: () => void;
  userName?: string;
  userEmail?: string;
  userRole?: string;
  onLogout: () => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  onNavigateTab?: (tab: any) => void;
  onSelectOrder?: (order: any) => void;
  onSwitchRole?: (newRole: string) => void;
}

export default function AdminHeader({
  onOpenSidebar,
  isSidebarCollapsed = false,
  onToggleCollapse,
  userName = "Sarah Connor (Super Admin)",
  userEmail = "admin@tastybyte.com",
  userRole = "Super Admin",
  onLogout,
  searchQuery,
  setSearchQuery,
  onNavigateTab,
  onSelectOrder,
  onSwitchRole,
}: AdminHeaderProps) {
  const { t } = useLanguage();
  const { isDark, toggleTheme } = useAdminTheme();
  const [isFullscreen, setIsFullscreen] = useState(false);

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(() => {});
      setIsFullscreen(true);
    } else {
      document.exitFullscreen().catch(() => {});
      setIsFullscreen(false);
    }
  };

  return (
    <header className="h-16 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 px-4 sm:px-6 flex items-center justify-between gap-2 sm:gap-4 sticky top-0 z-30 transition-colors">
      {/* Left: Mobile hamburger & Search bar */}
      <div className="flex items-center gap-2 sm:gap-3 flex-1 min-w-0 max-w-xl">
        {/* Mobile menu drawer trigger */}
        <button
          onClick={onOpenSidebar}
          className="lg:hidden p-2 text-slate-500 hover:text-slate-900 rounded-xl hover:bg-slate-100 cursor-pointer shrink-0 active:scale-95 transition-all"
          title={t("admin.open_menu", "Open Menu")}
        >
          <Menu className="w-5 h-5" />
        </button>

        {/* Responsive Global Search with Instant Dropdown & Sidebar Tab Routing */}
        <AdminGlobalSearch
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          onNavigateTab={onNavigateTab}
          onSelectOrder={onSelectOrder}
        />
      </div>

      {/* Right Controls: Device, Language, Notification, Profile */}
      <div className="flex items-center gap-1 sm:gap-2 shrink-0">
        {/* Customer Storefront Quick Preview Link */}
        <a
          href="/"
          target="_blank"
          rel="noopener noreferrer"
          className="text-slate-500 dark:text-slate-300 hover:text-emerald-700 dark:hover:text-emerald-400 transition-all p-2 rounded-xl hover:bg-emerald-50 dark:hover:bg-emerald-950/50 cursor-pointer hidden md:flex items-center gap-1 text-xs font-bold"
          title="Open live customer storefront in new tab"
        >
          <Store className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
          <span className="hidden xl:inline text-slate-700 dark:text-slate-200">{t("admin.storefront", "Storefront")}</span>
        </a>

        {/* Quick Light / Dark Theme Switcher */}
        <button
          type="button"
          onClick={toggleTheme}
          className="text-slate-500 dark:text-slate-300 hover:text-amber-600 dark:hover:text-amber-300 transition-all p-2 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer active:scale-95"
          title={isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}
          aria-label="Toggle Admin Theme"
        >
          {isDark ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4" />}
        </button>

        {/* Fullscreen Button */}
        <button
          onClick={toggleFullscreen}
          className="text-slate-500 dark:text-slate-300 hover:text-slate-800 dark:hover:text-white transition-all p-2 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer hidden md:flex active:scale-95"
          title={t("admin.toggle_fullscreen", "Toggle Fullscreen")}
        >
          <Maximize2 className="w-4 h-4" />
        </button>

        {/* Language Selector Dropdown (Flags & Native Name) */}
        <AdminLanguageDropdown />

        {/* Quick Preferences / Environment Controls (Navbar Gear Icon includes Language & Localization) */}
        <AdminQuickPreferencesDropdown
          onNavigateTab={onNavigateTab}
          isSidebarCollapsed={isSidebarCollapsed}
          onToggleCollapse={onToggleCollapse}
        />

        {/* Interactive Responsive Notification Dropdown with Real-time Alerts */}
        <NotificationDropdown
          onNavigateTab={onNavigateTab}
          onSelectOrder={onSelectOrder}
        />

        {/* Interactive Responsive Admin Profile Dropdown */}
        <div className="pl-1 sm:pl-2 border-l border-slate-200/80 dark:border-slate-700/80">
          <AdminProfileDropdown
            userName={userName}
            userEmail={userEmail}
            userRole={userRole}
            onLogout={onLogout}
            onNavigateTab={onNavigateTab}
            onSwitchRole={onSwitchRole}
          />
        </div>

        {/* Logout / Exit Icon */}
        <button
          onClick={onLogout}
          className="text-slate-500 dark:text-slate-300 hover:text-rose-600 dark:hover:text-rose-400 transition-all p-2 rounded-xl hover:bg-rose-50 dark:hover:bg-rose-950/50 cursor-pointer hidden sm:flex active:scale-95"
          title="Logout from Admin"
        >
          <LogOut className="w-4 h-4" />
        </button>
      </div>
    </header>
  );
}
