"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import type { LucideIcon } from "lucide-react";
import {
  Search,
  Pizza,
  Beef,
  Fish,
  Salad,
  IceCream,
  CupSoda,
  Leaf,
  Soup,
  UtensilsCrossed,
  ShoppingBag,
  Store,
  Hamburger,
  Flame,
} from "lucide-react";

import { FOOD_ITEMS } from "../Food/foodData";

type CategoryDef = {
  id: string;
  label: string;
  icon: LucideIcon;
};

export const CATEGORY_DEFINITIONS: CategoryDef[] = [
  { id: "all", label: "All dishes", icon: UtensilsCrossed },
  { id: "promotion", label: "Special Promotions", icon: Flame },
  { id: "pizza", label: "Pizza", icon: Pizza },
  { id: "burgers", label: "Burgers", icon: Hamburger },
  { id: "sushi", label: "Sushi", icon: Fish },
  { id: "soups", label: "Soups", icon: Soup },
  { id: "salads", label: "Salads", icon: Salad },
  { id: "vegan", label: "Vegan", icon: Leaf },
  { id: "drinks", label: "Drinks", icon: CupSoda },
  { id: "desserts", label: "Desserts", icon: IceCream },
];

export type Category = CategoryDef & {
  count: number;
};

export function getCategoryCounts(): Record<string, number> {
  const counts: Record<string, number> = {
    all: FOOD_ITEMS.length,
    promotion: FOOD_ITEMS.filter(
      (item) => item.categoryId === "promotion" || item.id.startsWith("disc-") || item.isPromotion
    ).length,
  };

  FOOD_ITEMS.forEach((item) => {
    if (item.categoryId && item.categoryId !== "promotion") {
      counts[item.categoryId] = (counts[item.categoryId] || 0) + 1;
    }
  });

  return counts;
}

export const CATEGORIES: Category[] = CATEGORY_DEFINITIONS.map((c) => {
  const counts = getCategoryCounts();
  return {
    ...c,
    count: counts[c.id] ?? 0,
  };
});

import { useLanguage } from "../context/LanguageContext";

export type FoodSidebarProps = {
  activeCategory?: string;
  onSelectAction?: (id: string) => void;
  cartCount?: number;
  topOffset?: number;
  showBrand?: boolean;
  className?: string;
};

export default function FoodSidebar({
  activeCategory = "all",
  onSelectAction,
  cartCount = 0,
  topOffset = 0,
  showBrand = true,
  className = "",
}: FoodSidebarProps) {
  const router = useRouter();
  const { t, getCategoryLabel } = useLanguage();
  const [query, setQuery] = useState("");
  const [internalActive, setInternalActive] = useState(activeCategory);
  const active = activeCategory ?? internalActive;

  const categories = useMemo(() => {
    const counts = getCategoryCounts();
    return CATEGORY_DEFINITIONS.map((c) => ({
      ...c,
      count: counts[c.id] ?? 0,
    }));
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return categories;
    return categories.filter((c) => {
      const translated = getCategoryLabel(c.id, c.label).toLowerCase();
      return c.label.toLowerCase().includes(q) || translated.includes(q);
    });
  }, [query, categories, getCategoryLabel]);

  const handleSelect = (id: string) => {
    setInternalActive(id);
    if (onSelectAction) {
      onSelectAction(id);
    } else {
      router.push(id === "all" ? "/Food" : `/Food?category=${id}`);
    }
  };

  return (
    <aside
      aria-label="Food Categories Sidebar"
      className={`hidden xl:flex w-full xl:w-64 shrink-0 flex-col justify-between overflow-hidden rounded-3xl border border-gray-200/80 bg-white shadow-xs ${className}`}
    >
      {/* Brand */}
      {showBrand && (
        <div className="px-5 pt-4 pb-3 border-b border-gray-100 shrink-0">
          <div className="flex items-center gap-2.5">
            <img
              src="/image/logo.png"
              alt="TastyByte Logo"
              className="h-12 w-auto object-contain"
            />
            <span
              className="text-[17px] font-bold tracking-tight text-[#28361F]"
              style={{ fontFamily: "Georgia, 'Times New Roman', serif" }}
            >
              {t('categories.shopForFood', 'Shop For Food')}
            </span>
          </div>
          <p className="mt-1 text-[12px] text-[#6E7565]">
            {t('categories.browseCategory', 'Browse the menu by category')} • <b><span className="text-emerald-600 font-semibold">{t('categories.freshDishes', 'Fresh dishes every day')}</span></b>
          </p>
        </div>
      )}

      {/* Category list */}
      <nav className="flex-1 flex flex-col justify-between px-3 py-2.5 overflow-y-auto">
        <ul className="flex flex-col justify-between h-full gap-1">
          {filtered.map(({ id, label, icon: Icon, count }) => {
            const isActive = active === id;
            const translatedLabel = getCategoryLabel(id, label);

            return (
              <li key={id} className="flex-1 flex">
                <button
                  type="button"
                  onClick={() => handleSelect(id)}
                  className={`flex w-full items-center justify-between rounded-xl px-3 py-2 text-left text-[13.5px] font-medium transition-colors ${isActive
                      ? "bg-emerald-500 text-white shadow-xs"
                      : "text-[#3F4636] hover:bg-emerald-50 hover:text-emerald-700"
                    }`}
                >
                  <span className="flex items-center gap-2.5">
                    <Icon size={16} className={isActive ? "text-white" : "text-[#5F6756]"} />
                    <span>{translatedLabel}</span>
                  </span>
                  <span
                    className={`rounded-full px-2 py-0.5 text-[11px] font-bold ${isActive ? "bg-white/20 text-white" : "text-[#9A9580] bg-gray-50"
                      }`}
                  >
                    {count}
                  </span>
                </button>
              </li>
            );
          })}
          {filtered.length === 0 && (
            <li className="px-3 py-4 text-center text-[12.5px] text-[#9A9580]">
              {t('categories.noCategoriesMatch', 'No categories match')} &quot;{query}&quot;
            </li>
          )}
        </ul>
      </nav>
    </aside>
  );
}