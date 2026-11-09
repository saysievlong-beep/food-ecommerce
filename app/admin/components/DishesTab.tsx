"use client";

import React, { useState, useEffect, useMemo } from "react";
import {
  Plus,
  UtensilsCrossed,
  Sparkles,
  Trash2,
  CheckCircle2,
  AlertTriangle,
  XCircle,
  Pizza,
  Sandwich,
  Fish,
  Soup,
  Salad,
  Leaf,
  CupSoda,
  IceCream,
  Search,
  LayoutGrid,
  List,
  Flame,
  Clock,
  DollarSign,
  TrendingUp,
} from "lucide-react";
import AddDishModal, { NewDishData } from "./AddDishModal";

export interface DishItem {
  id: string;
  name: string;
  category: string;
  categoryId: string;
  price: number;
  originalPrice?: number;
  rating?: number;
  reviews?: number;
  prepTime: string;
  calories?: number;
  imageUrl: string;
  stock: number;
  isVegetarian?: boolean;
}

const INITIAL_DISHES: DishItem[] = [
  // ── Pizza (18) ──
  {
    id: "p1",
    name: "Truffle Burrata Margherita",
    category: "Pizza",
    categoryId: "pizza",
    price: 18.5,
    originalPrice: 22.0,
    rating: 4.9,
    reviews: 142,
    prepTime: "15-20 min",
    calories: 780,
    imageUrl:
      "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=800&q=80",
    stock: 45,
    isVegetarian: true,
  },
  {
    id: "p2",
    name: "Pepperoni Diavola Crisp",
    category: "Pizza",
    categoryId: "pizza",
    price: 17.0,
    rating: 4.8,
    reviews: 98,
    prepTime: "15 min",
    calories: 850,
    imageUrl:
      "https://images.unsplash.com/photo-1628840042765-356cda07504e?auto=format&fit=crop&w=800&q=80",
    stock: 28,
  },
  {
    id: "p3",
    name: "Quattro Formaggi Bianca",
    category: "Pizza",
    categoryId: "pizza",
    price: 19.0,
    rating: 4.9,
    reviews: 112,
    prepTime: "18 min",
    calories: 820,
    imageUrl:
      "https://images.unsplash.com/photo-1573821663912-569905455b1c?auto=format&fit=crop&w=800&q=80",
    stock: 22,
    isVegetarian: true,
  },

  // ── Burgers (14) ──
  {
    id: "b1",
    name: "Truffle Wagyu Melt Burger",
    category: "Burgers",
    categoryId: "burgers",
    price: 16.5,
    originalPrice: 19.5,
    rating: 4.9,
    reviews: 215,
    prepTime: "12-15 min",
    calories: 920,
    imageUrl:
      "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=800&q=80",
    stock: 14,
  },
  {
    id: "b2",
    name: "Crispy Korean Kimchi Chicken",
    category: "Burgers",
    categoryId: "burgers",
    price: 13.5,
    rating: 4.7,
    reviews: 178,
    prepTime: "12 min",
    calories: 810,
    imageUrl:
      "https://images.unsplash.com/photo-1625813506062-0aeb1d7a094b?auto=format&fit=crop&w=800&q=80",
    stock: 32,
  },
  {
    id: "b3",
    name: "Double Smoked Bacon Smashburger",
    category: "Burgers",
    categoryId: "burgers",
    price: 15.0,
    rating: 4.8,
    reviews: 140,
    prepTime: "10 min",
    calories: 880,
    imageUrl:
      "https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=800&q=80",
    stock: 20,
  },

  // ── Sushi (22) ──
  {
    id: "s1",
    name: "Salmon Aburi Nigiri Set (8pcs)",
    category: "Sushi",
    categoryId: "sushi",
    price: 19.5,
    originalPrice: 24.0,
    rating: 4.9,
    reviews: 280,
    prepTime: "12 min",
    calories: 520,
    imageUrl:
      "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=800&q=80",
    stock: 24,
  },
  {
    id: "s2",
    name: "Dragon Roll Deluxe (Unagi & Avocado)",
    category: "Sushi",
    categoryId: "sushi",
    price: 18.0,
    rating: 4.8,
    reviews: 195,
    prepTime: "15 min",
    calories: 580,
    imageUrl:
      "https://images.unsplash.com/photo-1617196034796-73dfa7b1fd56?auto=format&fit=crop&w=800&q=80",
    stock: 18,
  },
  {
    id: "s3",
    name: "Spicy Bluefin Tuna Crunch Roll",
    category: "Sushi",
    categoryId: "sushi",
    price: 16.5,
    rating: 4.9,
    reviews: 160,
    prepTime: "10 min",
    calories: 490,
    imageUrl:
      "https://images.unsplash.com/photo-1553621042-f6e147245754?auto=format&fit=crop&w=800&q=80",
    stock: 15,
  },

  // ── Soups (9) ──
  {
    id: "sp1",
    name: "Creamy Wild Mushroom Bisque",
    category: "Soups",
    categoryId: "soups",
    price: 9.5,
    originalPrice: 12.0,
    rating: 4.9,
    reviews: 184,
    prepTime: "8 min",
    calories: 340,
    imageUrl:
      "https://images.unsplash.com/photo-1547592166-23ac45744acd?auto=format&fit=crop&w=800&q=80",
    stock: 35,
    isVegetarian: true,
  },
  {
    id: "sp2",
    name: "Tom Yum Goong Deluxe (Tiger Prawns)",
    category: "Soups",
    categoryId: "soups",
    price: 12.5,
    rating: 4.9,
    reviews: 230,
    prepTime: "12 min",
    calories: 410,
    imageUrl:
      "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=800&q=80",
    stock: 26,
  },
  {
    id: "sp3",
    name: "Slow-Simmered French Onion Soup",
    category: "Soups",
    categoryId: "soups",
    price: 10.0,
    rating: 4.8,
    reviews: 145,
    prepTime: "10 min",
    calories: 390,
    imageUrl:
      "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=800&q=80",
    stock: 19,
  },

  // ── Salads (16) ──
  {
    id: "sl1",
    name: "Quinoa Avocado Salmon Bowl",
    category: "Salads",
    categoryId: "salads",
    price: 16.5,
    originalPrice: 19.0,
    rating: 4.9,
    reviews: 320,
    prepTime: "10 min",
    calories: 480,
    imageUrl:
      "https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=800&q=80",
    stock: 30,
  },
  {
    id: "sl2",
    name: "Classic Chicken Caesar Salad",
    category: "Salads",
    categoryId: "salads",
    price: 12.5,
    rating: 4.8,
    reviews: 210,
    prepTime: "8 min",
    calories: 420,
    imageUrl:
      "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=800&q=80",
    stock: 25,
  },

  // ── Vegan (11) ──
  {
    id: "vg1",
    name: "Rainbow Falafel Buddha Bowl",
    category: "Vegan",
    categoryId: "vegan",
    price: 12.0,
    originalPrice: 14.5,
    rating: 4.9,
    reviews: 190,
    prepTime: "10 min",
    calories: 450,
    imageUrl:
      "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=800&q=80",
    stock: 28,
    isVegetarian: true,
  },
  {
    id: "vg2",
    name: "Green Goddess Avocado Sourdough",
    category: "Vegan",
    categoryId: "vegan",
    price: 10.5,
    rating: 4.7,
    reviews: 135,
    prepTime: "8 min",
    calories: 380,
    imageUrl:
      "https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&w=800&q=80",
    stock: 22,
    isVegetarian: true,
  },

  // ── Drinks (20) ──
  {
    id: "dr1",
    name: "Signature Brown Sugar Boba Latte",
    category: "Drinks",
    categoryId: "drinks",
    price: 4.5,
    originalPrice: 5.5,
    rating: 4.9,
    reviews: 420,
    prepTime: "5 min",
    calories: 360,
    imageUrl:
      "https://images.unsplash.com/photo-1558857563-b37cf2dd3510?auto=format&fit=crop&w=800&q=80",
    stock: 65,
  },
  {
    id: "dr2",
    name: "Fresh Mango Passion Sparkler",
    category: "Drinks",
    categoryId: "drinks",
    price: 5.0,
    rating: 4.8,
    reviews: 175,
    prepTime: "5 min",
    calories: 180,
    imageUrl:
      "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=800&q=80",
    stock: 45,
  },

  // ── Desserts (18) ──
  {
    id: "ds1",
    name: "Matcha Lava Cake Supreme",
    category: "Desserts",
    categoryId: "desserts",
    price: 7.5,
    originalPrice: 9.0,
    rating: 4.8,
    reviews: 89,
    prepTime: "8 min",
    calories: 480,
    imageUrl:
      "https://images.unsplash.com/photo-1587314168485-3236d6710814?auto=format&fit=crop&w=800&q=80",
    stock: 12,
    isVegetarian: true,
  },
  {
    id: "ds2",
    name: "Belgian Dark Chocolate Fondant",
    category: "Desserts",
    categoryId: "desserts",
    price: 8.0,
    rating: 4.9,
    reviews: 140,
    prepTime: "10 min",
    calories: 520,
    imageUrl:
      "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=800&q=80",
    stock: 18,
    isVegetarian: true,
  },
];

