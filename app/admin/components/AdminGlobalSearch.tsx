"use client";

import React, { useState, useEffect, useRef, useMemo } from "react";
import {
  Search,
  X,
  ArrowRight,
  CornerDownLeft,
  LayoutDashboard,
  UtensilsCrossed,
  ShoppingBag,
  Store,
  Users,
  BarChart3,
  ChefHat,
  ShieldCheck,
  FileText,
  Settings,
  Clock,
  Sparkles,
  Flame,
  CheckCircle2,
  Truck,
  Package,
  Boxes,
  History,
  Layers,
} from "lucide-react";
import { useOrders, Order } from "../../context/OrderContext";
import { useLanguage } from "../../context/LanguageContext";
import { AdminTab } from "./AdminSidebar";

export interface AdminGlobalSearchProps {
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  onNavigateTab?: (tab: AdminTab) => void;
  onSelectOrder?: (order: any) => void;
}

export interface TabSearchConfig {
  id: AdminTab;
  labelKey: string;
  defaultLabel: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
  color: string;
  aliases: string[];
}

const TABS_CONFIG: TabSearchConfig[] = [
  {
    id: "dashboard",
    labelKey: "admin.dashboard",
    defaultLabel: "Dashboard",
    description: "Main Overview, KPI Metrics & Live Revenue",
    icon: LayoutDashboard,
    color: "emerald",
    aliases: [
      "dashboard",
      "home",
      "overview",
      "kpi",
      "stats",
      "revenue",
      "仪表盘",
      "ダッシュボード",
    ],
  },
  {
    id: "history",
    labelKey: "admin.history",
    defaultLabel: "Audit History",
    description: "Watch Customer Orders, Pot / POS Sessions, Inventories & Services",
    icon: History,
    color: "emerald",
    aliases: [
      "history",
      "audit",
      "log",
      "logs",
      "pot",
      "pots",
      "hotpot",
      "inventory",
      "inventories",
      "service",
      "services",
      "costumer",
      "customer order",
      "历史",
    ],
  },
  {
    id: "orders",
    labelKey: "admin.order",
    defaultLabel: "Order Queue",
    description: "Customer Orders Queue & Live Kitchen Dispatch",
    icon: ShoppingBag,
    color: "emerald",
    aliases: [
      "order",
      "orders",
      "queue",
      "kitchen",
      "dispatch",
      "delivery",
      "pending",
      "confirmed",
      "ord",
      "ord-",
      "订单",
      "注文",
    ],
  },
  {
    id: "reports",
    labelKey: "admin.report",
    defaultLabel: "Report",
    description: "Financial Audits, Sales Intelligence & Inventory Reports",
    icon: FileText,
    color: "amber",
    aliases: [
      "report",
      "reports",
      "audit",
      "audits",
      "sales report",
      "inventory audit",
      "customer report",
      "financial",
      "报表",
      "レポート",
    ],
  },
  {
    id: "dishes",
    labelKey: "admin.dishes",
    defaultLabel: "Dishes Catalog",
    description: "Culinary Menu Catalog, Stock Counts & Pricing",
    icon: UtensilsCrossed,
    color: "orange",
    aliases: [
      "dish",
      "dishes",
      "menu",
      "food",
      "recipe",
      "pizza",
      "burger",
      "pasta",
      "salad",
      "drink",
      "sushi",
      "ramen",
      "dessert",
      "菜品",
      "料理",
    ],
  },
  {
    id: "categories",
    labelKey: "admin.categories",
    defaultLabel: "Categories",
    description: "Menu Taxonomy, Category Groups & Department Settings",
    icon: Layers,
    color: "emerald",
    aliases: [
      "categories",
      "category",
      "menu categories",
      "departments",
      "pizza",
      "burgers",
      "sushi",
      "desserts",
      "分类",
    ],
  },
  {
    id: "product",
    labelKey: "admin.inventory",
    defaultLabel: "Inventory",
    description: "Stock levels, SKU codes, low stock alerts & +10/+25 restock",
    icon: Boxes,
    color: "teal",
    aliases: [
      "inventory",
      "stock",
      "restock",
      "sku",
      "skus",
      "stock level",
      "low stock",
      "product",
      "products",
      "items",
      "warehouse",
    ],
  },
  {
    id: "pos",
    labelKey: "admin.pos",
    defaultLabel: "Point of Sale",
    description: "Live POS Cashier Register Terminal & Express Billing",
    icon: Store,
    color: "blue",
    aliases: [
      "pos",
      "point of sale",
      "terminal",
      "cashier",
      "register",
      "express",
      "checkout",
      "收银",
      "レジ",
    ],
  },
  {
    id: "customers",
    labelKey: "admin.customer",
    defaultLabel: "Customer Directory",
    description: "Customer CRM Profiles, VIP Rewards & History",
    icon: Users,
    color: "indigo",
    aliases: [
      "customer",
      "customers",
      "client",
      "clients",
      "user",
      "users",
      "guest",
      "guests",
      "crm",
      "vip",
      "loyalty",
      "客户",
      "顧客",
    ],
  },
  {
    id: "analytics",
    labelKey: "admin.analytics",
    defaultLabel: "Analytics",
    description: "Financial Performance, Sales Curves & Margin Intelligence",
    icon: BarChart3,
    color: "purple",
    aliases: [
      "analytic",
      "analytics",
      "stats",
      "metrics",
      "financial",
      "growth",
      "margin",
      "trend",
      "数据分析",
      "分析",
    ],
  },
  {
    id: "station",
    labelKey: "admin.station",
    defaultLabel: "Kitchen",
    description: "Kitchen Stations, Line Cooks, Shifts & Prep Queues (Grill, Pizza, Wok)",
    icon: ChefHat,
    color: "emerald",
    aliases: [
      "kitchen",
      "kitchens",
      "kitchen stations",
      "cook",
      "cooks",
      "line cook",
      "chef",
      "shifts",
      "station",
      "stations",
      "grill",
      "woodfire",
      "wok",
      "prep",
    ],
  },
  {
    id: "roles",
    labelKey: "admin.role",
    defaultLabel: "Role Permissions",
    description: "Staff Permissions, RBAC Matrix & User Roles",
    icon: ShieldCheck,
    color: "teal",
    aliases: [
      "role",
      "roles",
      "staff",
      "permission",
      "permissions",
      "rbac",
      "manager",
      "admin role",
      "access",
      "角色权限",
      "ロール",
    ],
  },
  {
    id: "settings",
    labelKey: "admin.setting",
    defaultLabel: "Setting",
    description: "Store Profile, Tax Rates & Hardware Terminal Config",
    icon: Settings,
    color: "slate",
    aliases: [
      "setting",
      "settings",
      "config",
      "configuration",
      "store",
      "tax",
      "printer",
      "hardware",
      "terminal config",
      "系统设置",
      "設定",
    ],
  },
];

