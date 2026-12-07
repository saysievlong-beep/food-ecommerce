"use client";

import React from "react";
import { Flame, ArrowRight, Star } from "lucide-react";
import { DateRangeFilter } from "./AdminStatCards";
import { useLanguage } from "../../context/LanguageContext";

interface BestSellingDishesCardProps {
  dateRange?: DateRangeFilter;
  onNavigateDishes?: () => void;
}

export default function BestSellingDishesCard({
  dateRange = "today",
  onNavigateDishes,
}: BestSellingDishesCardProps) {
  const { isKhmer } = useLanguage();
  // Today's Ranking
  const todayDishes = [
    {
      id: "bsd-1",
      rank: 1,
      name: "Truffle Wagyu Burger",
      category: "Gourmet Burgers",
      price: "$18.00",
      revenue: "$2,556",
      soldCount: 142,
      rating: "4.9",
      imageUrl:
        "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=200&q=80",
      trend: "+18% today",
    },
    {
      id: "bsd-2",
      rank: 2,
      name: "Salmon Quinoa Poke Bowl",
      category: "Healthy Bowls",
      price: "$16.50",
      revenue: "$1,947",
      soldCount: 118,
      rating: "4.9",
      imageUrl:
        "https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=200&q=80",
      trend: "+12% today",
    },
    {
      id: "bsd-3",
      rank: 3,
      name: "Spicy Basil Stir-Fried Noodles",
      category: "Asian Wok",
      price: "$14.70",
      revenue: "$1,440",
      soldCount: 98,
      rating: "4.8",
      imageUrl:
        "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=200&q=80",
      trend: "+9% today",
    },
    {
      id: "bsd-4",
      rank: 4,
      name: "Classic Caesar & Grilled Chicken",
      category: "Fresh Salads",
      price: "$12.70",
      revenue: "$1,092",
      soldCount: 86,
      rating: "4.7",
      imageUrl:
        "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=200&q=80",
      trend: "+5% today",
    },
    {
      id: "bsd-5",
      rank: 5,
      name: "Matcha Lava Cake & Gelato",
      category: "Artisan Desserts",
      price: "$7.50",
      revenue: "$555",
      soldCount: 74,
      rating: "4.9",
      imageUrl:
        "https://images.unsplash.com/photo-1587314168485-3236d6710814?auto=format&fit=crop&w=200&q=80",
      trend: "+15% today",
    },
  ];

  // This Week Ranking
  const weekDishes = [
    {
      id: "bsd-1",
      rank: 1,
      name: "Truffle Wagyu Burger",
      category: "Gourmet Burgers",
      price: "$18.00",
      revenue: "$16,020",
      soldCount: 890,
      rating: "4.9",
      imageUrl:
        "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=200&q=80",
      trend: "+24% week",
    },
    {
      id: "bsd-2",
      rank: 2,
      name: "Salmon Quinoa Poke Bowl",
      category: "Healthy Bowls",
      price: "$16.50",
      revenue: "$11,467",
      soldCount: 695,
      rating: "4.9",
      imageUrl:
        "https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=200&q=80",
      trend: "+14% week",
    },
    {
      id: "bsd-3",
      rank: 3,
      name: "Spicy Basil Stir-Fried Noodles",
      category: "Asian Wok",
      price: "$14.70",
      revenue: "$10,878",
      soldCount: 740,
      rating: "4.8",
      imageUrl:
        "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=200&q=80",
      trend: "+19% week",
    },
    {
      id: "bsd-4",
      rank: 4,
      name: "Classic Caesar & Grilled Chicken",
      category: "Fresh Salads",
      price: "$12.70",
      revenue: "$6,096",
      soldCount: 480,
      rating: "4.7",
      imageUrl:
        "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=200&q=80",
      trend: "+8% week",
    },
    {
      id: "bsd-5",
      rank: 5,
      name: "Matcha Lava Cake & Gelato",
      category: "Artisan Desserts",
      price: "$7.50",
      revenue: "$3,690",
      soldCount: 492,
      rating: "4.9",
      imageUrl:
        "https://images.unsplash.com/photo-1587314168485-3236d6710814?auto=format&fit=crop&w=200&q=80",
      trend: "+11% week",
    },
  ];

  // This Month Ranking
  const monthDishes = [
    {
      id: "bsd-1",
      rank: 1,
      name: "Truffle Wagyu Burger",
      category: "Gourmet Burgers",
      price: "$18.00",
      revenue: "$69,120",
      soldCount: 3840,
      rating: "4.9",
      imageUrl:
        "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=200&q=80",
      trend: "+31% month",
    },
    {
      id: "bsd-2",
      rank: 2,
      name: "Salmon Quinoa Poke Bowl",
      category: "Healthy Bowls",
      price: "$16.50",
      revenue: "$49,170",
      soldCount: 2980,
      rating: "4.9",
      imageUrl:
        "https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=200&q=80",
      trend: "+25% month",
    },
    {
      id: "bsd-3",
      rank: 3,
      name: "Spicy Basil Stir-Fried Noodles",
      category: "Asian Wok",
      price: "$14.70",
      revenue: "$41,307",
      soldCount: 2810,
      rating: "4.8",
      imageUrl:
        "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=200&q=80",
      trend: "+18% month",
    },
    {
      id: "bsd-4",
      rank: 4,
      name: "Classic Caesar & Grilled Chicken",
      category: "Fresh Salads",
      price: "$12.70",
      revenue: "$26,924",
      soldCount: 2120,
      rating: "4.7",
      imageUrl:
        "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=200&q=80",
      trend: "+12% month",
    },
    {
      id: "bsd-5",
      rank: 5,
      name: "Matcha Lava Cake & Gelato",
      category: "Artisan Desserts",
      price: "$7.50",
      revenue: "$14,625",
      soldCount: 1950,
      rating: "4.9",
      imageUrl:
        "https://images.unsplash.com/photo-1587314168485-3236d6710814?auto=format&fit=crop&w=200&q=80",
      trend: "+16% month",
    },
  ];

  // This Year Ranking (Fiscal 2026)
  const yearDishes = [
    {
      id: "bsd-1",
      rank: 1,
      name: "Truffle Wagyu Burger",
      category: "Gourmet Burgers",
      price: "$18.00",
      revenue: "$765,000",
      soldCount: 42500,
      rating: "4.9",
      imageUrl:
        "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=200&q=80",
      trend: "+28% year",
    },
    {
      id: "bsd-2",
      rank: 2,
      name: "Salmon Quinoa Poke Bowl",
      category: "Healthy Bowls",
      price: "$16.50",
      revenue: "$564,300",
      soldCount: 34200,
      rating: "4.9",
      imageUrl:
        "https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=200&q=80",
      trend: "+22% year",
    },
    {
      id: "bsd-3",
      rank: 3,
      name: "Spicy Basil Stir-Fried Noodles",
      category: "Asian Wok",
      price: "$14.70",
      revenue: "$461,580",
      soldCount: 31400,
      rating: "4.8",
      imageUrl:
        "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=200&q=80",
      trend: "+19% year",
    },
    {
      id: "bsd-4",
      rank: 4,
      name: "Classic Caesar & Grilled Chicken",
      category: "Fresh Salads",
      price: "$12.70",
      revenue: "$314,960",
      soldCount: 24800,
      rating: "4.7",
      imageUrl:
        "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=200&q=80",
      trend: "+14% year",
    },
    {
      id: "bsd-5",
      rank: 5,
      name: "Matcha Lava Cake & Gelato",
      category: "Artisan Desserts",
      price: "$7.50",
      revenue: "$161,250",
      soldCount: 21500,
      rating: "4.9",
      imageUrl:
        "https://images.unsplash.com/photo-1587314168485-3236d6710814?auto=format&fit=crop&w=200&q=80",
      trend: "+17% year",
    },
  ];

  const displayedDishes =
    dateRange === "today"
      ? todayDishes
      : dateRange === "week"
      ? weekDishes
      : dateRange === "month"
      ? monthDishes
      : yearDishes;

  const dateBadge =
    dateRange === "today" ? (
      <span className="px-1.5 py-0.2 rounded-full bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-400 text-[9px] font-bold">
        {isKhmer ? "ថ្ងៃនេះ" : "Today"}
      </span>
    ) : dateRange === "week" ? (
      <span className="px-1.5 py-0.2 rounded-full bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-400 text-[9px] font-bold">
        {isKhmer ? "សប្តាហ៍នេះ" : "This Week"}
      </span>
    ) : dateRange === "month" ? (
      <span className="px-1.5 py-0.2 rounded-full bg-purple-50 dark:bg-purple-950/60 text-purple-700 dark:text-purple-400 text-[9px] font-bold">
        {isKhmer ? "ខែនេះ" : "This Month"}
      </span>
    ) : (
      <span className="px-1.5 py-0.2 rounded-full bg-emerald-100/80 dark:bg-emerald-950/80 text-emerald-700 dark:text-emerald-300 text-[9px] font-black uppercase tracking-wider border border-emerald-300/80 dark:border-emerald-700/60">
        {isKhmer ? "ឆ្នាំនេះ (2026)" : "This Year (2026)"}
      </span>
    );

  const getRankBadge = (rank: number) => {
    switch (rank) {
      case 1:
        return "bg-amber-500 text-white shadow-xs font-black ring-2 ring-amber-300";
      case 2:
        return "bg-slate-400 text-white shadow-xs font-bold ring-2 ring-slate-200";
      case 3:
        return "bg-amber-700 text-white shadow-xs font-bold ring-2 ring-amber-600/30";
      default:
        return "bg-slate-100 text-slate-600 font-bold";
    }
  };

  return (
    <div className="bg-white dark:bg-slate-900 rounded-2xl p-3.5 sm:p-4 border border-slate-200/80 dark:border-slate-800 shadow-xs flex flex-col justify-between transition-all duration-300">
      {/* Header */}
      <div className="flex items-center justify-between pb-2 border-b border-gray-100 dark:border-slate-800">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded-lg bg-orange-50 dark:bg-orange-950/60 text-orange-600 dark:text-orange-400 flex items-center justify-center shrink-0">
            <Flame className="w-3.5 h-3.5 fill-orange-500 text-orange-500" />
          </div>
          <div>
            <h3 className="text-xs font-bold text-gray-900 dark:text-white tracking-tight flex items-center gap-1.5">
              <span>{isKhmer ? "មុខម្ហូបលក់ដាច់បំផុត" : "Best-Selling Dishes"}</span>
              {dateBadge}
            </h3>
            <p className="text-[10px] text-gray-400">
              {isKhmer ? "ចំណាត់ថ្នាក់តាមចំនួនកុម្ម៉ង់ និងចំណូលសរុប" : "Ranked by kitchen order frequency & gross revenue"}
            </p>
          </div>
        </div>

        {onNavigateDishes && (
          <button
            type="button"
            onClick={onNavigateDishes}
            className="flex items-center gap-1 text-[10px] font-bold text-emerald-700 dark:text-emerald-400 hover:text-emerald-800 transition-colors cursor-pointer"
          >
            <span>{isKhmer ? "មុខម្ហូបទាំងអស់" : "All Dishes"}</span>
            <ArrowRight className="w-3 h-3" />
          </button>
        )}
      </div>

      {/* Dishes List with Smooth Transitions */}
      <div className="divide-y divide-slate-100 dark:divide-slate-800 my-0.5 transition-all duration-300">
        {displayedDishes.map((dish) => (
          <div
            key={dish.id}
            role="button"
            tabIndex={0}
            onClick={onNavigateDishes}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                onNavigateDishes?.();
              }
            }}
            className="py-1.5 flex items-center justify-between gap-2.5 hover:bg-slate-50 dark:hover:bg-slate-800/60 rounded-xl px-1.5 transition-all cursor-pointer group select-none"
            title={`View ${dish.name} in Dishes Menu`}
          >
            {/* Rank + Photo + Info */}
            <div className="flex items-center gap-2 min-w-0">
              <span
                className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] shrink-0 ${getRankBadge(
                  dish.rank
                )}`}
              >
                {dish.rank}
              </span>

              <div className="w-7 h-7 rounded-lg overflow-hidden bg-slate-100 dark:bg-slate-800 shrink-0 border border-slate-200/60 dark:border-slate-700">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={dish.imageUrl}
                  alt={dish.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-200"
                />
              </div>

              <div className="min-w-0">
                <div className="flex items-center gap-1.5">
                  <h4 className="text-[11px] font-bold text-gray-900 dark:text-white group-hover:text-emerald-700 truncate transition-colors">
                    {dish.name}
                  </h4>
                  <span className="text-[9px] font-medium text-emerald-600 hidden sm:inline">
                    {dish.trend}
                  </span>
                </div>
                <div className="flex items-center gap-1.5 text-[9px] text-gray-400">
                  <span>{dish.category}</span>
                  <span>·</span>
                  <span className="font-bold text-gray-700 dark:text-slate-300">
                    {dish.soldCount.toLocaleString()} {isKhmer ? "ការកុម្ម៉ង់" : "orders"}
                  </span>
                  <span>·</span>
                  <div className="flex items-center text-amber-500 gap-0.5">
                    <Star className="w-2.5 h-2.5 fill-amber-400 text-amber-400" />
                    <span className="font-bold text-gray-700 dark:text-slate-300">{dish.rating}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Price & Revenue */}
            <div className="text-right shrink-0">
              <div className="text-[11px] font-black text-gray-900 dark:text-white font-mono">
                {dish.revenue}
              </div>
              <div className="text-[9px] text-gray-400 font-medium">
                {dish.price} / unit
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
