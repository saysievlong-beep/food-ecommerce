"use client";

import React, { useState, useEffect, useMemo } from "react";
import {
  Layers,
  Plus,
  Search,
  Filter,
  Grid3X3,
  List,
  Sparkles,
  TrendingUp,
  Package,
  UtensilsCrossed,
  Edit2,
  Trash2,
  CheckCircle2,
  XCircle,
  Eye,
  ArrowRight,
  Pizza,
  Sandwich,
  Fish,
  Soup,
  Salad,
  Leaf,
  CupSoda,
  IceCream,
  Coffee,
  Flame,
  Award,
  AlertCircle,
  ChevronRight,
} from "lucide-react";
import { AdminTab } from "./AdminSidebar";

export interface CategoryItem {
  id: string;
  name: string;
  slug: string;
  description: string;
  itemCount: number;
  totalRevenue: number;
  monthlyGrowth: number;
  iconName: string;
  colorScheme: string;
  badge?: string;
  status: "Active" | "Featured" | "Inactive";
  displayOrder: number;
  image?: string;
}

const INITIAL_CATEGORIES: CategoryItem[] = [
  {
    id: "cat-pizza",
    name: "Pizza",
    slug: "pizza",
    description: "Wood-fired artisanal sourdough pizzas with premium buffalo mozzarella & truffle drizzle.",
    itemCount: 18,
    totalRevenue: 14280,
    monthlyGrowth: 14.8,
    iconName: "Pizza",
    colorScheme: "from-amber-500/20 to-orange-500/20 text-orange-600 border-orange-200",
    badge: "Bestseller",
    status: "Featured",
    displayOrder: 1,
    image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: "cat-burgers",
    name: "Burgers",
    slug: "burgers",
    description: "Handmade brioche buns, double Wagyu smash patties with aged cheddar and secret relish.",
    itemCount: 14,
    totalRevenue: 9840,
    monthlyGrowth: 8.4,
    iconName: "Sandwich",
    colorScheme: "from-red-500/20 to-rose-500/20 text-rose-600 border-rose-200",
    badge: "Trending",
    status: "Active",
    displayOrder: 2,
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: "cat-sushi",
    name: "Sushi",
    slug: "sushi",
    description: "Freshly sliced sashimi, specialty nigiri & Tokyo dragon rolls with real Japanese wasabi.",
    itemCount: 22,
    totalRevenue: 18920,
    monthlyGrowth: 22.5,
    iconName: "Fish",
    colorScheme: "from-blue-500/20 to-cyan-500/20 text-cyan-600 border-cyan-200",
    badge: "Chef Special",
    status: "Featured",
    displayOrder: 3,
    image: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: "cat-soups",
    name: "Soups",
    slug: "soups",
    description: "Slow-simmered rich broths, tonkotsu ramen, aromatic tom yum, and creamy forest chowders.",
    itemCount: 9,
    totalRevenue: 4320,
    monthlyGrowth: 5.2,
    iconName: "Soup",
    colorScheme: "from-amber-600/20 to-yellow-500/20 text-amber-700 border-amber-200",
    badge: "Seasonal",
    status: "Active",
    displayOrder: 4,
    image: "https://images.unsplash.com/photo-1547592166-23ac45744acd?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: "cat-salads",
    name: "Salads",
    slug: "salads",
    description: "Crisp organic garden greens, Mediterranean quinoa bowls, and Greek feta toss.",
    itemCount: 16,
    totalRevenue: 6450,
    monthlyGrowth: 11.0,
    iconName: "Salad",
    colorScheme: "from-emerald-500/20 to-green-500/20 text-emerald-600 border-emerald-200",
    badge: "Healthy",
    status: "Active",
    displayOrder: 5,
    image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: "cat-vegan",
    name: "Vegan",
    slug: "vegan",
    description: "100% plant-based delicacies, crispy oyster mushroom wings and cauliflower steaks.",
    itemCount: 11,
    totalRevenue: 5810,
    monthlyGrowth: 17.3,
    iconName: "Leaf",
    colorScheme: "from-teal-500/20 to-emerald-500/20 text-teal-600 border-teal-200",
    badge: "Plant-Based",
    status: "Active",
    displayOrder: 6,
    image: "https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: "cat-drinks",
    name: "Drinks",
    slug: "drinks",
    description: "Craft mocktails, artisan cold brew matcha, sparkling yuzu, and fresh fruit sodas.",
    itemCount: 20,
    totalRevenue: 7900,
    monthlyGrowth: 9.6,
    iconName: "CupSoda",
    colorScheme: "from-purple-500/20 to-indigo-500/20 text-purple-600 border-purple-200",
    badge: "Refreshments",
    status: "Active",
    displayOrder: 7,
    image: "https://images.unsplash.com/photo-1551024709-8f23befc6f87?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: "cat-desserts",
    name: "Desserts",
    slug: "desserts",
    description: "Decadent Valrhona molten lava cakes, pistachio tiramisu, and matcha Basque cheesecake.",
    itemCount: 18,
    totalRevenue: 8240,
    monthlyGrowth: 13.1,
    iconName: "IceCream",
    colorScheme: "from-pink-500/20 to-rose-500/20 text-pink-600 border-pink-200",
    badge: "Sweet Treats",
    status: "Active",
    displayOrder: 8,
    image: "https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&w=600&q=80",
  },
];

