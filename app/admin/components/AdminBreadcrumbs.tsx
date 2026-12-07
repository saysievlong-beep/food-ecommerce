"use client";

import React, { useState, useEffect, useRef } from "react";
import {
  LayoutDashboard,
  UtensilsCrossed,
  ShoppingBag,
  Store,
  Users,
  BarChart3,
  ChefHat,
  FileText,
  ShieldCheck,
  Settings,
  TrendingUp,
  Package,
  Boxes,
  X,
  ChevronRight,
  History,
  Check,
  RotateCcw,
  Sparkles,
  Clock,
  Layers,
  ChevronLeft,
} from "lucide-react";
import { AdminTab, ReportType } from "./AdminSidebar";
import { useLanguage } from "../../context/LanguageContext";

export type BreadcrumbType = "tab" | "order" | "report" | "action";

export interface BreadcrumbCrumb {
  id: string; // unique key, e.g. "tab:dashboard", "order:ord-1024", "report:sales"
  type: BreadcrumbType;
  label: string; // display title
  subtitle?: string; // extra info (e.g. customer name, metric)
  tab: AdminTab; // target admin tab
  reportSubTab?: ReportType;
  orderId?: string;
  orderData?: any;
  badge?: string;
  iconName: string;
  timestamp: number;
  isPinned?: boolean;
}

interface AdminBreadcrumbsProps {
  activeTab: AdminTab;
  setActiveTab: (tab: AdminTab) => void;
  activeReportSubTab?: ReportType;
  setActiveReportSubTab?: (subTab: ReportType) => void;
  selectedOrder?: any;
  setSelectedOrder?: (order: any) => void;
  searchQuery?: string;
  onClearSearch?: () => void;
}

const STORAGE_KEY = "tastybyte_admin_breadcrumbs_history_v1";

const TAB_CONFIG: Record<
  AdminTab,
  { label: string; icon: any; subtitle: string }
> = {
  dashboard: {
    label: "Dashboard",
    icon: LayoutDashboard,
    subtitle: "Operations & KPI Overview",
  },
  dishes: {
    label: "Dishes & Menu",
    icon: UtensilsCrossed,
    subtitle: "Culinary Catalog",
  },
  categories: {
    label: "Categories",
    icon: Layers,
    subtitle: "Menu Taxonomy & Departments",
  },
  product: {
    label: "Inventory",
    icon: Boxes,
    subtitle: "Stock Levels & Restock Alerts",
  },
  orders: {
    label: "Orders",
    icon: ShoppingBag,
    subtitle: "Live Customer Deliveries",
  },
  pos: {
    label: "Point of Sale",
    icon: Store,
    subtitle: "Cashier Terminal",
  },
  customers: {
    label: "Customers CRM",
    icon: Users,
    subtitle: "Loyalty & Guest Profiles",
  },
  analytics: {
    label: "Analytics",
    icon: BarChart3,
    subtitle: "Revenue & Dish Trends",
  },
  station: {
    label: "Kitchen",
    icon: ChefHat,
    subtitle: "Cooks, Shifts & Prep Lines",
  },
  reports: {
    label: "Reports",
    icon: FileText,
    subtitle: "Audits & Intelligence",
  },
  history: {
    label: "History",
    icon: History,
    subtitle: "Orders & Transactions",
  },
  roles: {
    label: "Role & Security",
    icon: ShieldCheck,
    subtitle: "Staff Permissions",
  },
  settings: {
    label: "System Settings",
    icon: Settings,
    subtitle: "Terminal Preferences",
  },
};

const REPORT_SUBTAB_CONFIG: Record<
  ReportType,
  { label: string; icon: any }
> = {
  sales: { label: "Sales & Revenue", icon: TrendingUp },
  orders: { label: "Order Management", icon: ShoppingBag },
  inventory: { label: "Product & Inventory", icon: Package },
  customers: { label: "Customer Insights", icon: Users },
};

