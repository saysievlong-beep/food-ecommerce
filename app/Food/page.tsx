"use client";

import Link from "next/link";
import { useMemo, useState, useEffect, Suspense } from "react";
import { useRouter } from "next/navigation";
import { useSearchParams } from "next/navigation";
import TopBar from "../components/topbar";
import Navbar from "../components/navbar";
import Sidebar from "../components/sidebar";
import Footer from "../components/Footer";
import PictureCard, { FoodMenuItem } from "./PictureCard";
import { useAuth } from "../context/AuthContext";
import { useOrders } from "../context/OrderContext";
import {
  Search,
  Sparkles,
  CheckCircle2,
  ArrowUpDown,
  ShoppingBag,
} from "lucide-react";

import { FOOD_ITEMS } from "./foodData";

const CATEGORY_TABS = [
  { id: "all", label: "All Dishes", emoji: "🍽️", count: 128 },
  { id: "pizza", label: "Pizza", emoji: "🍕", count: 18 },
  { id: "burgers", label: "Burgers", emoji: "🍔", count: 14 },
  { id: "sushi", label: "Sushi", emoji: "🍣", count: 22 },
  { id: "soups", label: "Soups", emoji: "🍜", count: 9 },
  { id: "salads", label: "Salads", emoji: "🥗", count: 16 },
  { id: "vegan", label: "Vegan", emoji: "🌿", count: 11 },
  { id: "drinks", label: "Drinks", emoji: "🥤", count: 20 },
  { id: "desserts", label: "Desserts", emoji: "🍰", count: 18 },
];

const CATEGORY_META: Record<
  string,
  { label: string; count: number; description: string }
> = {
  all: {
    label: "All Dishes",
    count: 128,
    description: "Browse our complete chef-crafted food & beverage selection.",
  },
  promotion: {
    label: "Exclusive Promotion Menu",
    count: 13,
    description:
      "Special discounted dishes, chef spotlight platters, and exclusive deals up to 50% OFF.",
  },
  pizza: {
    label: "Artisan Pizzas",
    count: 18,
    description:
      "Hand-stretched dough fermented for 48 hours, baked in wood-fired ovens.",
  },
  burgers: {
    label: "Gourmet Burgers",
    count: 14,
    description:
      "Prime aged beef patties and buttermilk chicken served on toasted brioche.",
  },
  sushi: {
    label: "Japanese Sushi & Sashimi",
    count: 22,
    description:
      "Ultra-fresh sashimi-grade fish skillfully prepared by our master sushi chefs.",
  },
  soups: {
    label: "Warm Soups & Noodles",
    count: 9,
    description:
      "Hearty, nutrient-rich broths simmered for hours with premium ingredients.",
  },
  salads: {
    label: "Fresh Organic Salads",
    count: 16,
    description:
      "Crispy greens, vibrant seasonal veggies, and scratch-made dressings.",
  },
  vegan: {
    label: "Plant-Based & Vegan",
    count: 11,
    description:
      "100% plant-powered creations packed with wholesome flavor and nourishment.",
  },
  drinks: {
    label: "Artisanal Drinks & Brews",
    count: 20,
    description:
      "Handcrafted specialty coffee, mocktails, iced teas, and refreshing smoothies.",
  },
  desserts: {
    label: "Handcrafted Desserts",
    count: 18,
    description:
      "Decadent cakes, traditional pastries, and sweet delights to finish your meal.",
  },
};