const ICON_MAP: Record<string, any> = {
  Pizza,
  Sandwich,
  Fish,
  Soup,
  Salad,
  Leaf,
  CupSoda,
  IceCream,
  Coffee,
  Flame,
  Layers,
  UtensilsCrossed,
};

interface CategoriesTabProps {
  searchFilter?: string;
  onNavigateTab?: (tab: AdminTab) => void;
}

export default function CategoriesTab({
  searchFilter = "",
  onNavigateTab,
}: CategoriesTabProps) {
  const [categories, setCategories] = useState<CategoryItem[]>(() => {
    if (typeof window !== "undefined") {
      try {
        const stored = localStorage.getItem("tastybyte_admin_categories_v1");
        if (stored) {
          const parsed = JSON.parse(stored);
          if (Array.isArray(parsed) && parsed.length > 0) return parsed;
        }
      } catch {
        // ignore
      }
    }
    return INITIAL_CATEGORIES;
  });

  const [localSearch, setLocalSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("All");
  const [viewMode, setViewMode] = useState<"grid" | "table">("grid");
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [editingCategory, setEditingCategory] = useState<CategoryItem | null>(null);

  useEffect(() => {
    if (!isAddModalOpen) return;
    const origBody = document.body.style.overflow;
    const origHtml = document.documentElement.style.overflow;
    const origPadding = document.body.style.paddingRight;
    const scrollbarWidth =
      window.innerWidth - document.documentElement.clientWidth;

    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";
    if (scrollbarWidth > 0) {
      document.body.style.paddingRight = `${scrollbarWidth}px`;
    }

    return () => {
      document.body.style.overflow = origBody;
      document.documentElement.style.overflow = origHtml;
      document.body.style.paddingRight = origPadding;
    };
  }, [isAddModalOpen]);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // New category form state
  const [formName, setFormName] = useState("");
  const [formSlug, setFormSlug] = useState("");
  const [formDesc, setFormDesc] = useState("");
  const [formIcon, setFormIcon] = useState("Layers");
  const [formBadge, setFormBadge] = useState("");
  const [formStatus, setFormStatus] = useState<"Active" | "Featured" | "Inactive">("Active");
  const [formImage, setFormImage] = useState("");

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  const persistCategories = (data: CategoryItem[]) => {
    setCategories(data);
    try {
      localStorage.setItem("tastybyte_admin_categories_v1", JSON.stringify(data));
    } catch {
      // ignore
    }
  };

  const activeSearch = searchFilter || localSearch;

  const filteredCategories = useMemo(() => {
    return categories.filter((c) => {
      const matchSearch =
        !activeSearch ||
        c.name.toLowerCase().includes(activeSearch.toLowerCase()) ||
        c.description.toLowerCase().includes(activeSearch.toLowerCase()) ||
        c.slug.toLowerCase().includes(activeSearch.toLowerCase());

      const matchStatus =
        statusFilter === "All" ||
        (statusFilter === "Featured" && c.status === "Featured") ||
        (statusFilter === "Active" && (c.status === "Active" || c.status === "Featured")) ||
        (statusFilter === "Inactive" && c.status === "Inactive");

      return matchSearch && matchStatus;
    });
  }, [categories, activeSearch, statusFilter]);

  // Aggregate stats
  const totalCategories = categories.length;
  const totalItems = categories.reduce((sum, c) => sum + c.itemCount, 0);
  const totalRevenue = categories.reduce((sum, c) => sum + c.totalRevenue, 0);
  const topCategory = [...categories].sort((a, b) => b.totalRevenue - a.totalRevenue)[0];

  const handleOpenAddModal = () => {
    setEditingCategory(null);
    setFormName("");
    setFormSlug("");
    setFormDesc("");
    setFormIcon("Pizza");
    setFormBadge("");
    setFormStatus("Active");
    setFormImage("");
    setIsAddModalOpen(true);
  };

  const handleOpenEditModal = (cat: CategoryItem) => {
    setEditingCategory(cat);
    setFormName(cat.name);
    setFormSlug(cat.slug);
    setFormDesc(cat.description);
    setFormIcon(cat.iconName || "Layers");
    setFormBadge(cat.badge || "");
    setFormStatus(cat.status);
    setFormImage(cat.image || "");
    setIsAddModalOpen(true);
  };

  const handleSaveCategory = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formName.trim()) return;

    const slug =
      formSlug.trim() ||
      formName.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

    if (editingCategory) {
      const updated = categories.map((c) =>
        c.id === editingCategory.id
          ? {
              ...c,
              name: formName.trim(),
              slug,
              description: formDesc.trim(),
              iconName: formIcon,
              badge: formBadge.trim() || undefined,
              status: formStatus,
              image: formImage.trim() || c.image,
            }
          : c
      );
      persistCategories(updated);
      showToast(`Updated category "${formName.trim()}"`);
    } else {
      const newCat: CategoryItem = {
        id: `cat-${Date.now()}`,
        name: formName.trim(),
        slug,
        description: formDesc.trim() || "Delicious selection of fresh culinary items.",
        itemCount: 0,
        totalRevenue: 0,
        monthlyGrowth: 0,
        iconName: formIcon,
        colorScheme: "from-emerald-500/20 to-teal-500/20 text-emerald-600 border-emerald-200",
        badge: formBadge.trim() || undefined,
        status: formStatus,
        displayOrder: categories.length + 1,
        image:
          formImage.trim() ||
          "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=600&q=80",
      };
      persistCategories([...categories, newCat]);
      showToast(`Created new category "${formName.trim()}"`);
    }

    setIsAddModalOpen(false);
  };

  const handleDeleteCategory = (catId: string, name: string) => {
    if (confirm(`Are you sure you want to delete category "${name}"?`)) {
      const updated = categories.filter((c) => c.id !== catId);
      persistCategories(updated);
      showToast(`Deleted category "${name}"`);
    }
  };

  const handleToggleStatus = (cat: CategoryItem) => {
    const nextStatus: "Active" | "Featured" | "Inactive" =
      cat.status === "Inactive" ? "Active" : cat.status === "Active" ? "Featured" : "Inactive";
    const updated = categories.map((c) => (c.id === cat.id ? { ...c, status: nextStatus } : c));
    persistCategories(updated);
    showToast(`Status changed to ${nextStatus}`);
  };

  return (
    <div className="space-y-6">
      {/* Toast Alert */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 flex items-center gap-2 px-4 py-3 bg-slate-900 text-white rounded-xl shadow-2xl border border-emerald-500/30 animate-in fade-in slide-in-from-bottom-3 duration-200">
          <CheckCircle2 className="w-5 h-5 text-emerald-400" />
          <span className="text-sm font-semibold">{toastMessage}</span>
        </div>
      )}

      {/* Top Banner & KPI Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Card 1: Total Categories */}
        <div className="bg-white dark:bg-slate-900 rounded-2xl p-4 border border-slate-100 dark:border-slate-800 shadow-xs flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
            <Layers className="w-6 h-6" />
          </div>
          <div>
            <div className="text-xs font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider">
              Total Categories
            </div>
            <div className="text-2xl font-black text-slate-900 dark:text-white">
              {totalCategories}
            </div>
            <div className="text-[11px] text-emerald-600 dark:text-emerald-400 font-medium flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" /> All taxonomies active
            </div>
          </div>
        </div>

        {/* Card 2: Categorized Dish Items */}
        <div className="bg-white dark:bg-slate-900 rounded-2xl p-4 border border-slate-100 dark:border-slate-800 shadow-xs flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-teal-50 dark:bg-teal-950/40 text-teal-600 dark:text-teal-400 flex items-center justify-center">
            <Package className="w-6 h-6" />
          </div>
          <div>
            <div className="text-xs font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider">
              Assigned Products
            </div>
            <div className="text-2xl font-black text-slate-900 dark:text-white">
              {totalItems} items
            </div>
            <div className="text-[11px] text-slate-500 dark:text-slate-400 font-medium">
              Avg {Math.round(totalItems / (totalCategories || 1))} items / category
            </div>
          </div>
        </div>

        {/* Card 3: Highest Revenue Category */}
        <div className="bg-white dark:bg-slate-900 rounded-2xl p-4 border border-slate-100 dark:border-slate-800 shadow-xs flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-amber-50 dark:bg-amber-950/40 text-amber-600 dark:text-amber-400 flex items-center justify-center">
            <Award className="w-6 h-6" />
          </div>
          <div>
            <div className="text-xs font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider">
              Top Category
            </div>
            <div className="text-2xl font-black text-slate-900 dark:text-white truncate max-w-[130px]">
              {topCategory?.name || "Sushi"}
            </div>
            <div className="text-[11px] text-amber-600 dark:text-amber-400 font-medium flex items-center gap-1">
              <TrendingUp className="w-3 h-3" /> ${topCategory?.totalRevenue?.toLocaleString()} sales
            </div>
          </div>
        </div>

        {/* Card 4: Catalog Revenue */}
        <div className="bg-white dark:bg-slate-900 rounded-2xl p-4 border border-slate-100 dark:border-slate-800 shadow-xs flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-cyan-50 dark:bg-cyan-950/40 text-cyan-600 dark:text-cyan-400 flex items-center justify-center">
            <TrendingUp className="w-6 h-6" />
          </div>
          <div>
            <div className="text-xs font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider">
              Monthly Velocity
            </div>
            <div className="text-2xl font-black text-slate-900 dark:text-white">
              ${totalRevenue.toLocaleString()}
            </div>
            <div className="text-[11px] text-cyan-600 dark:text-cyan-400 font-medium">
              +14.2% vs previous period
            </div>
          </div>
        </div>
      </div>

      {/* Controls & Filter Bar */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl p-4 border border-slate-100 dark:border-slate-800 shadow-xs flex flex-col md:flex-row items-center justify-between gap-4">
        {/* Left: Search input */}
        <div className="relative w-full md:w-80">
          <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder="Search categories..."
            value={localSearch}
            onChange={(e) => setLocalSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2 text-xs rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-100 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all"
          />
        </div>

        {/* Center / Right: Filter pills, view toggle, and Add Button */}
        <div className="flex flex-wrap items-center gap-2.5 w-full md:w-auto justify-between md:justify-end">
          {/* Status filters */}
          <div className="flex items-center gap-1 bg-slate-100 dark:bg-slate-800 p-1 rounded-xl text-xs font-medium">
            {["All", "Featured", "Active", "Inactive"].map((st) => (
              <button
                key={st}
                onClick={() => setStatusFilter(st)}
                className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
                  statusFilter === st
                    ? "bg-white dark:bg-slate-700 text-emerald-600 dark:text-emerald-400 font-bold shadow-xs"
                    : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
                }`}
              >
                {st}
              </button>
            ))}
          </div>

          {/* View mode toggle */}
          <div className="flex items-center gap-1 bg-slate-100 dark:bg-slate-800 p-1 rounded-xl text-xs">
            <button
              onClick={() => setViewMode("grid")}
              className={`p-1.5 rounded-lg transition-all cursor-pointer ${
                viewMode === "grid"
                  ? "bg-white dark:bg-slate-700 text-emerald-600 dark:text-emerald-400 shadow-xs"
                  : "text-slate-500 hover:text-slate-900 dark:hover:text-white"
              }`}
              title="Grid View"
            >
              <Grid3X3 className="w-4 h-4" />
            </button>
            <button
              onClick={() => setViewMode("table")}
              className={`p-1.5 rounded-lg transition-all cursor-pointer ${
                viewMode === "table"
                  ? "bg-white dark:bg-slate-700 text-emerald-600 dark:text-emerald-400 shadow-xs"
                  : "text-slate-500 hover:text-slate-900 dark:hover:text-white"
              }`}
              title="Table View"
            >
              <List className="w-4 h-4" />
            </button>
          </div>

          {/* Add Category Button */}
          <button
            onClick={handleOpenAddModal}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 text-white font-bold text-xs shadow-md shadow-emerald-950/20 hover:scale-102 active:scale-98 transition-all cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>Add Category</span>
          </button>
        </div>
      </div>

      {/* Category List: Grid View */}
      {viewMode === "grid" ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {filteredCategories.map((cat) => {
            const IconComponent = ICON_MAP[cat.iconName] || Layers;
            return (
              <div
                key={cat.id}
                className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-xs hover:shadow-md transition-all duration-200 overflow-hidden group flex flex-col justify-between"
              >
                {/* Header Banner / Image */}
                <div className="relative h-32 overflow-hidden bg-slate-100 dark:bg-slate-800">
                  {cat.image ? (
                    <img
                      src={cat.image}
                      alt={cat.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  ) : (
                    <div className="w-full h-full bg-gradient-to-br from-emerald-500/10 to-teal-500/10 flex items-center justify-center">
                      <IconComponent className="w-12 h-12 text-emerald-500/40" />
                    </div>
                  )}

                  {/* Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-slate-950/20 to-transparent" />

                  {/* Badge & Status */}
                  <div className="absolute top-2.5 left-2.5 flex items-center gap-1.5">
                    {cat.badge && (
                      <span className="px-2 py-0.5 rounded-full bg-emerald-500 text-white text-[10px] font-black uppercase tracking-wider shadow-xs">
                        {cat.badge}
                      </span>
                    )}
                    <button
                      onClick={() => handleToggleStatus(cat)}
                      className={`px-2 py-0.5 rounded-full text-[10px] font-bold border transition-colors cursor-pointer ${
                        cat.status === "Featured"
                          ? "bg-amber-400 text-slate-900 border-amber-300"
                          : cat.status === "Active"
                          ? "bg-emerald-600/90 text-white border-emerald-400"
                          : "bg-slate-700 text-slate-300 border-slate-600"
                      }`}
                      title="Click to toggle status"
                    >
                      {cat.status}
                    </button>
                  </div>

                  {/* Icon floating */}
                  <div className="absolute bottom-2.5 left-3 flex items-center gap-2">
                    <div className="w-9 h-9 rounded-xl bg-white dark:bg-slate-900 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shadow-md">
                      <IconComponent className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-base font-black text-white drop-shadow-sm leading-tight">
                        {cat.name}
                      </h3>
                      <span className="text-[11px] text-white/80 font-medium">/{cat.slug}</span>
                    </div>
                  </div>
                </div>

                {/* Body Content */}
                <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
                  <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-2">
                    {cat.description}
                  </p>

                  <div className="grid grid-cols-2 gap-2 pt-2 border-t border-slate-100 dark:border-slate-800 text-xs">
                    <div>
                      <span className="text-[10px] font-semibold text-slate-400 uppercase">
                        Items Listed
                      </span>
                      <div className="font-bold text-slate-800 dark:text-slate-100 flex items-center gap-1">
                        <UtensilsCrossed className="w-3.5 h-3.5 text-emerald-600" />
                        {cat.itemCount} items
                      </div>
                    </div>
                    <div>
                      <span className="text-[10px] font-semibold text-slate-400 uppercase">
                        Revenue
                      </span>
                      <div className="font-bold text-slate-800 dark:text-slate-100 flex items-center gap-1">
                        <TrendingUp className="w-3.5 h-3.5 text-cyan-600" />
                        ${cat.totalRevenue.toLocaleString()}
                      </div>
                    </div>
                  </div>

                  {/* Footer Actions */}
                  <div className="flex items-center justify-between pt-2">
                    <button
                      onClick={() => {
                        if (onNavigateTab) onNavigateTab("product");
                      }}
                      className="text-xs font-bold text-emerald-600 dark:text-emerald-400 hover:text-emerald-700 flex items-center gap-1 group/btn cursor-pointer"
                    >
                      <span>Explore SKUs</span>
                      <ChevronRight className="w-3.5 h-3.5 group-hover/btn:translate-x-0.5 transition-transform" />
                    </button>

                    <div className="flex items-center gap-1">
                      <button
                        onClick={() => handleOpenEditModal(cat)}
                        className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
                        title="Edit Category"
                      >
                        <Edit2 className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => handleDeleteCategory(cat.id, cat.name)}
                        className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/30 transition-colors cursor-pointer"
                        title="Delete Category"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        /* Table View */
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-xs overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs text-slate-600 dark:text-slate-300">
              <thead className="bg-slate-50 dark:bg-slate-800/60 text-slate-400 dark:text-slate-400 text-[11px] font-bold uppercase tracking-wider border-b border-slate-100 dark:border-slate-800">
                <tr>
                  <th className="px-4 py-3.5">Category</th>
                  <th className="px-4 py-3.5">Slug</th>
                  <th className="px-4 py-3.5">Items</th>
                  <th className="px-4 py-3.5">Revenue</th>
                  <th className="px-4 py-3.5">Monthly Growth</th>
                  <th className="px-4 py-3.5">Status</th>
                  <th className="px-4 py-3.5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800 font-medium">
                {filteredCategories.map((cat) => {
                  const IconComponent = ICON_MAP[cat.iconName] || Layers;
                  return (
                    <tr
                      key={cat.id}
                      className="hover:bg-slate-50/80 dark:hover:bg-slate-800/40 transition-colors"
                    >
                      <td className="px-4 py-3.5">
                        <div className="flex items-center gap-3">
                          <div className="w-9 h-9 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0">
                            <IconComponent className="w-5 h-5" />
                          </div>
                          <div>
                            <div className="font-bold text-slate-900 dark:text-white flex items-center gap-2">
                              {cat.name}
                              {cat.badge && (
                                <span className="px-1.5 py-0.2 rounded bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 text-[9px] font-black uppercase">
                                  {cat.badge}
                                </span>
                              )}
                            </div>
                            <div className="text-[11px] text-slate-400 line-clamp-1 max-w-xs">
                              {cat.description}
                            </div>
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-3.5 font-mono text-slate-500">/{cat.slug}</td>
                      <td className="px-4 py-3.5 font-bold text-slate-800 dark:text-slate-100">
                        {cat.itemCount} items
                      </td>
                      <td className="px-4 py-3.5 font-bold text-slate-800 dark:text-slate-100">
                        ${cat.totalRevenue.toLocaleString()}
                      </td>
                      <td className="px-4 py-3.5">
                        <span className="text-emerald-600 font-bold flex items-center gap-1">
                          +{cat.monthlyGrowth}%
                        </span>
                      </td>
                      <td className="px-4 py-3.5">
                        <button
                          onClick={() => handleToggleStatus(cat)}
                          className={`px-2.5 py-1 rounded-full text-[10px] font-bold border transition-colors cursor-pointer ${
                            cat.status === "Featured"
                              ? "bg-amber-50 dark:bg-amber-950/40 text-amber-600 border-amber-200 dark:border-amber-800"
                              : cat.status === "Active"
                              ? "bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 border-emerald-200 dark:border-emerald-800"
                              : "bg-slate-100 dark:bg-slate-800 text-slate-500 border-slate-300 dark:border-slate-700"
                          }`}
                        >
                          {cat.status}
                        </button>
                      </td>
                      <td className="px-4 py-3.5 text-right">
                        <div className="flex items-center justify-end gap-1">
                          <button
                            onClick={() => {
                              if (onNavigateTab) onNavigateTab("product");
                            }}
                            className="p-1.5 rounded-lg text-emerald-600 hover:bg-emerald-50 dark:hover:bg-emerald-950/40 transition-colors cursor-pointer"
                            title="View Products in Category"
                          >
                            <Eye className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => handleOpenEditModal(cat)}
                            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
                            title="Edit Category"
                          >
                            <Edit2 className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => handleDeleteCategory(cat.id, cat.name)}
                            className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/30 transition-colors cursor-pointer"
                            title="Delete Category"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Add / Edit Category Modal */}
      {isAddModalOpen && (
        <div
          onClick={(e) => {
            if (e.target === e.currentTarget) setIsAddModalOpen(false);
          }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-xs overscroll-contain overflow-y-auto"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-2xl max-w-lg w-full overflow-hidden animate-in fade-in zoom-in-95 duration-200 overscroll-contain my-auto"
          >
            {/* Modal Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100 dark:border-slate-800">
              <div className="flex items-center gap-2">
                <div className="w-9 h-9 rounded-xl bg-emerald-50 dark:bg-emerald-950 text-emerald-600 flex items-center justify-center">
                  <Layers className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-slate-900 dark:text-white">
                    {editingCategory ? "Edit Category" : "Add New Category"}
                  </h3>
                  <p className="text-xs text-slate-400">
                    Define menu categorization, icon and promotional badges
                  </p>
                </div>
              </div>
              <button
                onClick={() => setIsAddModalOpen(false)}
                className="text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
              >
                <XCircle className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Body */}
            <form onSubmit={handleSaveCategory} className="p-6 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Category Name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Pasta, Seafood"
                    value={formName}
                    onChange={(e) => setFormName(e.target.value)}
                    className="w-full px-3.5 py-2 text-xs rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Slug / URL Path
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. pasta (auto)"
                    value={formSlug}
                    onChange={(e) => setFormSlug(e.target.value)}
                    className="w-full px-3.5 py-2 text-xs rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Description
                </label>
                <textarea
                  rows={2}
                  placeholder="Summary of this category..."
                  value={formDesc}
                  onChange={(e) => setFormDesc(e.target.value)}
                  className="w-full px-3.5 py-2 text-xs rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Icon
                  </label>
                  <select
                    value={formIcon}
                    onChange={(e) => setFormIcon(e.target.value)}
                    className="w-full px-3.5 py-2 text-xs rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500"
                  >
                    {Object.keys(ICON_MAP).map((iconKey) => (
                      <option key={iconKey} value={iconKey}>
                        {iconKey}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Badge Tag (optional)
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Bestseller, Special"
                    value={formBadge}
                    onChange={(e) => setFormBadge(e.target.value)}
                    className="w-full px-3.5 py-2 text-xs rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Status
                  </label>
                  <select
                    value={formStatus}
                    onChange={(e) =>
                      setFormStatus(e.target.value as "Active" | "Featured" | "Inactive")
                    }
                    className="w-full px-3.5 py-2 text-xs rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500"
                  >
                    <option value="Active">Active</option>
                    <option value="Featured">Featured</option>
                    <option value="Inactive">Inactive</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Cover Image URL (optional)
                  </label>
                  <input
                    type="url"
                    placeholder="https://..."
                    value={formImage}
                    onChange={(e) => setFormImage(e.target.value)}
                    className="w-full px-3.5 py-2 text-xs rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500"
                  />
                </div>
              </div>

              {/* Submit Buttons */}
              <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-100 dark:border-slate-800">
                <button
                  type="button"
                  onClick={() => setIsAddModalOpen(false)}
                  className="px-4 py-2 text-xs font-semibold text-slate-600 dark:text-slate-400 hover:text-slate-800 dark:hover:text-white rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 text-xs font-bold text-white bg-gradient-to-r from-emerald-600 to-teal-600 rounded-xl shadow-md shadow-emerald-950/20 hover:scale-102 active:scale-98 transition-all cursor-pointer"
                >
                  {editingCategory ? "Update Category" : "Create Category"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
