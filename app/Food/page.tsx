"use client";

import Link from "next/link";
import { useMemo, useState, useEffect, useRef, Suspense } from "react";
import { useRouter } from "next/navigation";
import { useSearchParams } from "next/navigation";
import TopBar from "../components/topbar";
import Navbar from "../components/navbar";
import Sidebar, { CATEGORY_DEFINITIONS, getCategoryCounts } from "../components/sidebar";
import HorizontalCategories from "../components/HorizontalCategories";
import { useLanguage } from "../context/LanguageContext";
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
  Zap,
  Leaf,
  ChevronDown,
  Check,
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
  { label: string; description: string }
> = {
  all: {
    label: "All Dishes",
    description: "Browse our complete chef-crafted food & beverage selection.",
  },
  promotion: {
    label: "Exclusive Promotion Menu",
    description:
      "Special discounted dishes, chef spotlight platters, and exclusive deals up to 50% OFF.",
  },
  pizza: {
    label: "Artisan Pizzas",
    description:
      "Hand-stretched dough fermented for 48 hours, baked in wood-fired ovens.",
  },
  burgers: {
    label: "Gourmet Burgers",
    description:
      "Prime aged beef patties and buttermilk chicken served on toasted brioche.",
  },
  sushi: {
    label: "Japanese Sushi & Sashimi",
    description:
      "Ultra-fresh sashimi-grade fish skillfully prepared by our master sushi chefs.",
  },
  soups: {
    label: "Warm Soups & Noodles",
    description:
      "Hearty, nutrient-rich broths simmered for hours with premium ingredients.",
  },
  salads: {
    label: "Fresh Organic Salads",
    description:
      "Crispy greens, vibrant seasonal veggies, and scratch-made dressings.",
  },
  vegan: {
    label: "Plant-Based & Vegan",
    description:
      "100% plant-powered creations packed with wholesome flavor and nourishment.",
  },
  drinks: {
    label: "Artisanal Drinks & Brews",
    description:
      "Handcrafted specialty coffee, mocktails, iced teas, and refreshing smoothies.",
  },
  desserts: {
    label: "Handcrafted Desserts",
    description:
      "Decadent cakes, traditional pastries, and sweet delights to finish your meal.",
  },
};

