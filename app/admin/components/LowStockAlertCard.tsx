"use client";

import React from "react";
import { AlertTriangle, ArrowRight, PlusCircle } from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";

interface LowStockAlertCardProps {
  onNavigateInventory?: () => void;
  onRestockItem?: (item: string) => void;
}

export default function LowStockAlertCard({
  onNavigateInventory,
  onRestockItem,
}: LowStockAlertCardProps) {
  const { isKhmer } = useLanguage();
  const lowStockItems = [
    {
      id: "lsi-1",
      name: "Wagyu Beef Ribeye Cut",
      category: "Meats & Butchery",
      currentQty: "2.5 kg",
      minThreshold: "12.0 kg",
      percent: 21,
      urgency: "critical",
      supplier: "Prime Australia Kobe Ltd",
    },
    {
      id: "lsi-2",
      name: "Fresh Atlantic Salmon Fillet",
      category: "Seafood & Fish",
      currentQty: "4 fillets",
      minThreshold: "20 fillets",
      percent: 20,
      urgency: "critical",
      supplier: "Nordic Seafood Co.",
    },
    {
      id: "lsi-3",
      name: "White Truffle Oil (500ml)",
      category: "Oils & Condiments",
      currentQty: "1 bottle",
      minThreshold: "6 bottles",
      percent: 16,
      urgency: "critical",
      supplier: "Urbani Tartufi Italy",
    },
    {
      id: "lsi-4",
      name: "Organic Pasture-Raised Eggs",
      category: "Dairy & Farm",
      currentQty: "18 eggs",
      minThreshold: "60 eggs",
      percent: 30,
      urgency: "low",
      supplier: "Happy Valley Farms",
    },
    {
      id: "lsi-5",
      name: "Heavy Whipping Cream 35%",
      category: "Dairy & Bakery",
      currentQty: "3 cartons",
      minThreshold: "15 cartons",
      percent: 20,
      urgency: "low",
      supplier: "Anchor Food Professionals",
    },
  ];

  return (
    <div className="bg-white dark:bg-slate-900 rounded-2xl p-3.5 sm:p-4 border border-slate-200/80 dark:border-slate-800 shadow-xs flex flex-col justify-between">
      {/* Header */}
      <div className="flex items-center justify-between pb-2 border-b border-gray-100 dark:border-slate-800">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded-lg bg-rose-50 dark:bg-rose-950/60 text-rose-600 dark:text-rose-400 flex items-center justify-center shrink-0">
            <AlertTriangle className="w-3.5 h-3.5" />
          </div>
          <div>
            <h3 className="text-xs font-bold text-gray-900 dark:text-white tracking-tight flex items-center gap-1.5">
              <span>{isKhmer ? "ការជូនដំណឹងស្តុកជិតអស់" : "Low Stock Alerts"}</span>
              <span className="px-1.5 py-0.2 rounded-full bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300 text-[9px] font-black uppercase tracking-wider">
                {isKhmer ? "៥ បន្ទាន់" : "5 Critical"}
              </span>
            </h3>
            <p className="text-[10px] text-gray-400">
              {isKhmer ? "គ្រឿងផ្សំផ្ទះបាយក្រោមកម្រិតសុវត្ថិភាព" : "Kitchen ingredients below safe buffer threshold"}
            </p>
          </div>
        </div>

        {onNavigateInventory && (
          <button
            type="button"
            onClick={onNavigateInventory}
            className="flex items-center gap-1 text-[10px] font-bold text-emerald-700 dark:text-emerald-400 hover:text-emerald-800 transition-colors cursor-pointer"
          >
            <span>{isKhmer ? "ស្តុកទំនិញ" : "Inventory"}</span>
            <ArrowRight className="w-3 h-3" />
          </button>
        )}
      </div>

      {/* Low stock list */}
      <div className="divide-y divide-slate-100 dark:divide-slate-800 my-0.5">
        {lowStockItems.map((item) => (
          <div
            key={item.id}
            className="py-1.5 px-1.5 hover:bg-slate-50 dark:hover:bg-slate-800/60 rounded-xl transition-all flex flex-col gap-1"
          >
            <div className="flex items-center justify-between gap-2">
              <div className="min-w-0">
                <div className="flex items-center gap-1.5">
                  <span className="text-[11px] font-bold text-gray-900 dark:text-white truncate">
                    {item.name}
                  </span>
                  <span
                    className={`px-1 py-0.2 rounded text-[8px] font-black uppercase tracking-wide ${
                      item.urgency === "critical"
                        ? "bg-rose-100 text-rose-700 dark:bg-rose-950 dark:text-rose-300"
                        : "bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300"
                    }`}
                  >
                    {item.urgency === "critical" ? (isKhmer ? "បន្ទាន់" : "Critical") : (isKhmer ? "ទាប" : "Low")}
                  </span>
                </div>
                <div className="text-[9px] text-gray-400 truncate">
                  {item.category} · {item.supplier}
                </div>
              </div>

              <div className="text-right shrink-0">
                <div className="text-[11px] font-black text-rose-600 font-mono">
                  {item.currentQty}
                </div>
                <div className="text-[9px] text-gray-400">
                  Min: {item.minThreshold}
                </div>
              </div>
            </div>

            {/* Progress Bar */}
            <div className="w-full bg-slate-100 dark:bg-slate-800 rounded-full h-1 overflow-hidden flex items-center">
              <div
                style={{ width: `${item.percent}%` }}
                className={`h-full rounded-full transition-all duration-300 ${
                  item.urgency === "critical"
                    ? "bg-rose-500 animate-pulse"
                    : "bg-amber-500"
                }`}
              />
            </div>
          </div>
        ))}
      </div>

      {/* Footer Banner */}
      <div className="mt-2 pt-2 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-[10px] text-slate-400">
        <span>{isKhmer ? "បម្រុងបញ្ជាទិញស្វ័យប្រវត្តិរួចរាល់" : "Auto-PO buffer ready"}</span>
        {onNavigateInventory && (
          <button
            type="button"
            onClick={onNavigateInventory}
            className="px-2.5 py-1 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-[10px] font-bold transition-all shadow-xs cursor-pointer active:scale-95 flex items-center gap-1"
          >
            <PlusCircle className="w-3 h-3 text-emerald-400" />
            <span>{isKhmer ? "បន្ថែមស្តុក PO" : "Restock PO"}</span>
          </button>
        )}
      </div>
    </div>
  );
}
