"use client";

import React, { useMemo } from "react";
import { useRouter } from "next/navigation";
import { CATEGORY_DEFINITIONS, getCategoryCounts } from "./sidebar";
import { useLanguage } from "../context/LanguageContext";

interface HorizontalCategoriesProps {
  activeCategory?: string;
  onSelectCategory?: (id: string) => void;
  className?: string;
  sticky?: boolean;
}

export default function HorizontalCategories({
  activeCategory = "all",
  onSelectCategory,
  className = "",
  sticky = true,
}: HorizontalCategoriesProps) {
  const router = useRouter();
  const { getCategoryLabel } = useLanguage();
  const counts = useMemo(() => getCategoryCounts(), []);

  const handleClick = (id: string) => {
    if (onSelectCategory) {
      onSelectCategory(id);
    } else {
      router.push(id === "all" ? "/Food" : `/Food?category=${id}`);
    }
  };

  return (
    <div
      aria-label="Food category horizontal navigation"
      className={`w-full overflow-hidden ${
        sticky
          ? "sticky top-16 z-30 bg-white/95 backdrop-blur-md border-b border-gray-200/80 shadow-xs"
          : ""
      } ${className}`}
    >
      <div className="flex items-center gap-2 overflow-x-auto no-scrollbar scroll-smooth py-2 px-3 sm:px-6">
        {CATEGORY_DEFINITIONS.map(({ id, label, icon: Icon }) => {
          const isActive = activeCategory === id;
          const count = counts[id] ?? 0;
          const translatedLabel = getCategoryLabel(id, label);

          return (
            <button
              key={id}
              type="button"
              onClick={() => handleClick(id)}
              className={`flex items-center gap-2 px-3.5 py-1.5 sm:py-2 rounded-full text-xs font-semibold whitespace-nowrap shrink-0 transition-all active:scale-95 cursor-pointer ${
                isActive
                  ? "bg-emerald-600 text-white shadow-sm ring-2 ring-emerald-600/20 font-bold"
                  : "bg-gray-100 hover:bg-gray-200/90 text-gray-700 border border-gray-200/60"
              }`}
              title={`${translatedLabel} (${count})`}
            >
              <Icon
                size={15}
                className={isActive ? "text-white stroke-[2.2]" : "text-gray-500 stroke-[1.8]"}
              />
              <span>{translatedLabel}</span>
              <span
                className={`text-[10px] px-1.5 py-0.5 rounded-full font-bold leading-none ${
                  isActive
                    ? "bg-white/25 text-white"
                    : "bg-white text-gray-600 border border-gray-200"
                }`}
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