const CATEGORY_DESC_KH: Record<string, string> = {
  all: "រុករកមុខម្ហូប និងភេសជ្ជៈដ៏សម្បូរបែបដែលចម្អិនយ៉ាងផ្ចិតផ្ចង់ដោយចុងភៅជំនាញ។",
  promotion: "មុខម្ហូបបញ្ចុះតម្លៃពិសេស មុខម្ហូបណែនាំពីចុងភៅ និងការបញ្ចុះតម្លៃរហូតដល់ 50%។",
  pizza: "ម្សៅច្របាច់ដោយដៃផ្អាប់ ៤៨ ម៉ោង ដុតក្នុងឡអុសបែបប្រពៃណី។",
  burgers: "សាច់គោពិសេស និងសាច់មាន់បំពង buttermilk លើនំបុ័ង brioche អាំងស្រួយ។",
  sushi: "ត្រីស្រស់កម្រិត sashimi រៀបចំយ៉ាងស្ទាត់ជំនាញដោយមេចុងភៅស៊ូស៊ី។",
  soups: "ទឹកស៊ុបខាប់សម្បូរជីវជាតិ រម្ងាស់ជាច្រើនម៉ោងជាមួយគ្រឿងផ្សំពិសេស។",
  salads: "បន្លែស្រួយស្រស់ បន្លែតាមរដូវកាល និងទឹកជ្រលក់សាឡាត់ធ្វើដោយផ្ទាល់ដៃ។",
  vegan: "ម្ហូបធ្វើពីរុក្ខជាតិ ១០០% ពោរពេញដោយឱជារស និងសារធាតុចិញ្ចឹម។",
  drinks: "កាហ្វេពិសេសធ្វើដោយដៃ ម៉ុកថែល តែទឹកកក និងទឹកក្រឡុកផ្លែឈើស្រស់ស្រាយ។",
  desserts: "នំខេកឈ្ងុយឆ្ងាញ់ នំកុម្មង់ និងបង្អែមផ្អែមល្ហែមដើម្បីបញ្ចប់អាហាររបស់អ្នក។",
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
  const categoryCounts = useMemo(() => getCategoryCounts(), []);

  // Accurate menu count for current category
  const currentCategoryCount = useMemo(() => {
    if (selectedCategory === "all") return FOOD_ITEMS.length;
    if (selectedCategory === "promotion") {
      return FOOD_ITEMS.filter(
        (item) => item.categoryId === "promotion" || item.id.startsWith("disc-") || item.isPromotion
      ).length;
    }
    return FOOD_ITEMS.filter((item) => item.categoryId === selectedCategory).length;
  }, [selectedCategory]);

  const { t, getCategoryLabel, language } = useLanguage();
  const { requireAuth } = useAuth();
  const { orders, activeOrders, totalCartCount, totalCartSubtotal } = useOrders();

  // Filter & sort food items
  const filteredItems = useMemo(() => {
    return FOOD_ITEMS.filter((item) => {
      // Category match
      if (selectedCategory === "promotion") {
        const isPromo = item.id.startsWith("disc-") || item.isPromotion || item.categoryId === "promotion";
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
                <span>{t('categories.shopForFood', 'Our Food Menu & Ordering')}</span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
                {getCategoryLabel(selectedCategory, currentMeta.label)}
              </h1>
              <p className="mt-1 text-xs sm:text-sm text-emerald-100/90 max-w-xl">
                {language === 'kh' ? (CATEGORY_DESC_KH[selectedCategory] || currentMeta.description) : currentMeta.description}
              </p>
            </div>

            {/* Header Right Stats */}
            <div className="flex items-center gap-3 flex-wrap">
              <div className="flex items-center gap-3 bg-white/10 backdrop-blur-md px-4 py-2 rounded-2xl border border-white/20">
                <div className="text-left">
                  <div className="text-[10px] text-emerald-200 uppercase font-medium">
                    {t('cart.dishes', 'Menu Total')}
                  </div>
                  <div className="text-base font-bold text-white">
                    {currentCategoryCount} {language === 'kh' ? 'មុខ' : 'Items'}
                  </div>
                </div>
                <div className="h-7 w-px bg-white/20" />
                <div className="text-left">
                  <div className="text-[10px] text-emerald-200 uppercase font-medium">
                    Displayed
                  </div>
                  <div className="text-base font-bold text-amber-300">
                    {filteredItems.length}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Horizontal Categories for Mobile, iPad & Tablet (< xl) */}
        <div className="block xl:hidden max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 pb-1">
          <HorizontalCategories
            activeCategory={selectedCategory}
            onSelectCategory={(id) => setSelectedCategory(id)}
            sticky={false}
            className="rounded-2xl border border-gray-200/80 bg-white shadow-2xs"
          />
        </div>

        {/* Main Content Layout */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 sm:py-6 xl:py-8">
          <div className="flex flex-col xl:flex-row items-start gap-6 xl:gap-8">

            {/* Left Category Sidebar with amount of each menu (Desktop xl+) */}
            <div className="hidden xl:block w-64 shrink-0 sticky top-20">
              <Sidebar
                activeCategory={selectedCategory}
                onSelectAction={(id) => setSelectedCategory(id)}
                cartCount={totalCartCount}
              />
            </div>

            {/* Food Picture Cards Grid Area */}
            <div className="flex-1 w-full min-w-0">

              {/* Search & Filter Toolbar */}
              <div className="bg-white rounded-2xl p-4 border border-gray-200 shadow-xs mb-6 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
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
                    className="w-full pl-9 pr-4 py-2 text-xs sm:text-sm bg-gray-50 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:bg-white transition-all text-gray-800 placeholder-gray-400"
                  />
                  {searchQuery && (
                    <button
                      onClick={() => setSearchQuery("")}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-gray-400 hover:text-gray-600"
                    >
                      Clear
                    </button>
                  )}
                </div>

                {/* Filters / Sort Controls */}
                <div className="flex items-center gap-2 flex-wrap">

                  {/* Vegetarian Filter Pill */}
                  <button
                    type="button"
                    onClick={() => setVegetarianOnly(!vegetarianOnly)}
                    className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold transition-colors border ${vegetarianOnly
                      ? "bg-emerald-600 text-white border-emerald-600"
                      : "bg-gray-50 text-gray-700 border-gray-200 hover:bg-gray-100"
                      }`}
                  >
                    <span>🌱 Veg Only</span>
                  </button>

                  {/* Sort Dropdown */}
                  <div className="relative flex items-center">
                    <ArrowUpDown size={14} className="absolute left-3 text-gray-400 pointer-events-none" />
                    <select
                      value={sortBy}
                      onChange={(e) => setSortBy(e.target.value as any)}
                      aria-label="Sort dishes"
                      className="pl-8 pr-7 py-2 bg-gray-50 border border-gray-200 rounded-xl text-xs text-gray-700 font-medium focus:outline-none focus:ring-2 focus:ring-emerald-500 cursor-pointer"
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
                      {t('cart.justAdded', 'Added to order!')} <strong>{lastAddedItem}</strong>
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
                    {t('search.noItemsFound', 'No dishes found')}
                  </h3>
                  <p className="text-xs text-gray-500 mt-1 max-w-sm mx-auto">
                    {searchQuery ? `"${searchQuery}"` : ""}
                  </p>
                  <button
                    onClick={() => {
                      setSearchQuery("");
                      setSelectedCategory("all");
                      setVegetarianOnly(false);
                    }}
                    className="mt-4 px-4 py-2 text-xs font-semibold text-white bg-emerald-600 rounded-xl hover:bg-emerald-700 transition-colors"
                  >
                    {t('search.clearFilters', 'Reset all filters')}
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
