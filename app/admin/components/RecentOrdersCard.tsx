"use client";

import React, { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface RecentOrdersCardProps {
  onSelectOrder?: (order: any) => void;
}

export default function RecentOrdersCard({
  onSelectOrder,
}: RecentOrdersCardProps) {
  const [page, setPage] = useState<1 | 2>(1);

  const page1Orders = [
    {
      id: "ro-1",
      name: "Chicken Salad",
      price: "$ 31.90",
      time: "3 mins ago",
      status: "Pending",
      statusColor: "text-purple-600 font-semibold",
      imageUrl:
        "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=140&q=80",
    },
    {
      id: "ro-2",
      name: "Stir Fried Noodles",
      price: "$ 27.40",
      time: "12 mins ago",
      status: "In Kitchen",
      statusColor: "text-amber-500 font-semibold",
      imageUrl:
        "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=140&q=80",
    },
    {
      id: "ro-3",
      name: "Quinoa Salmon Bowl",
      price: "$ 16.50",
      time: "22 mins ago",
      status: "Ready",
      statusColor: "text-emerald-500 font-semibold",
      imageUrl:
        "https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=140&q=80",
    },
  ];

  const page2Orders = [
    {
      id: "ro-4",
      name: "Truffle Burrata Margherita",
      price: "$ 22.00",
      time: "35 mins ago",
      status: "Ready",
      statusColor: "text-emerald-500 font-semibold",
      imageUrl:
        "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=140&q=80",
    },
    {
      id: "ro-5",
      name: "Pepperoni Diavola Crisp",
      price: "$ 17.00",
      time: "48 mins ago",
      status: "Completed",
      statusColor: "text-blue-500 font-semibold",
      imageUrl:
        "https://images.unsplash.com/photo-1628840042765-356cda07504e?auto=format&fit=crop&w=140&q=80",
    },
    {
      id: "ro-6",
      name: "Matcha Lava Cake",
      price: "$ 7.50",
      time: "1 hour ago",
      status: "Completed",
      statusColor: "text-blue-500 font-semibold",
      imageUrl:
        "https://images.unsplash.com/photo-1587314168485-3236d6710814?auto=format&fit=crop&w=140&q=80",
    },
  ];

  const displayed = page === 1 ? page1Orders : page2Orders;

  return (
    <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-[0_2px_8px_rgba(0,0,0,0.02)] flex flex-col justify-between">
      {/* Header with Pagination Controls */}
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-bold text-gray-900 tracking-tight">
          Recent Order (6)
        </h3>

        <div className="flex items-center gap-1.5 text-xs text-gray-400">
          <button
            onClick={() => setPage(1)}
            disabled={page === 1}
            className="w-5 h-5 rounded-md border border-gray-200 flex items-center justify-center hover:bg-gray-50 disabled:opacity-40 cursor-pointer"
            title="Previous page"
          >
            <ChevronLeft className="w-3 h-3" />
          </button>
          <span className="text-[11px] font-semibold text-gray-600 px-0.5">
            {page}/2
          </span>
          <button
            onClick={() => setPage(2)}
            disabled={page === 2}
            className="w-5 h-5 rounded-md border border-gray-200 flex items-center justify-center hover:bg-gray-50 disabled:opacity-40 cursor-pointer"
            title="Next page"
          >
            <ChevronRight className="w-3 h-3" />
          </button>
        </div>
      </div>

      {/* Orders List */}
      <div className="divide-y divide-slate-100 my-1">
        {displayed.map((order) => (
          <div
            key={order.id}
            role="button"
            tabIndex={0}
            onClick={() => onSelectOrder?.(order)}
            className="py-2.5 flex items-center justify-between gap-3 hover:bg-slate-50 rounded-xl px-2 transition-all cursor-pointer select-none touch-manipulation active:scale-[0.98] group"
          >
            {/* Dish photo & name */}
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="w-10 h-10 rounded-xl overflow-hidden bg-slate-100 shrink-0 border border-slate-100 shadow-2xs">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={order.imageUrl}
                  alt={order.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-200"
                />
              </div>
              <div className="min-w-0">
                <span className="text-xs font-bold text-slate-900 group-hover:text-emerald-700 truncate block transition-colors">
                  {order.name}
                </span>
                <span className="text-[11px] text-slate-500 font-semibold">
                  {order.price}
                </span>
              </div>
            </div>

            {/* Time & Status pill */}
            <div className="text-right shrink-0">
              <span className="text-[10px] text-slate-400 block font-medium">
                {order.time}
              </span>
              <span className={`text-[11px] ${order.statusColor}`}>
                {order.status}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