const DEFAULT_PINNED_CRUMB: BreadcrumbCrumb = {
  id: "tab:dashboard",
  type: "tab",
  label: "Dashboard",
  subtitle: "Operations & KPI Overview",
  tab: "dashboard",
  iconName: "dashboard",
  timestamp: 0,
  isPinned: true,
};

export default function AdminBreadcrumbs({
  activeTab,
  setActiveTab,
  activeReportSubTab = "sales",
  setActiveReportSubTab,
  selectedOrder,
  setSelectedOrder,
  searchQuery = "",
  onClearSearch,
}: AdminBreadcrumbsProps) {
  const { t, isKhmer } = useLanguage();
  const [mounted, setMounted] = useState(false);
  const [crumbs, setCrumbs] = useState<BreadcrumbCrumb[]>([DEFAULT_PINNED_CRUMB]);
  const [justSaved, setJustSaved] = useState(false);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  // Load saved crumbs from localStorage on client mount
  useEffect(() => {
    setMounted(true);
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed: BreadcrumbCrumb[] = JSON.parse(stored);
        if (Array.isArray(parsed) && parsed.length > 0) {
          // Ensure Dashboard is pinned at the start
          const hasDashboard = parsed.some((c) => c.id === "tab:dashboard");
          const cleaned = hasDashboard
            ? parsed.map((c) =>
                c.id === "tab:dashboard" ? { ...c, isPinned: true } : c
              )
            : [DEFAULT_PINNED_CRUMB, ...parsed];
          setCrumbs(cleaned);
          return;
        }
      }
    } catch {
      // ignore
    }
    setCrumbs([DEFAULT_PINNED_CRUMB]);
  }, []);

  // Save to localStorage whenever crumbs change (after mounted)
  const saveCrumbsToStorage = (updatedCrumbs: BreadcrumbCrumb[]) => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedCrumbs));
      setJustSaved(true);
      setTimeout(() => setJustSaved(false), 2000);
    } catch {
      // ignore
    }
  };

  // Helper: record a crumb when admin/user touches something
  const recordCrumb = (newCrumb: Omit<BreadcrumbCrumb, "timestamp">) => {
    setCrumbs((prev) => {
      const existsIndex = prev.findIndex((c) => c.id === newCrumb.id);
      let updated: BreadcrumbCrumb[];

      if (existsIndex >= 0) {
        // Update timestamp & keep same position or move near end (keep pinned first)
        const updatedItem = {
          ...prev[existsIndex],
          ...newCrumb,
          timestamp: Date.now(),
        };
        updated = [...prev];
        updated[existsIndex] = updatedItem;
      } else {
        // Append new crumb, keep max 10 dynamic crumbs
        const pinned = prev.filter((c) => c.isPinned);
        const dynamic = prev.filter((c) => !c.isPinned);
        const nextDynamic = [
          ...dynamic,
          { ...newCrumb, timestamp: Date.now() },
        ].slice(-9); // limit to 9 dynamic + pinned = 10 total
        updated = [...pinned, ...nextDynamic];
      }

      saveCrumbsToStorage(updated);
      return updated;
    });
  };

  // 1. Record when user touches an Order (inspects order)
  useEffect(() => {
    if (!mounted || !selectedOrder) return;
    const orderId = selectedOrder.id || "unknown";
    const shortId = orderId.toString().replace(/^ord-?/i, "").slice(-4) || orderId;
    recordCrumb({
      id: `order:${orderId}`,
      type: "order",
      label: `Order #${shortId}`,
      subtitle: selectedOrder.customerName || selectedOrder.guestName || "Customer",
      tab: "orders",
      orderData: selectedOrder,
      badge: selectedOrder.status,
      iconName: "order",
    });
  }, [mounted, selectedOrder]);

  // 2. Record when user touches a Report sub-tab
  useEffect(() => {
    if (!mounted || activeTab !== "reports") return;
    const reportMeta = REPORT_SUBTAB_CONFIG[activeReportSubTab];
    recordCrumb({
      id: `report:${activeReportSubTab}`,
      type: "report",
      label: reportMeta?.label || "Report",
      subtitle: "Audited Intelligence",
      tab: "reports",
      reportSubTab: activeReportSubTab,
      iconName: "report",
    });
  }, [mounted, activeTab, activeReportSubTab]);

  // 3. Record when user touches any top-level Tab
  useEffect(() => {
    if (!mounted) return;
    // If an order inspect is active or reports subtab is active, those hooks handle specific crumbs
    if (selectedOrder) return;
    if (activeTab === "reports") return;

    const config = TAB_CONFIG[activeTab] || TAB_CONFIG.dashboard;
    recordCrumb({
      id: `tab:${activeTab}`,
      type: "tab",
      label: config.label,
      subtitle: config.subtitle,
      tab: activeTab,
      iconName: activeTab,
      isPinned: activeTab === "dashboard",
    });
  }, [mounted, activeTab, selectedOrder]);

  // Determine which crumb is currently "active"
  const getActiveCrumbId = () => {
    if (selectedOrder) return `order:${selectedOrder.id}`;
    if (activeTab === "reports") return `report:${activeReportSubTab}`;
    return `tab:${activeTab}`;
  };

  const activeCrumbId = getActiveCrumbId();

  // Navigate when clicking a breadcrumb
  const handleCrumbClick = (crumb: BreadcrumbCrumb) => {
    if (crumb.type === "order" && crumb.orderData) {
      setActiveTab("orders");
      if (setSelectedOrder) {
        setSelectedOrder(crumb.orderData);
      }
    } else if (crumb.type === "report") {
      setActiveTab("reports");
      if (setSelectedOrder) setSelectedOrder(null);
      if (crumb.reportSubTab && setActiveReportSubTab) {
        setActiveReportSubTab(crumb.reportSubTab);
      }
    } else {
      setActiveTab(crumb.tab);
      if (setSelectedOrder) setSelectedOrder(null);
    }
  };

  // Close / remove a single crumb from saved history
  const handleRemoveCrumb = (
    e: React.MouseEvent,
    crumbToRemove: BreadcrumbCrumb
  ) => {
    e.stopPropagation();
    if (crumbToRemove.isPinned) return; // Cannot remove pinned dashboard

    const remaining = crumbs.filter((c) => c.id !== crumbToRemove.id);
    setCrumbs(remaining);
    saveCrumbsToStorage(remaining);

    // If removing currently active crumb, fallback to previous or dashboard
    if (crumbToRemove.id === activeCrumbId) {
      const fallback = remaining[remaining.length - 1] || DEFAULT_PINNED_CRUMB;
      handleCrumbClick(fallback);
    }
  };

  // Clear all saved history except pinned Dashboard
  const handleClearHistory = () => {
    const pinnedOnly = [DEFAULT_PINNED_CRUMB];
    setCrumbs(pinnedOnly);
    saveCrumbsToStorage(pinnedOnly);
    setActiveTab("dashboard");
    if (setSelectedOrder) setSelectedOrder(null);
  };

  // Scroll breadcrumb container smoothly
  const handleScroll = (direction: "left" | "right") => {
    if (!scrollContainerRef.current) return;
    scrollContainerRef.current.scrollBy({
      left: direction === "left" ? -180 : 180,
      behavior: "smooth",
    });
  };

  // Render the appropriate icon for a crumb
  const renderCrumbIcon = (crumb: BreadcrumbCrumb, isActive: boolean) => {
    const iconClass = `w-3.5 h-3.5 shrink-0 ${
      isActive ? "text-emerald-600" : "text-gray-400 group-hover:text-gray-600"
    }`;

    if (crumb.type === "order") {
      return <Package className={iconClass} />;
    }
    if (crumb.type === "report") {
      return <TrendingUp className={iconClass} />;
    }

    const IconComp = TAB_CONFIG[crumb.tab]?.icon || LayoutDashboard;
    return <IconComp className={iconClass} />;
  };

  // Build the hierarchical breadcrumb path for current view
  const currentTabMeta = TAB_CONFIG[activeTab] || TAB_CONFIG.dashboard;
  const currentReportMeta =
    activeTab === "reports" ? REPORT_SUBTAB_CONFIG[activeReportSubTab] : null;

  return (
    <section
      aria-label="Admin Navigation Breadcrumbs & Saved Touch History"
      className="bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 sticky top-16 z-20 shadow-2xs transition-all"
    >
      <div className="px-4 sm:px-6 py-2 flex items-center justify-between gap-3 text-xs">
        {/* Left: Interactive Hierarchical Breadcrumb Path */}
        <nav aria-label="Breadcrumb Trail" className="flex items-center gap-1.5 shrink-0 min-w-0">
          <button
            onClick={() => {
              setActiveTab("dashboard");
              if (setSelectedOrder) setSelectedOrder(null);
            }}
            className="flex items-center gap-1 text-slate-500 hover:text-emerald-700 font-bold transition-colors cursor-pointer"
            title="TastyByte Restaurant Operations"
          >
            <Store className="w-3.5 h-3.5 text-emerald-600" />
            <span className="hidden md:inline">TastyByte</span>
            <span className="md:hidden">HQ</span>
          </button>

          <ChevronRight className="w-3 h-3 text-slate-300 shrink-0" />

          <button
            onClick={() => {
              setActiveTab("dashboard");
              if (setSelectedOrder) setSelectedOrder(null);
            }}
            className={`font-semibold transition-colors cursor-pointer ${
              activeTab === "dashboard" && !selectedOrder
                ? "text-emerald-700 font-bold"
                : "text-slate-500 hover:text-slate-900"
            }`}
          >
            {isKhmer ? "ផ្ទាំងគ្រប់គ្រង" : "Admin"}
          </button>

          {activeTab !== "dashboard" && (
            <>
              <ChevronRight className="w-3 h-3 text-slate-300 shrink-0" />
              <button
                onClick={() => {
                  if (setSelectedOrder) setSelectedOrder(null);
                }}
                className={`font-semibold transition-colors cursor-pointer flex items-center gap-1 ${
                  !selectedOrder && !currentReportMeta
                    ? "text-emerald-700 font-bold"
                    : "text-slate-500 hover:text-slate-900"
                }`}
              >
                <span>{t("admin." + activeTab, currentTabMeta.label)}</span>
              </button>
            </>
          )}

          {activeTab === "reports" && currentReportMeta && (
            <>
              <ChevronRight className="w-3 h-3 text-slate-300 shrink-0" />
              <span className="text-emerald-700 font-bold bg-emerald-50 px-2 py-0.5 rounded-lg border border-emerald-200/80">
                {currentReportMeta.label}
              </span>
            </>
          )}

          {selectedOrder && (
            <>
              <ChevronRight className="w-3 h-3 text-slate-300 shrink-0" />
              <div className="flex items-center gap-1.5 text-emerald-800 font-bold bg-emerald-50 px-2 py-0.5 rounded-lg border border-emerald-200/90 shadow-2xs">
                <Package className="w-3 h-3 text-emerald-600" />
                <span>
                  Order #
                  {selectedOrder.id
                    ?.toString()
                    .replace(/^ord-?/i, "")
                    .slice(-4) || selectedOrder.id}
                </span>
                {selectedOrder.status && (
                  <span className="text-[10px] px-1.5 py-0.2 rounded-full bg-emerald-200/60 text-emerald-900 font-semibold">
                    {selectedOrder.status}
                  </span>
                )}
              </div>
            </>
          )}

          {searchQuery && (
            <>
              <ChevronRight className="w-3 h-3 text-slate-300 shrink-0" />
              <div className="flex items-center gap-1 text-[11px] text-amber-700 bg-amber-50 px-2 py-0.5 rounded-lg border border-amber-200">
                <span>Filter: &ldquo;{searchQuery}&rdquo;</span>
                {onClearSearch && (
                  <button
                    onClick={onClearSearch}
                    className="hover:text-amber-900 p-0.5 cursor-pointer"
                    title="Clear filter"
                  >
                    <X className="w-3 h-3" />
                  </button>
                )}
              </div>
            </>
          )}
        </nav>

        {/* Vertical divider */}
        <div className="hidden sm:block w-px h-4 bg-slate-200 dark:bg-slate-700 shrink-0 mx-1" />

        {/* Center/Right: Horizontal Scrollable Visited History Pills */}
        <div className="flex-1 flex items-center gap-1.5 overflow-hidden min-w-0">
          <div className="hidden lg:flex items-center gap-1 text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider shrink-0 select-none pl-1">
            <History className="w-3 h-3 text-slate-400 dark:text-slate-500" />
            <span>{isKhmer ? "បានចូលមើល៖" : "Visited:"}</span>
          </div>

          <div
            ref={scrollContainerRef}
            className="flex-1 flex items-center gap-1.5 overflow-x-auto no-scrollbar scroll-smooth py-0.5"
          >
            {crumbs.map((crumb) => {
              const isActive = crumb.id === activeCrumbId;

              return (
                <div
                  key={crumb.id}
                  onClick={() => handleCrumbClick(crumb)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      handleCrumbClick(crumb);
                    }
                  }}
                  className={`group flex items-center gap-1.5 px-2.5 py-1 rounded-xl text-xs font-semibold cursor-pointer select-none transition-all duration-150 shrink-0 border ${
                    isActive
                      ? "bg-emerald-50 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 border-emerald-300 dark:border-emerald-700/80 shadow-2xs ring-1 ring-emerald-400/30 font-bold"
                      : "bg-white dark:bg-slate-800/80 text-slate-600 dark:text-slate-300 border-slate-200/80 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white hover:border-slate-300"
                  }`}
                  title={
                    crumb.subtitle
                      ? `${crumb.label} (${crumb.subtitle}) - Click to open`
                      : `${crumb.label} - Click to open`
                  }
                >
                  {renderCrumbIcon(crumb, isActive)}

                  <span className="truncate max-w-[110px] sm:max-w-[150px]">
                    {crumb.type === "tab" ? t("admin." + crumb.tab, crumb.label) : crumb.label}
                  </span>

                  {!crumb.isPinned && (
                    <button
                      onClick={(e) => handleRemoveCrumb(e, crumb)}
                      className="p-0.5 rounded-md text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-colors ml-0.5 cursor-pointer"
                      title={`Close ${crumb.label} crumb`}
                    >
                      <X className="w-2.5 h-2.5" />
                    </button>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Right side: Quick Reset & Sync Status */}
        <div className="flex items-center gap-2 shrink-0">
          {crumbs.length > 1 && (
            <button
              onClick={handleClearHistory}
              className="p-1 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors cursor-pointer"
              title="Reset visited history to Dashboard"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
          )}

          <div
            className={`hidden sm:flex items-center gap-1 px-2 py-0.5 rounded-lg text-[10px] font-bold transition-all duration-300 ${
              justSaved
                ? "bg-emerald-100 dark:bg-emerald-950/70 text-emerald-800 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-700"
                : "bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400"
            }`}
            title="History persists in local storage"
          >
            <span
              className={`w-1.5 h-1.5 rounded-full ${
                justSaved ? "bg-emerald-600 animate-ping" : "bg-emerald-500 animate-pulse"
              }`}
            />
            <span>{justSaved ? (isKhmer ? "បានរក្សាទុក" : "Saved") : (isKhmer ? "ផ្ទាល់" : "Live")}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