const DISHES_STORAGE_KEY = "tastybyte_admin_dishes_v2";

interface DishesTabProps {
  searchFilter?: string;
}

export default function DishesTab({ searchFilter = "" }: DishesTabProps) {
  const [dishes, setDishes] = useState<DishItem[]>(INITIAL_DISHES);
  // Default to "Soups" or "All dishes" (in user screenshot "Soups" was active)
  const [selectedCategory, setSelectedCategory] = useState<string>("Soups");
  const [statusFilter, setStatusFilter] = useState<string>("All");
  const [localSearch, setLocalSearch] = useState("");
  const [viewMode, setViewMode] = useState<"table" | "grid">("table");
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Load from localStorage or initialize
  useEffect(() => {
    try {
      const stored = localStorage.getItem(DISHES_STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        if (Array.isArray(parsed) && parsed.length > 0) {
          setDishes(parsed);
          return;
        }
      }
      localStorage.setItem(DISHES_STORAGE_KEY, JSON.stringify(INITIAL_DISHES));
    } catch {
      // ignore
    }
  }, []);

  const saveDishes = (newDishes: DishItem[]) => {
    setDishes(newDishes);
    try {
      localStorage.setItem(DISHES_STORAGE_KEY, JSON.stringify(newDishes));
    } catch {
      // ignore
    }
  };

  const handleAddDish = (newDishData: NewDishData) => {
    const created: DishItem = {
      ...newDishData,
      rating: 5.0,
      reviews: 1,
    };
    const updated = [created, ...dishes];
    saveDishes(updated);
    showToast(`Added "${created.name}" to menu catalog!`);
  };

  const handleDeleteDish = (id: string, name: string) => {
    if (confirm(`Are you sure you want to remove "${name}" from the menu?`)) {
      const updated = dishes.filter((d) => d.id !== id);
      saveDishes(updated);
      showToast(`Removed "${name}" from catalog.`);
    }
  };

  const handleToggleStock = (id: string) => {
    const updated = dishes.map((d) => {
      if (d.id === id) {
        const newStock = d.stock > 0 ? 0 : 30;
        return { ...d, stock: newStock };
      }
      return d;
    });
    saveDishes(updated);
  };

  const handleStockAdjust = (id: string, delta: number) => {
    const updated = dishes.map((d) => {
      if (d.id === id) {
        const newStock = Math.max(0, d.stock + delta);
        return { ...d, stock: newStock };
      }
      return d;
    });
    saveDishes(updated);
  };

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  // Exactly matching the 9 categories and counts from user screenshot
  const categoryNavigationItems = [
    { id: "All dishes", name: "All dishes", icon: UtensilsCrossed, count: 128 },
    { id: "Pizza", name: "Pizza", icon: Pizza, count: 18 },
    { id: "Burgers", name: "Burgers", icon: Sandwich, count: 14 },
    { id: "Sushi", name: "Sushi", icon: Fish, count: 22 },
    { id: "Soups", name: "Soups", icon: Soup, count: 9 },
    { id: "Salads", name: "Salads", icon: Salad, count: 16 },
    { id: "Vegan", name: "Vegan", icon: Leaf, count: 11 },
    { id: "Drinks", name: "Drinks", icon: CupSoda, count: 20 },
    { id: "Desserts", name: "Desserts", icon: IceCream, count: 18 },
  ];

  // Normalize category matching
  const normalizeCat = (catName: string) => {
    const c = (catName || "").toLowerCase();
    if (c.includes("pizza")) return "Pizza";
    if (c.includes("burger")) return "Burgers";
    if (c.includes("sushi")) return "Sushi";
    if (c.includes("soup")) return "Soups";
    if (c.includes("salad")) return "Salads";
    if (c.includes("vegan")) return "Vegan";
    if (c.includes("drink") || c.includes("beverage")) return "Drinks";
    if (c.includes("dessert") || c.includes("cake")) return "Desserts";
    return catName;
  };

  const activeSearch = searchFilter || localSearch;

  const filteredDishes = useMemo(() => {
    return dishes.filter((dish) => {
      const norm = normalizeCat(dish.category);

      const matchesCategory =
        selectedCategory === "All dishes" ||
        norm === selectedCategory ||
        dish.category === selectedCategory;

      const matchesSearch =
        !activeSearch ||
        dish.name.toLowerCase().includes(activeSearch.toLowerCase()) ||
        dish.category.toLowerCase().includes(activeSearch.toLowerCase());

      const matchesStatus =
        statusFilter === "All" ||
        (statusFilter === "In Stock" && dish.stock > 10) ||
        (statusFilter === "Low Stock" && dish.stock > 0 && dish.stock <= 10) ||
        (statusFilter === "Out of Stock" && dish.stock === 0);

      return matchesCategory && matchesSearch && matchesStatus;
    });
  }, [dishes, selectedCategory, activeSearch, statusFilter]);

  return (
    <div className="space-y-5 animate-fadeIn">
      {/* Toast Alert */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 flex items-center gap-2.5 bg-slate-900 text-white px-4 py-3 rounded-2xl shadow-xl border border-emerald-500/30 animate-slideUp text-xs font-semibold">
          <CheckCircle2 className="w-4 h-4 text-emerald-400" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Top Header Card: Original Horizontal Position for Categories & Controls */}
      <div className="bg-white rounded-2xl p-4 sm:p-5 border border-slate-200/90 shadow-2xs space-y-4">
        {/* Horizontal Category Bar keeping original top position */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1.5 sm:pb-0 scrollbar-none">
          {categoryNavigationItems.map((item) => {
            const Icon = item.icon;
            const isActive = selectedCategory === item.id;

            return (
              <button
                key={item.id}
                onClick={() => setSelectedCategory(item.id)}
                className={`flex items-center gap-2.5 px-3.5 py-2 rounded-2xl transition-all duration-200 shrink-0 cursor-pointer active:scale-95 touch-manipulation ${
                  isActive
                    ? "bg-gradient-to-r from-emerald-600 to-teal-600 text-white shadow-sm shadow-emerald-950/20 font-bold border border-emerald-500/40"
                    : "bg-slate-50 hover:bg-slate-100 hover:text-slate-900 text-slate-700 border border-slate-200 font-medium"
                }`}
              >
                <Icon
                  className={`w-4 h-4 shrink-0 ${
                    isActive ? "text-white stroke-[2.5]" : "text-slate-500"
                  }`}
                />
                <span className="text-xs leading-none whitespace-nowrap">
                  {item.name}
                </span>
                <span
                  className={`text-xs px-2 py-0.5 rounded-full font-bold leading-none ${
                    isActive
                      ? "bg-white/20 text-white"
                      : "bg-white text-slate-500 border border-slate-200/60"
                  }`}
                >
                  {item.count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Action Controls Bar */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 pt-3 border-t border-slate-100">
          <div className="flex items-center gap-3 flex-1">
            <div className="relative flex-1 max-w-md">
              <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={localSearch}
                onChange={(e) => setLocalSearch(e.target.value)}
                placeholder={`Search in ${selectedCategory}...`}
                className="w-full pl-9 pr-4 py-2 bg-slate-50 text-xs text-slate-800 placeholder:text-slate-400 rounded-xl border border-slate-200 focus:border-emerald-500 focus:bg-white focus:ring-1 focus:ring-emerald-500 outline-none transition-all"
              />
            </div>

            {/* Status filter */}
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="px-3 py-2 rounded-xl border border-slate-200 bg-slate-50 text-xs font-semibold text-slate-700 outline-none focus:border-emerald-500 cursor-pointer"
            >
              <option value="All">All Inventory</option>
              <option value="In Stock">In Stock (&gt;10)</option>
              <option value="Low Stock">Low Stock (1-10)</option>
              <option value="Out of Stock">Out of Stock (0)</option>
            </select>
          </div>

          <div className="flex items-center gap-2 self-end sm:self-center">
            {/* View mode toggle */}
            <div className="flex items-center bg-slate-100 p-0.5 rounded-xl border border-slate-200/60">
              <button
                onClick={() => setViewMode("table")}
                className={`p-1.5 rounded-lg transition-colors cursor-pointer ${
                  viewMode === "table"
                    ? "bg-white text-slate-900 shadow-xs"
                    : "text-slate-400 hover:text-slate-700"
                }`}
                title="Table view"
              >
                <List className="w-4 h-4" />
              </button>
              <button
                onClick={() => setViewMode("grid")}
                className={`p-1.5 rounded-lg transition-colors cursor-pointer ${
                  viewMode === "grid"
                    ? "bg-white text-slate-900 shadow-xs"
                    : "text-slate-400 hover:text-slate-700"
                }`}
                title="Grid view"
              >
                <LayoutGrid className="w-4 h-4" />
              </button>
            </div>

            {/* Add dish button */}
            <button
              onClick={() => setIsAddModalOpen(true)}
              className="px-4 py-2 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 active:scale-95 text-white text-xs font-bold shadow-md shadow-emerald-950/20 transition-all flex items-center gap-1.5 cursor-pointer shrink-0 touch-manipulation"
            >
              <Plus className="w-4 h-4" />
              <span>Add Dish</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Full-Width Dishes Content Area */}
      <div className="space-y-4 w-full">
        {/* Table View */}
        {viewMode === "table" && (
            <div className="bg-white rounded-2xl border border-slate-200/90 shadow-2xs overflow-hidden">
              <div className="px-5 py-4 border-b border-slate-100 flex items-center justify-between">
                <div>
                  <h2 className="text-sm font-extrabold text-slate-900 flex items-center gap-2">
                    <span>{selectedCategory} Catalog</span>
                    <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-lg border border-emerald-200/60">
                      {filteredDishes.length} Items
                    </span>
                  </h2>
                  <p className="text-xs text-slate-500">
                    Live inventory &amp; recipe stock management
                  </p>
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="bg-slate-50 text-slate-500 font-bold uppercase tracking-wider text-[10px] border-b border-slate-100">
                    <tr>
                      <th className="px-5 py-3.5">Dish Details</th>
                      <th className="px-4 py-3.5">Category</th>
                      <th className="px-4 py-3.5">Price</th>
                      <th className="px-4 py-3.5">Prep Time</th>
                      <th className="px-4 py-3.5">Stock</th>
                      <th className="px-4 py-3.5 text-center">Status</th>
                      <th className="px-5 py-3.5 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {filteredDishes.length === 0 ? (
                      <tr>
                        <td colSpan={7} className="px-5 py-12 text-center text-slate-400">
                          <UtensilsCrossed className="w-8 h-8 mx-auto mb-2 opacity-40" />
                          <p className="font-semibold">No dishes found in {selectedCategory}.</p>
                        </td>
                      </tr>
                    ) : (
                      filteredDishes.map((dish) => {
                        const isOutOfStock = dish.stock === 0;
                        const isLowStock = dish.stock > 0 && dish.stock <= 10;

                        return (
                          <tr
                            key={dish.id}
                            className="hover:bg-slate-50/80 transition-colors group"
                          >
                            {/* Dish Details */}
                            <td className="px-5 py-3.5">
                              <div className="flex items-center gap-3">
                                <div className="w-12 h-12 rounded-xl bg-slate-100 overflow-hidden shrink-0 border border-slate-200">
                                  {/* eslint-disable-next-line @next/next/no-img-element */}
                                  <img
                                    src={dish.imageUrl}
                                    alt={dish.name}
                                    className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                                  />
                                </div>
                                <div>
                                  <span className="font-bold text-slate-900 group-hover:text-emerald-700 transition-colors block">
                                    {dish.name}
                                  </span>
                                  <div className="text-[11px] text-slate-400 flex items-center gap-1.5 mt-0.5">
                                    <span>⭐ {dish.rating || "4.8"}</span>
                                    <span>•</span>
                                    <span>{dish.reviews || 40} reviews</span>
                                    {dish.isVegetarian && (
                                      <span className="text-[10px] bg-emerald-100 text-emerald-800 font-bold px-1.5 py-0.2 rounded-sm">
                                        Veg
                                      </span>
                                    )}
                                  </div>
                                </div>
                              </div>
                            </td>

                            {/* Category */}
                            <td className="px-4 py-3.5">
                              <span className="px-2.5 py-1 rounded-lg bg-slate-100 text-slate-700 font-semibold">
                                {dish.category}
                              </span>
                            </td>

                            {/* Price */}
                            <td className="px-4 py-3.5">
                              <div className="font-extrabold text-slate-900">
                                ${dish.price.toFixed(2)}
                              </div>
                              {dish.originalPrice && (
                                <div className="text-[10px] text-slate-400 line-through">
                                  ${dish.originalPrice.toFixed(2)}
                                </div>
                              )}
                            </td>

                            {/* Prep Time */}
                            <td className="px-4 py-3.5 text-slate-600 font-medium">
                              {dish.prepTime}
                            </td>

                            {/* Stock Level Controls */}
                            <td className="px-4 py-3.5">
                              <div className="flex items-center gap-1.5">
                                <button
                                  onClick={() => handleStockAdjust(dish.id, -5)}
                                  className="w-6 h-6 rounded-md border border-slate-200 hover:bg-slate-100 active:scale-90 text-slate-600 font-bold flex items-center justify-center text-xs cursor-pointer touch-manipulation transition-transform"
                                  title="Subtract 5"
                                >
                                  -
                                </button>
                                <span className="font-bold text-slate-800 w-7 text-center">
                                  {dish.stock}
                                </span>
                                <button
                                  onClick={() => handleStockAdjust(dish.id, 5)}
                                  className="w-6 h-6 rounded-md border border-slate-200 hover:bg-slate-100 active:scale-90 text-slate-600 font-bold flex items-center justify-center text-xs cursor-pointer touch-manipulation transition-transform"
                                  title="Add 5"
                                >
                                  +
                                </button>
                              </div>
                            </td>

                            {/* Status Badge */}
                            <td className="px-4 py-3.5 text-center">
                              <button
                                onClick={() => handleToggleStock(dish.id)}
                                className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold border transition-all active:scale-95 touch-manipulation cursor-pointer ${
                                  isOutOfStock
                                    ? "bg-rose-50 text-rose-700 border-rose-200 hover:bg-rose-100"
                                    : isLowStock
                                    ? "bg-amber-50 text-amber-700 border-amber-200 hover:bg-amber-100"
                                    : "bg-emerald-50 text-emerald-700 border-emerald-200 hover:bg-emerald-100"
                                }`}
                                title="Click to toggle availability"
                              >
                                {isOutOfStock ? (
                                  <>
                                    <XCircle className="w-3 h-3" />
                                    Sold Out
                                  </>
                                ) : isLowStock ? (
                                  <>
                                    <AlertTriangle className="w-3 h-3" />
                                    Low Stock
                                  </>
                                ) : (
                                  <>
                                    <CheckCircle2 className="w-3 h-3" />
                                    In Stock
                                  </>
                                )}
                              </button>
                            </td>

                            {/* Actions */}
                            <td className="px-5 py-3.5 text-right">
                              <button
                                onClick={() => handleDeleteDish(dish.id, dish.name)}
                                className="p-1.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors cursor-pointer"
                                title="Delete dish"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </td>
                          </tr>
                        );
                      })
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Grid View */}
          {viewMode === "grid" && (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
              {filteredDishes.map((dish) => {
                const isOutOfStock = dish.stock === 0;

                return (
                  <div
                    key={dish.id}
                    className="bg-white rounded-2xl border border-slate-200/90 shadow-2xs overflow-hidden flex flex-col justify-between hover:shadow-md transition-shadow group"
                  >
                    <div>
                      <div className="relative h-44 w-full overflow-hidden bg-slate-100">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={dish.imageUrl}
                          alt={dish.name}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                        <span className="absolute top-3 left-3 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-white/90 backdrop-blur-xs text-slate-800 shadow-xs">
                          {dish.category}
                        </span>
                        {dish.isVegetarian && (
                          <span className="absolute top-3 right-3 px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500 text-white shadow-xs">
                            Veg
                          </span>
                        )}
                      </div>

                      <div className="p-4">
                        <div className="flex items-start justify-between gap-2">
                          <h3 className="font-extrabold text-slate-900 text-sm leading-tight">
                            {dish.name}
                          </h3>
                          <span className="font-black text-emerald-600 text-base">
                            ${dish.price.toFixed(2)}
                          </span>
                        </div>

                        <div className="flex items-center gap-3 text-slate-400 text-xs mt-2">
                          <span className="flex items-center gap-1 font-semibold text-slate-700">
                            ⭐ {dish.rating || 4.8}
                          </span>
                          <span className="flex items-center gap-1">
                            <Clock className="w-3.5 h-3.5" />
                            {dish.prepTime}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="px-4 pb-4 pt-2 border-t border-slate-100 flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="text-xs text-slate-500 font-semibold">
                          Stock: <strong>{dish.stock}</strong>
                        </span>
                        <button
                          onClick={() => handleToggleStock(dish.id)}
                          className={`text-[10px] font-bold px-2 py-0.5 rounded-md border cursor-pointer ${
                            isOutOfStock
                              ? "bg-rose-50 text-rose-700 border-rose-200"
                              : "bg-emerald-50 text-emerald-700 border-emerald-200"
                          }`}
                        >
                          {isOutOfStock ? "Sold Out" : "Available"}
                        </button>
                      </div>

                      <button
                        onClick={() => handleDeleteDish(dish.id, dish.name)}
                        className="p-1.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors cursor-pointer"
                        title="Delete dish"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

      {/* Add Dish Modal */}
      <AddDishModal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        onAddDish={handleAddDish}
      />
    </div>
  );
}
