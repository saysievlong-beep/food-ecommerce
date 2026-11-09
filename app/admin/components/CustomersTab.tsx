"use client";

import React, { useState, useMemo } from "react";
import {
  Users,
  Mail,
  Phone,
  Award,
  DollarSign,
  Calendar,
  Search,
  Sparkles,
  Crown,
  ArrowRight,
  Check,
  Filter,
  RotateCcw,
  TrendingUp,
} from "lucide-react";

interface CustomersTabProps {
  searchFilter: string;
}

interface CustomerRow {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: string;
  ordersCount: number;
  totalSpent: number;
  rewardPoints: number;
  joinedDate: string;
  status: "Active" | "VIP";
}

const SAMPLE_CUSTOMERS: CustomerRow[] = [
  {
    id: "c1",
    name: "Alex Vance",
    email: "alex.vance@example.com",
    phone: "+855 12 345 678",
    role: "Gold Member",
    ordersCount: 18,
    totalSpent: 485.5,
    rewardPoints: 240,
    joinedDate: "Jan 2025",
    status: "VIP",
  },
  {
    id: "c2",
    name: "Sarah Connor",
    email: "sarah.c@sky.net",
    phone: "+855 92 110 220",
    role: "Gold Member",
    ordersCount: 24,
    totalSpent: 620.0,
    rewardPoints: 310,
    joinedDate: "Feb 2025",
    status: "VIP",
  },
  {
    id: "c3",
    name: "David Kim",
    email: "david.kim@seoul.kr",
    phone: "+855 77 443 322",
    role: "Silver Member",
    ordersCount: 9,
    totalSpent: 215.0,
    rewardPoints: 95,
    joinedDate: "Mar 2025",
    status: "Active",
  },
  {
    id: "c4",
    name: "Linnea Berg",
    email: "linnea.berg@nord.se",
    phone: "+855 81 556 677",
    role: "Member",
    ordersCount: 5,
    totalSpent: 110.25,
    rewardPoints: 40,
    joinedDate: "Apr 2025",
    status: "Active",
  },
  {
    id: "c5",
    name: "Michael Scott",
    email: "m.scott@dunder.com",
    phone: "+855 10 998 877",
    role: "Gold Member",
    ordersCount: 32,
    totalSpent: 890.0,
    rewardPoints: 440,
    joinedDate: "Jan 2025",
    status: "VIP",
  },
  {
    id: "c6",
    name: "Elena Rostova",
    email: "elena.r@voyager.io",
    phone: "+855 95 882 114",
    role: "Platinum VIP",
    ordersCount: 46,
    totalSpent: 1420.0,
    rewardPoints: 780,
    joinedDate: "Dec 2024",
    status: "VIP",
  },
  {
    id: "c7",
    name: "Kenji Sato",
    email: "k.sato@tokyofood.jp",
    phone: "+855 88 331 445",
    role: "Silver Member",
    ordersCount: 14,
    totalSpent: 345.5,
    rewardPoints: 165,
    joinedDate: "May 2025",
    status: "Active",
  },
];

type ActiveFilterMode = "all" | "vip" | "points";

