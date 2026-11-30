"use client";

import React, { useState } from "react";
import { ChevronDown } from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";
import WorldLanguageModal from "./WorldLanguageModal";

export default function AdminLanguageDropdown() {
  const { selectedCountry } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      {/* Trigger Button in Header */}
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        className={`flex items-center gap-1.5 px-2 sm:px-2.5 py-1.5 rounded-xl border transition-all cursor-pointer shrink-0 ${
          isOpen
            ? "bg-emerald-50 border-emerald-300 text-emerald-900 shadow-xs"
            : "border-gray-200/80 bg-white hover:bg-gray-100/80 text-gray-700 hover:text-gray-900"
        }`}
        title={`Current Language: ${selectedCountry.country} (${selectedCountry.nativeName})`}
        aria-label="Select country and language"
        aria-expanded={isOpen}
      >
        <span className="text-base leading-none select-none shrink-0">
          {selectedCountry.flag}
        </span>
        <span className="text-xs font-semibold truncate max-w-[70px] xs:max-w-[100px] sm:max-w-[140px]">
          {selectedCountry.nativeName}
        </span>
        <ChevronDown
          className={`w-3.5 h-3.5 text-gray-400 transition-transform duration-200 shrink-0 ${
            isOpen ? "rotate-180 text-emerald-600" : ""
          }`}
        />
      </button>

      {/* Reusable Clean & Impressive World Languages & Countries Modal */}
      <WorldLanguageModal
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
      />
    </>
  );
}
