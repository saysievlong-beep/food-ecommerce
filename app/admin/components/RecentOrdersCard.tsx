"use client";

import React, { useState } from "react";
import { ChevronLeft, ChevronRight, ArrowRight, Package } from "lucide-react";
import { DateRangeFilter } from "./AdminStatCards";
import { useLanguage } from "../../context/LanguageContext";

interface RecentOrdersCardProps {
  dateRange?: DateRangeFilter;
  onSelectOrder?: (order: any) => void;
  onNavigateOrders?: () => void;
}

export default function RecentOrdersCard({
  dateRange = "today",
  onSelectOrder,
  onNavigateOrders,
}: RecentOrdersCardProps) {
  const { isKhmer } = useLanguage();
  const [page, setPage] = useState<1 | 2>(1);

  // Today Orders (Page 1 & 2)
  const todayPage1Orders = [
    {
      id: "ORD-1088",
      customer: "Alex Henderson",
      type: "Dine-in (Table 4)",
      itemsSummary: "Chicken Salad, Iced Green Tea",
      name: "Chicken Salad",
      price: "$31.90",
      time: "3 mins ago",
      status: "In Kitchen",
      statusColor: "bg-amber-100 text-amber-800 border border-amber-200",
      imageUrl:
        "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=140&q=80",
    },
    {
      id: "ORD-1087",
      customer: "Elena Rostova",
      type: "Delivery (Express Rider)",
      itemsSummary: "Stir Fried Noodles, Spring Rolls",
      name: "Stir Fried Noodles",
      price: "$27.40",
      time: "12 mins ago",
      status: "In Kitchen",
      statusColor: "bg-amber-100 text-amber-800 border border-amber-200",
      imageUrl:
        "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=140&q=80",
    },
    {
      id: "ORD-1086",
      customer: "Marcus Vance",
      type: "Takeaway Counter",
      itemsSummary: "Quinoa Salmon Bowl",
      name: "Quinoa Salmon Bowl",
      price: "$16.50",
      time: "22 mins ago",
      status: "Ready",
      statusColor: "bg-emerald-100 text-emerald-800 border border-emerald-200",
      imageUrl:
        "https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=140&q=80",
    },
  ];

  const todayPage2Orders = [
    {
      id: "ORD-1085",
      customer: "Sophia Chen",
      type: "Dine-in (Table 9)",
      itemsSummary: "Truffle Burrata Margherita",
      name: "Truffle Burrata Margherita",
      price: "$22.00",
      time: "35 mins ago",
      status: "Ready",
      statusColor: "bg-emerald-100 text-emerald-800 border border-emerald-200",
      imageUrl:
        "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=140&q=80",
    },
    {
      id: "ORD-1084",
      customer: "Liam O'Connor",
      type: "Delivery (Rider Assigned)",
      itemsSummary: "Pepperoni Diavola Crisp",
      name: "Pepperoni Diavola Crisp",
      price: "$17.00",
      time: "48 mins ago",
      status: "Completed",
      statusColor: "bg-blue-100 text-blue-800 border border-blue-200",
      imageUrl:
        "https://images.unsplash.com/photo-1628840042765-356cda07504e?auto=format&fit=crop&w=140&q=80",
    },
    {
      id: "ORD-1083",
      customer: "Chloe Martin",
      type: "Dine-in (VIP Room 1)",
      itemsSummary: "Matcha Lava Cake, Cappuccino",
      name: "Matcha Lava Cake",
      price: "$7.50",
      time: "1 hour ago",
      status: "Completed",
      statusColor: "bg-blue-100 text-blue-800 border border-blue-200",
      imageUrl:
        "https://images.unsplash.com/photo-1587314168485-3236d6710814?auto=format&fit=crop&w=140&q=80",
    },
  ];

  // This Week Orders (Page 1 & 2)
  const weekPage1Orders = [
    {
      id: "ORD-1076",
      customer: "Jonathan Blake",
      type: "Executive Catering",
      itemsSummary: "10x Truffle Wagyu, 5x Ceasar Salad",
      name: "Catering Bundle",
      price: "$198.50",
      time: "Yesterday 19:30",
      status: "Delivered",
      statusColor: "bg-blue-100 text-blue-800 border border-blue-200",
      imageUrl:
        "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=140&q=80",
    },
    {
      id: "ORD-1070",
      customer: "Amara Tanaka",
      type: "Dine-in (Chef Tasting)",
      itemsSummary: "Salmon Poke, White Wine Pairing",
      name: "Chef Tasting Set",
      price: "$84.00",
      time: "2 days ago",
      status: "Completed",
      statusColor: "bg-emerald-100 text-emerald-800 border border-emerald-200",
      imageUrl:
        "https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=140&q=80",
    },
    {
      id: "ORD-1064",
      customer: "Gabriel Miller",
      type: "Delivery (Priority Express)",
      itemsSummary: "Spicy Basil Noodles, 2x Bubble Tea",
      name: "Dinner Set",
      price: "$42.80",
      time: "3 days ago",
      status: "Delivered",
      statusColor: "bg-blue-100 text-blue-800 border border-blue-200",
      imageUrl:
        "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=140&q=80",
    },
  ];

  const weekPage2Orders = [
    {
      id: "ORD-1058",
      customer: "Seraphina Fox",
      type: "Dine-in (Patio Garden)",
      itemsSummary: "Ribeye Steak, Truffle Mash",
      name: "Ribeye Dinner",
      price: "$68.00",
      time: "4 days ago",
      status: "Completed",
      statusColor: "bg-blue-100 text-blue-800 border border-blue-200",
      imageUrl:
        "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=140&q=80",
    },
    {
      id: "ORD-1052",
      customer: "Kevin Morales",
      type: "Corporate Lunch (DoorDash)",
      itemsSummary: "6x Poke Bowls, Sparkling Waters",
      name: "Corporate Lunch",
      price: "$114.00",
      time: "5 days ago",
      status: "Completed",
      statusColor: "bg-blue-100 text-blue-800 border border-blue-200",
      imageUrl:
        "https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=140&q=80",
    },
    {
      id: "ORD-1049",
      customer: "Olivia Dupont",
      type: "Takeaway Counter",
      itemsSummary: "Artisan Dessert Trio & Espresso",
      name: "Dessert Trio",
      price: "$32.50",
      time: "6 days ago",
      status: "Completed",
      statusColor: "bg-blue-100 text-blue-800 border border-blue-200",
      imageUrl:
        "https://images.unsplash.com/photo-1587314168485-3236d6710814?auto=format&fit=crop&w=140&q=80",
    },
  ];

  // This Month Orders (Page 1 & 2)
  const monthPage1Orders = [
    {
      id: "ORD-1012",
      customer: "Apex Tech Summit",
      type: "Banquet Hall (VIP)",
      itemsSummary: "Premium Buffet Service (40 Guests)",
      name: "VIP Banquet Buffet",
      price: "$1,450.00",
      time: "Nov 18",
      status: "Settled",
      statusColor: "bg-emerald-100 text-emerald-800 border border-emerald-200",
      imageUrl:
        "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=140&q=80",
    },
    {
      id: "ORD-0985",
      customer: "Dr. Alistair Finch",
      type: "Private Dining Suite",
      itemsSummary: "Wagyu & Seafood Omakase 6-Course",
      name: "Omakase Experience",
      price: "$380.00",
      time: "Nov 12",
      status: "Completed",
      statusColor: "bg-blue-100 text-blue-800 border border-blue-200",
      imageUrl:
        "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=140&q=80",
    },
    {
      id: "ORD-0950",
      customer: "Starlight Weddings",
      type: "Outdoor Courtyard",
      itemsSummary: "Dessert Tower & Champagne Pairing",
      name: "Wedding Reception Set",
      price: "$890.00",
      time: "Nov 06",
      status: "Settled",
      statusColor: "bg-emerald-100 text-emerald-800 border border-emerald-200",
      imageUrl:
        "https://images.unsplash.com/photo-1587314168485-3236d6710814?auto=format&fit=crop&w=140&q=80",
    },
  ];

  const monthPage2Orders = [
    {
      id: "ORD-0922",
      customer: "Horizon Law Firm",
      type: "Catering (Conference Room A)",
      itemsSummary: "Executive Lunch Boxes & Coffee Bar",
      name: "Executive Lunch Set",
      price: "$480.00",
      time: "Nov 03",
      status: "Settled",
      statusColor: "bg-emerald-100 text-emerald-800 border border-emerald-200",
      imageUrl:
        "https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=140&q=80",
    },
    {
      id: "ORD-0899",
      customer: "Chloe Davenport",
      type: "Birthday Party (Table 1-4)",
      itemsSummary: "Family Feast & Custom Cakes",
      name: "Celebration Feast",
      price: "$340.00",
      time: "Oct 29",
      status: "Completed",
      statusColor: "bg-blue-100 text-blue-800 border border-blue-200",
      imageUrl:
        "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=140&q=80",
    },
    {
      id: "ORD-0870",
      customer: "Nathaniel Drake",
      type: "Takeaway Large Group",
      itemsSummary: "8x Gourmet Burgers & Loaded Fries",
      name: "Group Burger Pack",
      price: "$165.00",
      time: "Oct 25",
      status: "Completed",
      statusColor: "bg-blue-100 text-blue-800 border border-blue-200",
      imageUrl:
        "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=140&q=80",
    },
  ];

  // This Year Orders (Page 1 & 2 - Fiscal 2026)
  const yearPage1Orders = [
    {
      id: "ORD-ANN-01",
      customer: "Global Fintech Gala 2026",
      type: "Annual Contract (Grand Ballroom)",
      itemsSummary: "5-Course Wagyu Banquet (120 Guests)",
      name: "Annual Gala Feast",
      price: "$4,850.00",
      time: "Oct 15, 2026",
      status: "Settled",
      statusColor: "bg-emerald-100 text-emerald-800 border border-emerald-200",
      imageUrl:
        "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=140&q=80",
    },
    {
      id: "ORD-ANN-02",
      customer: "Ministry of Commerce Delegation",
      type: "VIP Dining Suite 1",
      itemsSummary: "Artisan Seafood Omakase & Pairings",
      name: "Delegation Omakase",
      price: "$1,820.00",
      time: "Aug 22, 2026",
      status: "Settled",
      statusColor: "bg-emerald-100 text-emerald-800 border border-emerald-200",
      imageUrl:
        "https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=140&q=80",
    },
    {
      id: "ORD-ANN-03",
      customer: "Starlight Summer Wedding",
      type: "Outdoor Garden Pavillion",
      itemsSummary: "Custom 300-Piece Dessert Buffet",
      name: "Wedding Dessert Tower",
      price: "$1,450.00",
      time: "Jul 10, 2026",
      status: "Settled",
      statusColor: "bg-emerald-100 text-emerald-800 border border-emerald-200",
      imageUrl:
        "https://images.unsplash.com/photo-1587314168485-3236d6710814?auto=format&fit=crop&w=140&q=80",
    },
  ];

  const yearPage2Orders = [
    {
      id: "ORD-ANN-04",
      customer: "Smart Axiata Corporate Luncheon",
      type: "Catering (Auditorium)",
      itemsSummary: "80x Healthy Bowls & Fresh Juices",
      name: "Corporate Wellness Set",
      price: "$980.00",
      time: "May 18, 2026",
      status: "Completed",
      statusColor: "bg-blue-100 text-blue-800 border border-blue-200",
      imageUrl:
        "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=140&q=80",
    },
    {
      id: "ORD-ANN-05",
      customer: "ABA Bank Executive Dinner",
      type: "Private Dining Suite 2",
      itemsSummary: "Signature Ribeye Tasting & Wines",
      name: "Executive Tasting Dinner",
      price: "$750.00",
      time: "Mar 30, 2026",
      status: "Completed",
      statusColor: "bg-blue-100 text-blue-800 border border-blue-200",
      imageUrl:
        "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=140&q=80",
    },
    {
      id: "ORD-ANN-06",
      customer: "Lunar New Year Family Feast",
      type: "Main Dining Hall (Table 1-8)",
      itemsSummary: "Prosperity Platters & Golden Dim Sum",
      name: "Lunar New Year Grand Pack",
      price: "$620.00",
      time: "Feb 10, 2026",
      status: "Completed",
      statusColor: "bg-blue-100 text-blue-800 border border-blue-200",
      imageUrl:
        "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=140&q=80",
    },
  ];

  // Pick dataset
  const activePage1 =
    dateRange === "today"
      ? todayPage1Orders
      : dateRange === "week"
      ? weekPage1Orders
      : dateRange === "month"
      ? monthPage1Orders
      : yearPage1Orders;

  const activePage2 =
    dateRange === "today"
      ? todayPage2Orders
      : dateRange === "week"
      ? weekPage2Orders
      : dateRange === "month"
      ? monthPage2Orders
      : yearPage2Orders;

  const displayed = page === 1 ? activePage1 : activePage2;

  const headerBadge =
    dateRange === "today" ? (
      <span className="flex items-center gap-1 px-1.5 py-0.2 rounded-full bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-400 text-[9px] font-bold">
        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
        {isKhmer ? "ផ្សាយផ្ទាល់" : "Live Feed"}
      </span>
    ) : dateRange === "week" ? (
      <span className="px-1.5 py-0.2 rounded-full bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-400 text-[9px] font-bold">
        {isKhmer ? "សប្តាហ៍នេះ (84 ការកុម្ម៉ង់)" : "This Week (84 Orders)"}
      </span>
    ) : dateRange === "month" ? (
      <span className="px-1.5 py-0.2 rounded-full bg-purple-50 dark:bg-purple-950/60 text-purple-700 dark:text-purple-400 text-[9px] font-bold">
        {isKhmer ? "ខែនេះ (362 ការកុម្ម៉ង់)" : "This Month (362 Orders)"}
      </span>
    ) : (
      <span className="px-1.5 py-0.2 rounded-full bg-emerald-100/80 dark:bg-emerald-950/80 text-emerald-700 dark:text-emerald-300 text-[9px] font-black uppercase tracking-wider border border-emerald-300/80 dark:border-emerald-700/60">
        {isKhmer ? "ឆ្នាំ 2026 (14.8k ការកុម្ម៉ង់)" : "This Year 2026 (14.8k Orders)"}
      </span>
    );

  const footerText =
    dateRange === "today"
      ? (isKhmer ? "៣ កំពុងរង់ចាំដឹកជញ្ជូន" : "3 new awaiting dispatch")
      : dateRange === "week"
      ? (isKhmer ? "ពេលវេលាចម្អិនមធ្យម៖ ១៤ នាទី" : "Average kitchen prep time: 14m")
      : dateRange === "month"
      ? (isKhmer ? "អត្រាបំពេញទាន់ពេល 99.2%" : "99.2% on-time fulfillment rate")
      : (isKhmer ? "កំណត់ត្រាដឹកជញ្ជូនទាន់ពេលប្រចាំឆ្នាំ 99.1%" : "99.1% annual on-time delivery record");

  return (
    <div className="bg-white dark:bg-slate-900 rounded-2xl p-3.5 sm:p-4 border border-slate-200/80 dark:border-slate-800 shadow-xs flex flex-col justify-between transition-all duration-300">
      {/* Header with Title, Live Indicator & Pagination */}
      <div className="flex items-center justify-between pb-2 border-b border-gray-100 dark:border-slate-800">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded-lg bg-purple-50 dark:bg-purple-950/60 text-purple-600 dark:text-purple-400 flex items-center justify-center shrink-0">
            <Package className="w-3.5 h-3.5" />
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <h3 className="text-xs font-bold text-gray-900 dark:text-white tracking-tight">
                {isKhmer ? "ការបញ្ជាទិញថ្មីៗ" : "Recent Orders"}
              </h3>
              {headerBadge}
            </div>
            <p className="text-[10px] text-gray-400">
              {dateRange === "today"
                ? (isKhmer ? "ការកុម្ម៉ង់ញ៉ាំក្នុងហាង & ដឹកជញ្ជូនចុងក្រោយ" : "Latest dine-in & delivery ticket requests")
                : dateRange === "month"
                ? (isKhmer ? "បញ្ជីការកុម្ម៉ង់ប្រចាំខែ" : "Monthly order ledger & high-value bookings")
                : (isKhmer ? "ការកុម្ម៉ង់កំពូលប្រចាំសប្តាហ៍" : "Weekly top customer tickets & banquet orders")}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {onNavigateOrders && (
            <button
              type="button"
              onClick={onNavigateOrders}
              className="text-[10px] font-bold text-emerald-700 dark:text-emerald-400 hover:text-emerald-800 flex items-center gap-1 cursor-pointer transition-colors"
            >
              <span>{isKhmer ? "មើលទាំងអស់" : "View All"}</span>
              <ArrowRight className="w-3 h-3" />
            </button>
          )}

          <div className="flex items-center gap-0.5 text-xs text-gray-400 bg-gray-50 dark:bg-slate-800 p-0.5 rounded-md border border-gray-200 dark:border-slate-700">
            <button
              onClick={() => setPage(1)}
              disabled={page === 1}
              className="w-4.5 h-4.5 rounded flex items-center justify-center hover:bg-white dark:hover:bg-slate-700 disabled:opacity-40 cursor-pointer transition-colors"
              title="Previous page"
            >
              <ChevronLeft className="w-3 h-3 text-gray-700 dark:text-slate-300" />
            </button>
            <span className="text-[9px] font-bold text-gray-700 dark:text-slate-300 px-1 font-mono">
              {page}/2
            </span>
            <button
              onClick={() => setPage(2)}
              disabled={page === 2}
              className="w-4.5 h-4.5 rounded flex items-center justify-center hover:bg-white dark:hover:bg-slate-700 disabled:opacity-40 cursor-pointer transition-colors"
              title="Next page"
            >
              <ChevronRight className="w-3 h-3 text-gray-700 dark:text-slate-300" />
            </button>
          </div>
        </div>
      </div>

      {/* Orders List with Smooth Transition */}
      <div className="divide-y divide-slate-100 dark:divide-slate-800 my-0.5 transition-all duration-300">
        {displayed.map((order) => (
          <div
            key={order.id}
            role="button"
            tabIndex={0}
            onClick={() => onSelectOrder?.(order)}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                onSelectOrder?.(order);
              }
            }}
            className="py-1.5 flex items-center justify-between gap-2.5 hover:bg-slate-50 dark:hover:bg-slate-800/60 rounded-xl px-1.5 transition-all cursor-pointer select-none group"
            title={`Click to inspect details for ${order.id}`}
          >
            {/* Dish photo & name */}
            <div className="flex items-center gap-2 min-w-0">
              <div className="w-7 h-7 rounded-lg overflow-hidden bg-slate-100 dark:bg-slate-800 shrink-0 border border-slate-200/60 dark:border-slate-700">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={order.imageUrl}
                  alt={order.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-200"
                />
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-1.5">
                  <span className="font-mono text-[10px] font-bold text-emerald-700 dark:text-emerald-400">
                    {order.id}
                  </span>
                  <span className="text-[11px] font-bold text-slate-900 dark:text-white group-hover:text-emerald-700 truncate block transition-colors">
                    {order.customer}
                  </span>
                </div>
                <div className="text-[9px] text-slate-400 truncate">
                  {order.itemsSummary} · <span>{order.type}</span>
                </div>
              </div>
            </div>

            {/* Time & Status pill */}
            <div className="text-right shrink-0">
              <span className="text-[11px] font-black text-slate-900 dark:text-white font-mono block">
                {order.price}
              </span>
              <div className="flex items-center justify-end gap-1 mt-0.5">
                <span className="text-[9px] text-slate-400 font-medium">
                  {order.time}
                </span>
                <span
                  className={`text-[8px] font-black px-1.5 py-0.2 rounded uppercase tracking-wider ${order.statusColor}`}
                >
                  {order.status}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Footer Info */}
      <div className="pt-1.5 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-[9px] text-slate-400">
        <span>{isKhmer ? "ចុចលើការកុម្ម៉ង់ណាមួយដើម្បីពិនិត្យវិក្កយបត្រ" : "Click any order to inspect kitchen ticket & print receipt"}</span>
        <span className="font-bold text-emerald-700 dark:text-emerald-400 font-mono">
          {footerText}
        </span>
      </div>
    </div>
  );
}
