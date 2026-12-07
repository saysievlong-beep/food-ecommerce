"use client";

import React from "react";
import { Flame, ArrowRight, Star } from "lucide-react";

interface TrendingDishesRowProps {
  onExploreAll?: () => void;
}

export default function TrendingDishesRow({
  onExploreAll,
}: TrendingDishesRowProps) {
  const trendingDishes = [
    {
      id: "td-1",
      name: "Chicken Salad",
      price: "$12.70",
      rating: "4.9",
      sold: "480 sold",
      imageUrl:
        "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=200&q=80",
    },
    {
      id: "td-2",
      name: "Caesar Noodles",
      price: "$12.70",
      rating: "4.8",
      sold: "390 sold",
      imageUrl:
        "https://images.unsplash.com/photo-1559847844-5315695dadae?auto=format&fit=crop&w=200&q=80",
    },
    {
      id: "td-3",
      name: "Stir Fried Noodles",
      price: "$14.70",
      rating: "4.9",
      sold: "610 sold",
      imageUrl:
        "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=200&q=80",
    },
    {
      id: "td-4",
      name: "Quinoa Salmon Bowl",
      price: "$16.50",
      rating: "4.9",
      sold: "320 sold",
      imageUrl:
        "https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=200&q=80",
    },
  ];

  return (
    <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-[0_2px_8px_rgba(0,0,0,0.02)]">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Flame className="w-4 h-4 text-orange-500 fill-orange-500" />
          <h3 className="text-sm font-bold text-gray-900 tracking-tight">
            Top Trending Culinary Dishes
          </h3>
        </div>

        <button
          onClick={onExploreAll}
          className="flex items-center gap-1 text-xs font-bold text-[#05a363] hover:text-emerald-800 transition-colors cursor-pointer"
        >
          <span>Explore All Dishes</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* 4 Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
        {trendingDishes.map((dish) => (
          <div
            key={dish.id}
            onClick={onExploreAll}
            role="button"
            tabIndex={0}
            className="flex items-center gap-3 p-3 rounded-2xl border border-slate-200/80 bg-white hover:border-emerald-300 hover:shadow-sm hover:-translate-y-0.5 active:scale-[0.98] transition-all duration-150 cursor-pointer select-none touch-manipulation group"
          >
            {/* Photo */}
            <div className="w-13 h-13 rounded-xl overflow-hidden bg-slate-100 shrink-0 border border-slate-100 shadow-2xs">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={dish.imageUrl}
                alt={dish.name}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
              />
            </div>

            {/* Info */}
            <div className="min-w-0 flex-1">
              <h4 className="text-xs font-bold text-slate-900 truncate group-hover:text-emerald-700 transition-colors">
                {dish.name}
              </h4>
              <div className="text-xs font-black text-emerald-600 mt-0.5">
                {dish.price}
              </div>
              <div className="text-[10px] text-slate-400 flex items-center gap-1 mt-0.5 font-medium">
                <span className="text-amber-500">★</span>
                <span className="font-bold text-slate-700">{dish.rating}</span>
                <span>({dish.sold})</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
