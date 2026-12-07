"use client";

import React, { useState } from "react";
import { Globe } from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";
import WorldLanguageModal from "./WorldLanguageModal";

export default function AdminLanguageDropdown() {
  const { language, setLanguage, selectedCountry } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      {/* Direct Khmer & English Switcher Pill (updates default language globally) */}
      <div className="flex items-center gap-1.5 shrink-0">
        <div
          className="inline-flex items-center rounded-full bg-slate-100 dark:bg-slate-800 p-0.5 border border-slate-200 dark:border-slate-700 shadow-2xs"
          role="group"
          aria-label="Switch default language between English and Khmer"
        >
          <button
            type="button"
            onClick={() => setLanguage("en")}
            className={`inline-flex items-center gap-1 px-2 sm:px-2.5 py-1 rounded-full text-[11px] font-bold transition-all cursor-pointer ${
              language === "en"
                ? "bg-emerald-600 text-white shadow-xs"
                : "text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white"
            }`}
            title="Switch default language to English"
          >
            <span className="fi fi-us rounded-[2px] text-[10px]" />
            <span>EN</span>
          </button>
          <button
            type="button"
            onClick={() => setLanguage("kh")}
            className={`inline-flex items-center gap-1 px-2 sm:px-2.5 py-1 rounded-full text-[11px] font-bold transition-all cursor-pointer ${
              language === "kh"
                ? "bg-emerald-600 text-white shadow-xs"
                : "text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white"
            }`}
            title="ប្តូរភាសាលំនាំដើមទៅភាសាខ្មែរ"
          >
            <span className="fi fi-kh rounded-[2px] text-[10px]" />
            <span>ខ្មែរ</span>
          </button>
        </div>

        {/* Optional World Language Picker Button */}
        <button
          type="button"
          onClick={() => setIsOpen(true)}
          className={`hidden sm:flex items-center justify-center p-2 rounded-xl border transition-all cursor-pointer ${
            isOpen
              ? "bg-emerald-50 dark:bg-emerald-950/60 border-emerald-300 dark:border-emerald-700 text-emerald-700 dark:text-emerald-300"
              : "border-slate-200/80 dark:border-slate-700 bg-white dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300"
          }`}
          title={`Regional & Currency Language: ${selectedCountry.country} (${selectedCountry.nativeName})`}
          aria-label="More languages"
        >
          <Globe className="w-4 h-4" />
        </button>
      </div>

      <WorldLanguageModal
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
      />
    </>
  );
}