export default function CustomersTab({ searchFilter }: CustomersTabProps) {
  const [activeFilter, setActiveFilter] = useState<ActiveFilterMode>("all");

  const filtered = useMemo(() => {
    let result = SAMPLE_CUSTOMERS.filter(
      (c) =>
        !searchFilter ||
        c.name.toLowerCase().includes(searchFilter.toLowerCase()) ||
        c.email.toLowerCase().includes(searchFilter.toLowerCase()) ||
        c.phone.includes(searchFilter)
    );

    if (activeFilter === "vip") {
      result = result.filter(
        (c) =>
          c.status === "VIP" ||
          c.role.toLowerCase().includes("gold") ||
          c.role.toLowerCase().includes("platinum") ||
          c.role.toLowerCase().includes("vip")
      );
    } else if (activeFilter === "points") {
      result = [...result].sort((a, b) => b.rewardPoints - a.rewardPoints);
    }

    return result;
  }, [searchFilter, activeFilter]);

  const handleCardClick = (mode: ActiveFilterMode) => {
    if (activeFilter === mode && mode !== "all") {
      setActiveFilter("all");
    } else {
      setActiveFilter(mode);
    }
  };

  return (
    <div className="space-y-5 animate-fadeIn">
      {/* Overview Cards with Full Responsive Action Behavior */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {/* Card 1: Registered Members */}
        <div
          role="button"
          tabIndex={0}
          onClick={() => handleCardClick("all")}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              handleCardClick("all");
            }
          }}
          aria-pressed={activeFilter === "all"}
          className={`group p-5 rounded-2xl border transition-all duration-200 cursor-pointer select-none text-left touch-manipulation relative overflow-hidden outline-none ${
            activeFilter === "all"
              ? "bg-gradient-to-b from-white to-emerald-50/40 dark:from-slate-900 dark:to-emerald-950/20 border-emerald-400 dark:border-emerald-500/60 ring-2 ring-emerald-500/40 shadow-lg shadow-emerald-500/10 scale-[1.01]"
              : "bg-white dark:bg-slate-900 border-slate-200/90 dark:border-slate-800 hover:border-emerald-300 dark:hover:border-emerald-500/50 hover:shadow-lg hover:shadow-emerald-500/10 hover:-translate-y-1 active:scale-[0.98]"
          }`}
        >
          {/* Accent top gradient line */}
          <div
            className={`absolute top-0 left-0 right-0 bg-gradient-to-r from-emerald-500 via-teal-400 to-emerald-600 transition-all duration-300 ${
              activeFilter === "all"
                ? "h-2 shadow-xs shadow-emerald-500"
                : "h-1 group-hover:h-2"
            }`}
          />

          <div className="flex items-start justify-between gap-3">
            <div>
              <span className="text-[11px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider block">
                Registered Members
              </span>
              <div className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white mt-1 tracking-tight group-hover:text-emerald-700 dark:group-hover:text-emerald-300 transition-colors">
                1,842
              </div>
            </div>

            <div
              className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 transition-all duration-300 group-hover:scale-110 group-hover:rotate-3 ${
                activeFilter === "all"
                  ? "bg-emerald-500 text-white shadow-md shadow-emerald-500/30 ring-2 ring-emerald-300/60"
                  : "bg-emerald-50 text-emerald-600 dark:bg-emerald-950/60 dark:text-emerald-400 group-hover:bg-emerald-500 group-hover:text-white"
              }`}
            >
              <Users className="w-5 h-5" />
            </div>
          </div>

          <div className="mt-3 pt-3 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between text-[11px]">
            <span className="text-emerald-600 dark:text-emerald-400 font-bold inline-flex items-center gap-1.5">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              +38 this week
            </span>

            {activeFilter === "all" ? (
              <span className="font-bold text-emerald-600 dark:text-emerald-400 inline-flex items-center gap-1 bg-emerald-50 dark:bg-emerald-950/60 px-2 py-0.5 rounded-md">
                <Check className="w-3 h-3" /> Showing All
              </span>
            ) : (
              <span className="font-medium text-slate-400 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 inline-flex items-center gap-0.5 opacity-70 group-hover:opacity-100 transition-all group-hover:translate-x-0.5">
                View all <ArrowRight className="w-3 h-3" />
              </span>
            )}
          </div>
        </div>

        {/* Card 2: VIP / Gold Customers */}
        <div
          role="button"
          tabIndex={0}
          onClick={() => handleCardClick("vip")}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              handleCardClick("vip");
            }
          }}
          aria-pressed={activeFilter === "vip"}
          className={`group p-5 rounded-2xl border transition-all duration-200 cursor-pointer select-none text-left touch-manipulation relative overflow-hidden outline-none ${
            activeFilter === "vip"
              ? "bg-gradient-to-b from-white to-amber-50/40 dark:from-slate-900 dark:to-amber-950/20 border-amber-400 dark:border-amber-500/60 ring-2 ring-amber-500/40 shadow-lg shadow-amber-500/10 scale-[1.01]"
              : "bg-white dark:bg-slate-900 border-slate-200/90 dark:border-slate-800 hover:border-amber-300 dark:hover:border-amber-500/50 hover:shadow-lg hover:shadow-amber-500/10 hover:-translate-y-1 active:scale-[0.98]"
          }`}
        >
          {/* Accent top gradient line */}
          <div
            className={`absolute top-0 left-0 right-0 bg-gradient-to-r from-amber-500 via-orange-400 to-amber-600 transition-all duration-300 ${
              activeFilter === "vip"
                ? "h-2 shadow-xs shadow-amber-500"
                : "h-1 group-hover:h-2"
            }`}
          />

          <div className="flex items-start justify-between gap-3">
            <div>
              <span className="text-[11px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider block">
                VIP / Gold Customers
              </span>
              <div className="text-2xl sm:text-3xl font-black text-amber-600 dark:text-amber-400 mt-1 tracking-tight group-hover:text-amber-700 dark:group-hover:text-amber-300 transition-colors">
                324
              </div>
            </div>

            <div
              className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 transition-all duration-300 group-hover:scale-110 group-hover:rotate-6 ${
                activeFilter === "vip"
                  ? "bg-amber-500 text-white shadow-md shadow-amber-500/30 ring-2 ring-amber-300/60"
                  : "bg-amber-50 text-amber-600 dark:bg-amber-950/60 dark:text-amber-400 group-hover:bg-amber-500 group-hover:text-white"
              }`}
            >
              <Crown className="w-5 h-5" />
            </div>
          </div>

          <div className="mt-3 pt-3 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between text-[11px]">
            <span className="text-slate-500 dark:text-slate-400 font-medium truncate max-w-[150px]">
              64% of total volume
            </span>

            {activeFilter === "vip" ? (
              <span className="font-bold text-amber-700 dark:text-amber-300 inline-flex items-center gap-1 bg-amber-100/80 dark:bg-amber-950/60 px-2 py-0.5 rounded-md border border-amber-200 dark:border-amber-800/40">
                <Check className="w-3 h-3" /> Filtered
              </span>
            ) : (
              <span className="font-medium text-slate-400 group-hover:text-amber-600 dark:group-hover:text-amber-400 inline-flex items-center gap-0.5 opacity-70 group-hover:opacity-100 transition-all group-hover:translate-x-0.5">
                Filter VIP <ArrowRight className="w-3 h-3" />
              </span>
            )}
          </div>
        </div>

        {/* Card 3: Loyalty Points Outstanding */}
        <div
          role="button"
          tabIndex={0}
          onClick={() => handleCardClick("points")}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              handleCardClick("points");
            }
          }}
          aria-pressed={activeFilter === "points"}
          className={`group p-5 rounded-2xl border transition-all duration-200 cursor-pointer select-none text-left touch-manipulation relative overflow-hidden outline-none ${
            activeFilter === "points"
              ? "bg-gradient-to-b from-white to-purple-50/40 dark:from-slate-900 dark:to-purple-950/20 border-purple-400 dark:border-purple-500/60 ring-2 ring-purple-500/40 shadow-lg shadow-purple-500/10 scale-[1.01]"
              : "bg-white dark:bg-slate-900 border-slate-200/90 dark:border-slate-800 hover:border-purple-300 dark:hover:border-purple-500/50 hover:shadow-lg hover:shadow-purple-500/10 hover:-translate-y-1 active:scale-[0.98]"
          }`}
        >
          {/* Accent top gradient line */}
          <div
            className={`absolute top-0 left-0 right-0 bg-gradient-to-r from-purple-500 via-fuchsia-400 to-indigo-600 transition-all duration-300 ${
              activeFilter === "points"
                ? "h-2 shadow-xs shadow-purple-500"
                : "h-1 group-hover:h-2"
            }`}
          />

          <div className="flex items-start justify-between gap-3">
            <div>
              <span className="text-[11px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider block">
                Loyalty Points Outstanding
              </span>
              <div className="text-2xl sm:text-3xl font-black text-purple-600 dark:text-purple-400 mt-1 tracking-tight group-hover:text-purple-700 dark:group-hover:text-purple-300 transition-colors">
                42,850 <span className="text-sm font-bold text-purple-400">pts</span>
              </div>
            </div>

            <div
              className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 transition-all duration-300 group-hover:scale-110 group-hover:-rotate-6 ${
                activeFilter === "points"
                  ? "bg-purple-500 text-white shadow-md shadow-purple-500/30 ring-2 ring-purple-300/60"
                  : "bg-purple-50 text-purple-600 dark:bg-purple-950/60 dark:text-purple-400 group-hover:bg-purple-500 group-hover:text-white"
              }`}
            >
              <Sparkles className="w-5 h-5" />
            </div>
          </div>

          <div className="mt-3 pt-3 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between text-[11px]">
            <span className="text-slate-500 dark:text-slate-400 font-medium">
              Avg 45 pts / member
            </span>

            {activeFilter === "points" ? (
              <span className="font-bold text-purple-700 dark:text-purple-300 inline-flex items-center gap-1 bg-purple-100/80 dark:bg-purple-950/60 px-2 py-0.5 rounded-md border border-purple-200 dark:border-purple-800/40">
                <TrendingUp className="w-3 h-3" /> Sorted
              </span>
            ) : (
              <span className="font-medium text-slate-400 group-hover:text-purple-600 dark:group-hover:text-purple-400 inline-flex items-center gap-0.5 opacity-70 group-hover:opacity-100 transition-all group-hover:translate-x-0.5">
                Sort points <ArrowRight className="w-3 h-3" />
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Active Action Banner (Responsive Feedback) */}
      {activeFilter !== "all" && (
        <div className="animate-fadeIn flex flex-wrap items-center justify-between gap-3 px-4 py-2.5 rounded-xl border bg-slate-50/80 dark:bg-slate-900/60 border-slate-200 dark:border-slate-800 text-xs">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span className="font-semibold text-slate-700 dark:text-slate-200">
              Active Filter:{" "}
              <span className="font-bold text-slate-900 dark:text-white">
                {activeFilter === "vip"
                  ? "VIP & Gold Tiers Only"
                  : "Sorted by Highest Reward Points"}
              </span>
            </span>
            <span className="text-slate-400">•</span>
            <span className="text-slate-500 dark:text-slate-400">
              Showing {filtered.length} matching customers
            </span>
          </div>

          <button
            type="button"
            onClick={() => setActiveFilter("all")}
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-bold text-slate-600 dark:text-slate-300 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors cursor-pointer shadow-2xs"
          >
            <RotateCcw className="w-3 h-3 text-slate-400" />
            Reset to All Members
          </button>
        </div>
      )}

      {/* Directory Table */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/90 dark:border-slate-800 shadow-2xs overflow-hidden">
        <div className="px-5 py-4 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between gap-3 flex-wrap">
          <div>
            <h2 className="text-sm font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
              Customer Directory
              {activeFilter === "vip" && (
                <span className="text-[10px] uppercase tracking-wider font-bold bg-amber-100 text-amber-800 dark:bg-amber-950/60 dark:text-amber-400 px-2 py-0.5 rounded-full border border-amber-200 dark:border-amber-800/40">
                  VIP Mode
                </span>
              )}
              {activeFilter === "points" && (
                <span className="text-[10px] uppercase tracking-wider font-bold bg-purple-100 text-purple-800 dark:bg-purple-950/60 dark:text-purple-400 px-2 py-0.5 rounded-full border border-purple-200 dark:border-purple-800/40">
                  Points Ranked
                </span>
              )}
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Loyalty tiers, historical purchase volume &amp; points balances
            </p>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs font-bold text-slate-500 dark:text-slate-400 bg-slate-100 dark:bg-slate-800 px-2.5 py-1 rounded-lg">
              {filtered.length} Customers
            </span>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 dark:bg-slate-800/60 text-slate-500 dark:text-slate-400 font-bold uppercase tracking-wider text-[10px] border-b border-slate-100 dark:border-slate-800">
              <tr>
                {activeFilter === "points" && (
                  <th className="px-3 py-3.5 text-center w-12">Rank</th>
                )}
                <th className="px-5 py-3.5">Customer</th>
                <th className="px-4 py-3.5">Contact Details</th>
                <th className="px-4 py-3.5">Member Tier</th>
                <th className="px-4 py-3.5">Orders Placed</th>
                <th className="px-4 py-3.5">Total Spent</th>
                <th className="px-4 py-3.5">Points Balance</th>
                <th className="px-5 py-3.5">Joined</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800/80">
              {filtered.length === 0 ? (
                <tr>
                  <td
                    colSpan={activeFilter === "points" ? 8 : 7}
                    className="px-5 py-10 text-center text-slate-400"
                  >
                    No customers match the current criteria.
                  </td>
                </tr>
              ) : (
                filtered.map((c, index) => (
                  <tr
                    key={c.id}
                    className="hover:bg-slate-50/80 dark:hover:bg-slate-800/50 transition-colors"
                  >
                    {activeFilter === "points" && (
                      <td className="px-3 py-3.5 text-center">
                        <span
                          className={`inline-flex items-center justify-center w-6 h-6 rounded-full text-[11px] font-black ${
                            index === 0
                              ? "bg-amber-400 text-amber-950 shadow-xs ring-2 ring-amber-300"
                              : index === 1
                              ? "bg-slate-300 text-slate-900"
                              : index === 2
                              ? "bg-amber-700/70 text-white"
                              : "text-slate-400 font-medium"
                          }`}
                        >
                          #{index + 1}
                        </span>
                      </td>
                    )}

                    <td className="px-5 py-3.5">
                      <div className="flex items-center gap-2.5">
                        <div className="w-9 h-9 rounded-full bg-emerald-100 text-emerald-800 dark:bg-emerald-950/80 dark:text-emerald-300 font-bold flex items-center justify-center shrink-0">
                          {c.name.charAt(0)}
                        </div>
                        <div>
                          <div className="font-bold text-slate-900 dark:text-white">
                            {c.name}
                          </div>
                          <span className="text-[10px] text-slate-400">
                            ID: {c.id}
                          </span>
                        </div>
                      </div>
                    </td>

                    <td className="px-4 py-3.5">
                      <div className="text-slate-800 dark:text-slate-200 font-medium">
                        {c.email}
                      </div>
                      <div className="text-[11px] text-slate-400">{c.phone}</div>
                    </td>

                    <td className="px-4 py-3.5">
                      <span
                        className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold ${
                          c.role.includes("Platinum")
                            ? "bg-purple-100 text-purple-900 dark:bg-purple-950/70 dark:text-purple-300 border border-purple-300 dark:border-purple-800/60"
                            : c.role.includes("Gold")
                            ? "bg-amber-100 text-amber-900 dark:bg-amber-950/70 dark:text-amber-300 border border-amber-300 dark:border-amber-800/60"
                            : c.role.includes("Silver")
                            ? "bg-slate-200 text-slate-800 dark:bg-slate-800 dark:text-slate-300 border border-slate-300 dark:border-slate-700"
                            : "bg-emerald-50 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800/60"
                        }`}
                      >
                        <Award className="w-3 h-3" />
                        {c.role}
                      </span>
                    </td>

                    <td className="px-4 py-3.5 font-bold text-slate-800 dark:text-slate-200">
                      {c.ordersCount} orders
                    </td>

                    <td className="px-4 py-3.5 font-extrabold text-emerald-700 dark:text-emerald-400">
                      ${c.totalSpent.toFixed(2)}
                    </td>

                    <td className="px-4 py-3.5">
                      <span
                        className={`font-bold px-2 py-0.5 rounded-md border text-[11px] inline-flex items-center gap-1 ${
                          activeFilter === "points"
                            ? "bg-purple-50 text-purple-700 border-purple-300 dark:bg-purple-950/70 dark:text-purple-300 dark:border-purple-800"
                            : "text-amber-600 bg-amber-50 border-amber-200 dark:bg-amber-950/60 dark:text-amber-400 dark:border-amber-800/60"
                        }`}
                      >
                        ⭐ {c.rewardPoints} pts
                      </span>
                    </td>

                    <td className="px-5 py-3.5 text-slate-500 dark:text-slate-400 font-medium">
                      {c.joinedDate}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