function FoodCatalogContent() {
  const searchParams = useSearchParams();
  const categoryParam = searchParams.get("category");
  const searchParam = searchParams.get("search") || searchParams.get("q");

  const [selectedCategory, setSelectedCategory] = useState<string>(
    categoryParam || "all"
  );
  const [searchQuery, setSearchQuery] = useState(searchParam || "");
  const [sortBy, setSortBy] = useState<"featured" | "price-asc" | "price-desc" | "rating">("featured");
  const [vegetarianOnly, setVegetarianOnly] = useState(false);

  // Sync category and search query selection when URL query param changes
  useEffect(() => {
    if (categoryParam) {
      setSelectedCategory(categoryParam);
    }
  }, [categoryParam]);

  useEffect(() => {
    if (searchParam !== null && searchParam !== undefined) {
      setSearchQuery(searchParam);
    }
  }, [searchParam]);

  useEffect(() => {
    try {
      sessionStorage.setItem("foods", JSON.stringify(FOOD_ITEMS));
    } catch {}
  }, []);

  const [lastAddedItem, setLastAddedItem] = useState<string | null>(null);

  const currentMeta = CATEGORY_META[selectedCategory] || CATEGORY_META.all;

  const { requireAuth } = useAuth();
  const { orders, activeOrders, totalCartCount, totalCartSubtotal } = useOrders();

  // Filter & sort food items
  const filteredItems = useMemo(() => {
    return FOOD_ITEMS.filter((item) => {
      // Category match
      if (selectedCategory === "promotion") {
        const isPromo = item.id.startsWith("disc-") || item.isPromotion || (item.originalPrice && item.originalPrice > item.price);
        if (!isPromo) return false;
      } else if (selectedCategory !== "all" && item.categoryId !== selectedCategory) {
        return false;
      }
      // Search query match
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchName = item.name.toLowerCase().includes(q);
        const matchDesc = item.description.toLowerCase().includes(q);
        const matchCat = item.category.toLowerCase().includes(q);
        if (!matchName && !matchDesc && !matchCat) return false;
      }
      // Vegetarian filter
      if (vegetarianOnly && !item.isVegetarian) {
        return false;
      }
      return true;
    }).sort((a, b) => {
      if (sortBy === "price-asc") return a.price - b.price;
      if (sortBy === "price-desc") return b.price - a.price;
      if (sortBy === "rating") return b.rating - a.rating;
      return 0; // featured default
    });
  }, [selectedCategory, searchQuery, vegetarianOnly, sortBy]);

  // When Add is pressed -> show toast confirmation
  const handleAddToCart = (food: FoodMenuItem) => {
    setLastAddedItem(food.name);
    setTimeout(() => setLastAddedItem(null), 3000);
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col justify-between">
      <div>
        <TopBar />
        <Navbar />

        {/* Hero Header Banner */}
        <div className="bg-gradient-to-r from-emerald-800 via-emerald-700 to-teal-800 text-white py-6 sm:py-7 px-4 sm:px-6 lg:px-8 shadow-sm">
          <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 text-emerald-200 text-xs font-semibold uppercase tracking-wider mb-1">
                <Sparkles size={15} className="text-amber-300" />
                <span>Our Food Menu &amp; Ordering</span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
                {currentMeta.label}
              </h1>
              <p className="mt-1 text-xs sm:text-sm text-emerald-100/90 max-w-xl">
                {currentMeta.description}
              </p>
            </div>

            {/* Header Right Stats */}
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-3 bg-white/10 backdrop-blur-md px-3.5 py-1.5 sm:px-4 sm:py-2 rounded-2xl border border-white/20">
                <div className="text-left">
                  <div className="text-[10px] text-emerald-200 uppercase font-medium">
                    Menu Total
                  </div>
                  <div className="text-sm sm:text-base font-bold text-white">
                    {currentMeta.count} Items
                  </div>
                </div>
                <div className="h-6 sm:h-7 w-px bg-white/20" />
                <div className="text-left">
                  <div className="text-[10px] text-emerald-200 uppercase font-medium">
                    Displayed
                  </div>
                  <div className="text-sm sm:text-base font-bold text-amber-300">
                    {filteredItems.length}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Loyalty Reward Info Strip */}
        <div className="bg-gradient-to-r from-amber-500/10 via-emerald-500/10 to-teal-500/10 border-b border-emerald-100 py-2.5 px-4 sm:px-6">
          <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="flex h-5 w-5 rounded-full bg-amber-500 text-white items-center justify-center text-[11px] font-black shrink-0 shadow-2xs">
                ★
              </span>
              <span className="font-bold text-gray-800">
                Loyalty Rewards:
              </span>
              <span className="text-gray-600">
                $10 = <strong className="text-emerald-700">2 Points</strong> ($5 = 1 pt)
              </span>
              <span className="text-gray-300 hidden sm:inline">•</span>
              <span className="inline-flex items-center gap-1 bg-amber-100 text-amber-900 border border-amber-300 font-extrabold px-2 py-0.5 rounded-full text-[11px]">
                ⚡ $20 = 4 pts • $100 = 20 pts!
              </span>
            </div>
            <div className="text-[11px] text-gray-500 flex items-center gap-1.5">
              <span>Exchange points from 150 pts up to 70% OFF coupons</span>
            </div>
          </div>
        </div>

        {/* Main Content Layout */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 sm:py-8">
          <div className="flex flex-col md:flex-row items-start gap-6 lg:gap-8">

            {/* Left Category Sidebar (Desktop Only) */}
            <div className="hidden md:block w-64 shrink-0 sticky top-20">
              <Sidebar
                activeCategory={selectedCategory}
                onSelectAction={(id) => setSelectedCategory(id)}
                cartCount={totalCartCount}
              />

              {/* Quick Order Menu Card in Sidebar */}
              <div className="mt-5 p-4 rounded-3xl bg-white border border-gray-200/90 shadow-xs space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-xs font-black text-gray-900">
                    <ShoppingBag size={15} className="text-emerald-600" />
                    <span>Your Order Menu</span>
                  </div>
                  <span className="text-[10.5px] font-black px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-900">
                    {totalCartCount} {totalCartCount === 1 ? "item" : "items"}
                  </span>
                </div>

                <div className="flex items-baseline justify-between text-xs text-gray-600 pt-1 border-t border-gray-100">
                  <span>Current Bill:</span>
                  <span className="text-sm font-black text-emerald-800 font-mono">
                    ${totalCartSubtotal.toFixed(2)}
                  </span>
                </div>

                <Link
                  href="/Orders"
                  className="w-full py-2.5 px-3 bg-gradient-to-r from-emerald-600 to-teal-700 hover:from-emerald-700 hover:to-teal-800 text-white rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 shadow-xs transition-all active:scale-95"
                >
                  <ShoppingBag size={13} />
                  <span>View Order Menu &amp; Bill</span>
                </Link>
              </div>
            </div>

            {/* Food Picture Cards Grid Area */}
            <div className="flex-1 w-full min-w-0">

              {/* Mobile Category Horizontal Scrolling Navigation (Mobile Only) */}
              <div className="md:hidden mb-4">
                <div className="flex items-center justify-between mb-2 px-0.5">
                  <span className="text-xs font-bold text-gray-700 uppercase tracking-wider flex items-center gap-1.5">
                    <span>Menu Categories</span>
                  </span>
                  <span className="text-[11px] text-emerald-700 font-bold bg-emerald-50 border border-emerald-200/60 px-2 py-0.5 rounded-full">
                    {filteredItems.length} dishes
                  </span>
                </div>
                <div className="flex items-center gap-2 overflow-x-auto pb-2 -mx-4 px-4 sm:mx-0 sm:px-0 scrollbar-none">
                  {CATEGORY_TABS.map((cat) => {
                    const isActive = selectedCategory === cat.id;
                    return (
                      <button
                        key={cat.id}
                        type="button"
                        onClick={() => setSelectedCategory(cat.id)}
                        className={`flex items-center gap-1.5 shrink-0 px-3.5 py-2 rounded-xl text-xs font-bold transition-all duration-150 active:scale-95 cursor-pointer ${
                          isActive
                            ? "bg-emerald-600 text-white shadow-sm ring-2 ring-emerald-600/30"
                            : "bg-white text-gray-700 border border-gray-200/90 hover:bg-emerald-50 hover:text-emerald-700"
                        }`}
                      >
                        <span className="text-sm leading-none">{cat.emoji}</span>
                        <span>{cat.label}</span>
                        <span
                          className={`text-[10px] px-1.5 py-0.2 rounded-full font-bold ${
                            isActive ? "bg-white/25 text-white" : "bg-gray-100 text-gray-500"
                          }`}
                        >
                          {cat.count}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Search & Filter Toolbar */}
              <div className="bg-white rounded-2xl p-3.5 sm:p-4 border border-gray-200 shadow-xs mb-6 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
                {/* Search Bar */}
                <div className="relative flex-1">
                  <Search
                    size={16}
                    className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400"
                  />
                  <input
                    type="text"
                    placeholder="Search dishes, ingredients, tags..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-9 pr-8 py-2.5 text-xs sm:text-sm bg-gray-50 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:bg-white transition-all text-gray-800 placeholder-gray-400"
                  />
                  {searchQuery && (
                    <button
                      onClick={() => setSearchQuery("")}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-gray-400 hover:text-gray-600 p-1"
                    >
                      Clear
                    </button>
                  )}
                </div>

                {/* Filters / Sort Controls */}
                <div className="flex items-center gap-2">

                  {/* Vegetarian Filter Pill */}
                  <button
                    type="button"
                    onClick={() => setVegetarianOnly(!vegetarianOnly)}
                    className={`flex-1 sm:flex-none flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-colors border cursor-pointer ${vegetarianOnly
                      ? "bg-emerald-600 text-white border-emerald-600 shadow-xs"
                      : "bg-gray-50 text-gray-700 border-gray-200 hover:bg-gray-100"
                      }`}
                  >
                    <span>🌱 Veg Only</span>
                  </button>

                  {/* Sort Dropdown */}
                  <div className="relative flex-1 sm:flex-none flex items-center">
                    <ArrowUpDown size={14} className="absolute left-3 text-gray-400 pointer-events-none" />
                    <select
                      value={sortBy}
                      onChange={(e) => setSortBy(e.target.value as any)}
                      aria-label="Sort dishes"
                      className="w-full sm:w-auto pl-8 pr-7 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-xs text-gray-700 font-medium focus:outline-none focus:ring-2 focus:ring-emerald-500 cursor-pointer"
                    >
                      <option value="featured">Sort: Featured</option>
                      <option value="rating">Highest Rated</option>
                      <option value="price-asc">Price: Low to High</option>
                      <option value="price-desc">Price: High to Low</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Toast Notification when item added */}
              {lastAddedItem && (
                <div className="mb-4 flex items-center justify-between p-3 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-medium shadow-xs animate-fadeIn">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 size={16} className="text-emerald-600 shrink-0" />
                    <span>
                      Added <strong>{lastAddedItem}</strong> to order!
                    </span>
                  </div>
                </div>
              )}

              {/* Cards Grid */}
              {filteredItems.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
                  {filteredItems.map((item, idx) => (
                    <PictureCard
                      key={item.id}
                      item={item}
                      onAddToCartAction={handleAddToCart}
                      index={idx}
                    />
                  ))}
                </div>
              ) : (
                /* Empty state */
                <div className="text-center py-16 px-4 bg-white rounded-3xl border border-dashed border-gray-300">
                  <div className="w-16 h-16 mx-auto rounded-full bg-emerald-50 flex items-center justify-center text-emerald-600 mb-3">
                    <Search size={28} />
                  </div>
                  <h3 className="text-lg font-bold text-gray-900">
                    No dishes found
                  </h3>
                  <p className="text-xs text-gray-500 mt-1 max-w-sm mx-auto">
                    We couldn&apos;t find any items matching &quot;{searchQuery}&quot; in this category.
                  </p>
                  <button
                    onClick={() => {
                      setSearchQuery("");
                      setSelectedCategory("all");
                      setVegetarianOnly(false);
                    }}
                    className="mt-4 px-4 py-2 text-xs font-semibold text-white bg-emerald-600 rounded-xl hover:bg-emerald-700 transition-colors"
                  >
                    Reset all filters
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>

      </div>

      <Footer />
    </div>
  );
}

export default function FoodPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-slate-50 flex items-center justify-center">
          <div className="flex flex-col items-center gap-3">
            <div className="w-9 h-9 border-3 border-emerald-600 border-t-transparent rounded-full animate-spin" />
            <span className="text-xs font-semibold text-emerald-800">
              Loading menu...
            </span>
          </div>
        </div>
      }
    >
      <FoodCatalogContent />
    </Suspense>
  );
}