const POPULAR_DISHES = [
  { id: "p1", name: "Truffle Burrata Margherita", category: "Pizza", price: 18.5 },
  { id: "p2", name: "Pepperoni Diavola Crisp", category: "Pizza", price: 17.0 },
  { id: "b1", name: "Truffle Wagyu Melt Burger", category: "Burgers", price: 16.5 },
  { id: "b2", name: "Crispy Korean Kimchi Chicken", category: "Burgers", price: 13.5 },
  { id: "s1", name: "Norwegian Salmon Poke Bowl", category: "Seafood", price: 16.5 },
  { id: "pa1", name: "Truffle Carbonara Fettuccine", category: "Pasta", price: 18.0 },
  { id: "sa1", name: "Mediterranean Quinoa Salad", category: "Salads", price: 12.5 },
];

const POPULAR_CUSTOMERS = [
  { id: "c1", name: "Alex Vance", email: "alex.vance@example.com", phone: "+855 12 345 678", role: "Gold Member" },
  { id: "c2", name: "Sarah Connor", email: "sarah.c@sky.net", phone: "+855 92 110 220", role: "Super Admin / VIP" },
  { id: "c3", name: "David Kim", email: "david.kim@seoul.kr", phone: "+855 77 443 322", role: "Silver Member" },
  { id: "c4", name: "Lisa Wong", email: "lisa.wong@hk.com", phone: "+855 88 990 112", role: "VIP Member" },
];

export default function AdminGlobalSearch({
  searchQuery,
  setSearchQuery,
  onNavigateTab,
  onSelectOrder,
}: AdminGlobalSearchProps) {
  const { t } = useLanguage();
  const { orders } = useOrders();
  const [isOpen, setIsOpen] = useState(false);
  const [highlightedIndex, setHighlightedIndex] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const cleanQuery = searchQuery.trim().toLowerCase();

  // Close dropdown on click outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Keyboard shortcut: Cmd+K / Ctrl+K to focus search input
  useEffect(() => {
    function handleGlobalKeyDown(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        inputRef.current?.focus();
        setIsOpen(true);
      }
    }
    window.addEventListener("keydown", handleGlobalKeyDown);
    return () => window.removeEventListener("keydown", handleGlobalKeyDown);
  }, []);

  // Compute matching sections
  const matchingTabs = useMemo(() => {
    if (!cleanQuery) return [];
    return TABS_CONFIG.filter((tab) => {
      const localizedLabel = t(tab.labelKey, tab.defaultLabel).toLowerCase();
      const defaultLabel = tab.defaultLabel.toLowerCase();
      const matchesLabel =
        defaultLabel.includes(cleanQuery) || localizedLabel.includes(cleanQuery);
      const matchesAliases = tab.aliases.some((alias) =>
        alias.toLowerCase().includes(cleanQuery)
      );
      const matchesDesc = tab.description.toLowerCase().includes(cleanQuery);
      return matchesLabel || matchesAliases || matchesDesc;
    });
  }, [cleanQuery, t]);

  const matchingOrders = useMemo(() => {
    if (!cleanQuery) return [];
    return orders
      .filter((order) => {
        const orderNum = (order.orderNumber || "").toLowerCase();
        const custName = (order.customer?.name || "").toLowerCase();
        const custPhone = (order.customer?.phone || "").toLowerCase();
        const items = (order.items || [])
          .map((i) => i.name.toLowerCase())
          .join(" ");

        return (
          orderNum.includes(cleanQuery) ||
          custName.includes(cleanQuery) ||
          custPhone.includes(cleanQuery) ||
          items.includes(cleanQuery)
        );
      })
      .slice(0, 4);
  }, [cleanQuery, orders]);

  const matchingDishes = useMemo(() => {
    if (!cleanQuery) return [];
    return POPULAR_DISHES.filter(
      (dish) =>
        dish.name.toLowerCase().includes(cleanQuery) ||
        dish.category.toLowerCase().includes(cleanQuery)
    ).slice(0, 3);
  }, [cleanQuery]);

  const matchingCustomers = useMemo(() => {
    if (!cleanQuery) return [];
    return POPULAR_CUSTOMERS.filter(
      (c) =>
        c.name.toLowerCase().includes(cleanQuery) ||
        c.email.toLowerCase().includes(cleanQuery) ||
        c.phone.includes(cleanQuery)
    ).slice(0, 2);
  }, [cleanQuery]);

  // Combined flat list for keyboard navigation
  const allResults = useMemo(() => {
    const list: Array<{
      type: "tab" | "order" | "dish" | "customer";
      data: any;
    }> = [];
    matchingTabs.forEach((t) => list.push({ type: "tab", data: t }));
    matchingOrders.forEach((o) => list.push({ type: "order", data: o }));
    matchingDishes.forEach((d) => list.push({ type: "dish", data: d }));
    matchingCustomers.forEach((c) => list.push({ type: "customer", data: c }));
    return list;
  }, [matchingTabs, matchingOrders, matchingDishes, matchingCustomers]);

  // Reset highlight index when results change
  useEffect(() => {
    setHighlightedIndex(0);
  }, [allResults.length]);

  const handleSelectTab = (tabId: AdminTab) => {
    if (onNavigateTab) {
      onNavigateTab(tabId);
    }
    setSearchQuery("");
    setIsOpen(false);
    inputRef.current?.blur();
  };

  const handleSelectOrder = (order: Order) => {
    if (onNavigateTab) {
      onNavigateTab("orders");
    }
    if (onSelectOrder) {
      onSelectOrder(order);
    }
    setSearchQuery(order.orderNumber || "");
    setIsOpen(false);
    inputRef.current?.blur();
  };

  const handleSelectDish = (dish: any) => {
    if (onNavigateTab) {
      onNavigateTab("dishes");
    }
    setSearchQuery(dish.name);
    setIsOpen(false);
    inputRef.current?.blur();
  };

  const handleSelectCustomer = (customer: any) => {
    if (onNavigateTab) {
      onNavigateTab("customers");
    }
    setSearchQuery(customer.name);
    setIsOpen(false);
    inputRef.current?.blur();
  };

  const executeResult = (item: { type: string; data: any }) => {
    if (!item) return;
    if (item.type === "tab") handleSelectTab(item.data.id);
    else if (item.type === "order") handleSelectOrder(item.data);
    else if (item.type === "dish") handleSelectDish(item.data);
    else if (item.type === "customer") handleSelectCustomer(item.data);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setIsOpen(true);
      setHighlightedIndex((prev) =>
        prev < allResults.length - 1 ? prev + 1 : 0
      );
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setIsOpen(true);
      setHighlightedIndex((prev) =>
        prev > 0 ? prev - 1 : Math.max(0, allResults.length - 1)
      );
    } else if (e.key === "Enter") {
      e.preventDefault();
      if (allResults.length > 0 && allResults[highlightedIndex]) {
        executeResult(allResults[highlightedIndex]);
      } else if (cleanQuery) {
        // Smart fallback on Enter:
        // 1. If starts with #, ord, or is numeric -> go to orders
        if (
          cleanQuery.startsWith("#") ||
          cleanQuery.startsWith("ord") ||
          /^\d+$/.test(cleanQuery)
        ) {
          if (onNavigateTab) onNavigateTab("orders");
        } else if (cleanQuery.includes("report")) {
          handleSelectTab("reports");
        } else if (cleanQuery.includes("order")) {
          handleSelectTab("orders");
        } else if (cleanQuery.includes("dish") || cleanQuery.includes("food")) {
          handleSelectTab("dishes");
        } else if (cleanQuery.includes("pos") || cleanQuery.includes("terminal")) {
          handleSelectTab("pos");
        } else if (cleanQuery.includes("customer")) {
          handleSelectTab("customers");
        } else if (cleanQuery.includes("stat")) {
          handleSelectTab("station");
        } else if (cleanQuery.includes("role")) {
          handleSelectTab("roles");
        } else if (cleanQuery.includes("set")) {
          handleSelectTab("settings");
        } else if (cleanQuery.includes("ana")) {
          handleSelectTab("analytics");
        } else if (cleanQuery.includes("dash")) {
          handleSelectTab("dashboard");
        }
        setIsOpen(false);
      }
    } else if (e.key === "Escape") {
      setIsOpen(false);
      inputRef.current?.blur();
    }
  };

  return (
    <div
      ref={containerRef}
      className="relative w-full max-w-[150px] xs:max-w-[210px] sm:max-w-xs md:max-w-md lg:max-w-lg transition-all"
    >
      {/* Search Input Bar */}
      <div className="relative flex items-center">
        <Search className="w-3.5 h-3.5 sm:w-4 sm:h-4 absolute left-2.5 sm:left-3.5 text-gray-400 pointer-events-none transition-colors" />

        <input
          ref={inputRef}
          type="text"
          value={searchQuery}
          onFocus={() => setIsOpen(true)}
          onChange={(e) => {
            setSearchQuery(e.target.value);
            setIsOpen(true);
          }}
          onKeyDown={handleKeyDown}
          placeholder={t(
            "admin.search_placeholder",
            "Search orders, dishes, reports..."
          )}
          className="w-full pl-8 sm:pl-9 pr-14 sm:pr-16 py-1.5 sm:py-2 bg-gray-50/80 dark:bg-slate-800/90 hover:bg-white dark:hover:bg-slate-800 focus:bg-white dark:focus:bg-slate-800 text-xs sm:text-sm text-gray-800 dark:text-slate-100 placeholder:text-gray-400 dark:placeholder:text-slate-400 rounded-xl border border-gray-200/90 dark:border-slate-700 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 outline-none transition-all truncate"
        />

        {/* Right Action: Clear Button & Keyboard Shortcut badge */}
        <div className="absolute right-1.5 sm:right-2 flex items-center gap-1">
          {searchQuery ? (
            <button
              onClick={() => {
                setSearchQuery("");
                inputRef.current?.focus();
              }}
              className="p-1 hover:bg-gray-200/80 rounded-md text-gray-400 hover:text-gray-700 transition-colors cursor-pointer"
              title="Clear search"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          ) : (
            <kbd className="hidden md:inline-flex items-center px-1.5 py-0.5 text-[10px] font-mono font-medium text-gray-400 dark:text-slate-400 bg-gray-100 dark:bg-slate-700 border border-gray-200 dark:border-slate-600 rounded-md shadow-2xs pointer-events-none">
              ⌘K
            </kbd>
          )}
        </div>
      </div>

      {/* Floating Responsive Command Palette / Dropdown */}
      {isOpen && (
        <div className="absolute left-0 sm:left-auto sm:right-0 md:left-0 top-full mt-2 w-[calc(100vw-28px)] xs:w-[360px] sm:w-[460px] md:w-[520px] max-w-[92vw] bg-white rounded-2xl shadow-2xl border border-gray-100 z-50 overflow-hidden animate-fadeIn backdrop-blur-xl">
          {/* Header bar */}
          <div className="px-4 py-2.5 bg-gray-50/90 border-b border-gray-100 flex items-center justify-between text-[11px] text-gray-500">
            <span className="font-semibold text-gray-700 flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
              {cleanQuery ? (
                <>
                  Results for &ldquo;
                  <span className="text-emerald-700 font-bold">
                    {searchQuery}
                  </span>
                  &rdquo;
                </>
              ) : (
                "Quick Jump to Sidebar Tabs"
              )}
            </span>
            <span className="hidden xs:inline text-gray-400">
              Press <kbd className="font-mono bg-white px-1 rounded border border-gray-200">↵</kbd> to jump
            </span>
          </div>

          <div className="max-h-[380px] overflow-y-auto divide-y divide-gray-50 p-1.5">
            {/* If query is EMPTY: Show Quick-Access Grid of Sidebar Tabs */}
            {!cleanQuery && (
              <div className="p-2 space-y-3">
                <div className="text-[11px] font-bold text-gray-400 uppercase tracking-wider px-1">
                  Sidebar Sections
                </div>
                <div className="grid grid-cols-2 gap-1.5">
                  {TABS_CONFIG.map((tab) => {
                    const IconComponent = tab.icon;
                    return (
                      <button
                        key={tab.id}
                        onClick={() => handleSelectTab(tab.id)}
                        className="flex items-center gap-2 p-2 rounded-xl hover:bg-emerald-50/70 text-left transition-colors group cursor-pointer border border-transparent hover:border-emerald-200/60"
                      >
                        <div className="w-7 h-7 rounded-lg bg-gray-100 group-hover:bg-emerald-600 group-hover:text-white text-gray-600 flex items-center justify-center shrink-0 transition-colors">
                          <IconComponent className="w-3.5 h-3.5" />
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="text-xs font-bold text-gray-800 group-hover:text-emerald-950 truncate">
                            {t(tab.labelKey, tab.defaultLabel)}
                          </div>
                          <div className="text-[10px] text-gray-400 truncate">
                            {tab.id === "orders" ? "12 active" : tab.id === "dishes" ? "6 items" : "Sidebar Tab"}
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Section 1: Matching Sidebar Tabs */}
            {cleanQuery && matchingTabs.length > 0 && (
              <div className="py-1">
                <div className="text-[10px] font-bold uppercase tracking-wider text-emerald-700 px-3 py-1 flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                  Sidebar Navigation ({matchingTabs.length})
                </div>
                {matchingTabs.map((tab) => {
                  const IconComponent = tab.icon;
                  const itemIndex = allResults.findIndex(
                    (r) => r.type === "tab" && r.data.id === tab.id
                  );
                  const isHighlighted = itemIndex === highlightedIndex;

                  return (
                    <button
                      key={`tab-${tab.id}`}
                      onClick={() => handleSelectTab(tab.id)}
                      onMouseEnter={() => setHighlightedIndex(itemIndex)}
                      className={`w-full flex items-center justify-between gap-3 px-3 py-2 rounded-xl text-left transition-all cursor-pointer ${
                        isHighlighted
                          ? "bg-emerald-50 text-emerald-950 shadow-2xs"
                          : "hover:bg-gray-50 text-gray-700"
                      }`}
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <div
                          className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 transition-colors ${
                            isHighlighted
                              ? "bg-emerald-600 text-white shadow-xs"
                              : "bg-gray-100 text-gray-600"
                          }`}
                        >
                          <IconComponent className="w-4 h-4" />
                        </div>
                        <div className="min-w-0">
                          <div className="text-xs sm:text-sm font-bold truncate flex items-center gap-2">
                            <span>{t(tab.labelKey, tab.defaultLabel)}</span>
                            <span className="text-[10px] font-semibold text-emerald-700 bg-emerald-100/80 px-1.5 py-0.2 rounded-full">
                              Sidebar Tab
                            </span>
                          </div>
                          <div className="text-[11px] text-gray-400 truncate">
                            {tab.description}
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center gap-1 text-[11px] font-bold text-emerald-600 shrink-0">
                        <span className="hidden sm:inline">Go to Sidebar</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </div>
                    </button>
                  );
                })}
              </div>
            )}

            {/* Section 2: Matching Orders */}
            {cleanQuery && matchingOrders.length > 0 && (
              <div className="py-1">
                <div className="text-[10px] font-bold uppercase tracking-wider text-blue-700 px-3 py-1 flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-500" />
                  Matching Orders ({matchingOrders.length})
                </div>
                {matchingOrders.map((order) => {
                  const itemIndex = allResults.findIndex(
                    (r) => r.type === "order" && r.data.id === order.id
                  );
                  const isHighlighted = itemIndex === highlightedIndex;

                  return (
                    <button
                      key={`order-${order.id}`}
                      onClick={() => handleSelectOrder(order)}
                      onMouseEnter={() => setHighlightedIndex(itemIndex)}
                      className={`w-full flex items-center justify-between gap-3 px-3 py-2 rounded-xl text-left transition-all cursor-pointer ${
                        isHighlighted
                          ? "bg-blue-50 text-blue-950 shadow-2xs"
                          : "hover:bg-gray-50 text-gray-700"
                      }`}
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <div
                          className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 ${
                            isHighlighted
                              ? "bg-blue-600 text-white shadow-xs"
                              : "bg-blue-50 text-blue-600"
                          }`}
                        >
                          <ShoppingBag className="w-4 h-4" />
                        </div>
                        <div className="min-w-0">
                          <div className="text-xs sm:text-sm font-bold truncate flex items-center gap-1.5">
                            <span className="font-mono">#{order.orderNumber}</span>
                            <span className="text-gray-400 font-normal">•</span>
                            <span className="text-gray-800">{order.customer?.name}</span>
                          </div>
                          <div className="text-[11px] text-gray-400 truncate flex items-center gap-2">
                            <span>${(order.bill?.total || 0).toFixed(2)}</span>
                            <span>•</span>
                            <span className="text-amber-600 font-medium">
                              {order.status}
                            </span>
                          </div>
                        </div>
                      </div>

                      <span className="text-[10px] font-bold text-blue-600 bg-blue-100/80 px-2 py-0.5 rounded-full shrink-0">
                        Inspect Order
                      </span>
                    </button>
                  );
                })}
              </div>
            )}

            {/* Section 3: Matching Dishes */}
            {cleanQuery && matchingDishes.length > 0 && (
              <div className="py-1">
                <div className="text-[10px] font-bold uppercase tracking-wider text-orange-700 px-3 py-1 flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-orange-500" />
                  Menu Dishes ({matchingDishes.length})
                </div>
                {matchingDishes.map((dish) => {
                  const itemIndex = allResults.findIndex(
                    (r) => r.type === "dish" && r.data.id === dish.id
                  );
                  const isHighlighted = itemIndex === highlightedIndex;

                  return (
                    <button
                      key={`dish-${dish.id}`}
                      onClick={() => handleSelectDish(dish)}
                      onMouseEnter={() => setHighlightedIndex(itemIndex)}
                      className={`w-full flex items-center justify-between gap-3 px-3 py-2 rounded-xl text-left transition-all cursor-pointer ${
                        isHighlighted
                          ? "bg-orange-50 text-orange-950 shadow-2xs"
                          : "hover:bg-gray-50 text-gray-700"
                      }`}
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <div className="w-8 h-8 rounded-xl bg-orange-50 text-orange-600 flex items-center justify-center shrink-0">
                          <UtensilsCrossed className="w-4 h-4" />
                        </div>
                        <div className="min-w-0">
                          <div className="text-xs sm:text-sm font-bold text-gray-800 truncate">
                            {dish.name}
                          </div>
                          <div className="text-[11px] text-gray-400 truncate">
                            {dish.category} • ${dish.price.toFixed(2)}
                          </div>
                        </div>
                      </div>
                      <span className="text-[10px] font-bold text-orange-600 bg-orange-100/80 px-2 py-0.5 rounded-full shrink-0">
                        Dishes Sidebar
                      </span>
                    </button>
                  );
                })}
              </div>
            )}

            {/* Section 4: Matching Customers */}
            {cleanQuery && matchingCustomers.length > 0 && (
              <div className="py-1">
                <div className="text-[10px] font-bold uppercase tracking-wider text-indigo-700 px-3 py-1 flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-indigo-500" />
                  Customers ({matchingCustomers.length})
                </div>
                {matchingCustomers.map((cust) => {
                  const itemIndex = allResults.findIndex(
                    (r) => r.type === "customer" && r.data.id === cust.id
                  );
                  const isHighlighted = itemIndex === highlightedIndex;

                  return (
                    <button
                      key={`cust-${cust.id}`}
                      onClick={() => handleSelectCustomer(cust)}
                      onMouseEnter={() => setHighlightedIndex(itemIndex)}
                      className={`w-full flex items-center justify-between gap-3 px-3 py-2 rounded-xl text-left transition-all cursor-pointer ${
                        isHighlighted
                          ? "bg-indigo-50 text-indigo-950 shadow-2xs"
                          : "hover:bg-gray-50 text-gray-700"
                      }`}
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <div className="w-8 h-8 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center shrink-0">
                          <Users className="w-4 h-4" />
                        </div>
                        <div className="min-w-0">
                          <div className="text-xs sm:text-sm font-bold text-gray-800 truncate">
                            {cust.name}
                          </div>
                          <div className="text-[11px] text-gray-400 truncate">
                            {cust.email} • {cust.role}
                          </div>
                        </div>
                      </div>
                      <span className="text-[10px] font-bold text-indigo-600 bg-indigo-100/80 px-2 py-0.5 rounded-full shrink-0">
                        Customer CRM
                      </span>
                    </button>
                  );
                })}
              </div>
            )}

            {/* Empty State: If query entered but no results match */}
            {cleanQuery && allResults.length === 0 && (
              <div className="p-6 text-center space-y-3">
                <div className="w-10 h-10 rounded-2xl bg-gray-100 text-gray-400 flex items-center justify-center mx-auto">
                  <Search className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs sm:text-sm font-bold text-gray-800">
                    No direct matches for &ldquo;{searchQuery}&rdquo;
                  </div>
                  <div className="text-[11px] text-gray-400 mt-1 max-w-xs mx-auto">
                    Try searching for sidebar tabs like <strong className="text-emerald-700">&ldquo;order&rdquo;</strong>, <strong className="text-emerald-700">&ldquo;report&rdquo;</strong>, <strong className="text-emerald-700">&ldquo;dish&rdquo;</strong>, or an order number.
                  </div>
                </div>
                <div className="pt-2 flex flex-wrap items-center justify-center gap-1.5">
                  <button
                    onClick={() => handleSelectTab("orders")}
                    className="px-2.5 py-1 bg-emerald-50 hover:bg-emerald-100 text-emerald-800 text-[11px] font-bold rounded-lg transition-colors cursor-pointer"
                  >
                    Go to Order Queue →
                  </button>
                  <button
                    onClick={() => handleSelectTab("reports")}
                    className="px-2.5 py-1 bg-amber-50 hover:bg-amber-100 text-amber-800 text-[11px] font-bold rounded-lg transition-colors cursor-pointer"
                  >
                    Go to Reports →
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Footer Bar */}
          <div className="px-4 py-2 bg-gray-50 border-t border-gray-100 flex items-center justify-between text-[10px] text-gray-400">
            <span className="flex items-center gap-2">
              <span>↑↓ Navigate</span>
              <span>•</span>
              <span>↵ Jump to Sidebar</span>
              <span>•</span>
              <span>Esc Close</span>
            </span>
            <span className="font-semibold text-emerald-700">TastyByte Admin Search</span>
          </div>
        </div>
      )}
    </div>
  );
}
