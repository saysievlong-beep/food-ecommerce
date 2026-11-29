"use client";

import React, { useState, useRef, useEffect, useMemo } from "react";
import { Globe, Search, Check, X, Sparkles } from "lucide-react";
import { useLanguage, CountryLanguage } from "../../context/LanguageContext";

export interface WorldLanguageModalProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  subtitle?: string;
  onSelectCountry?: (country: CountryLanguage) => void;
}

export default function WorldLanguageModal({
  isOpen,
  onClose,
  title = "World Languages & Countries",
  subtitle = "Select your country and preferred language",
  onSelectCountry,
}: WorldLanguageModalProps) {
  const { selectedCountry, setCountryLanguage, allCountries } = useLanguage();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedRegion, setSelectedRegion] = useState<string>("All");
  const searchInputRef = useRef<HTMLInputElement>(null);
  const modalRef = useRef<HTMLDivElement>(null);

  // Focus search input when modal opens
  useEffect(() => {
    if (isOpen) {
      setSearchQuery("");
      setSelectedRegion("All");
      const timer = setTimeout(() => {
        searchInputRef.current?.focus();
      }, 70);
      return () => clearTimeout(timer);
    }
  }, [isOpen]);

  // Handle escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) {
        onClose();
      }
    };
    if (isOpen) {
      window.addEventListener("keydown", handleKeyDown);
    }
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  const regions = [
    "All",
    "Asia",
    "Europe",
    "Americas",
    "Middle East",
    "Africa",
    "Oceania",
  ];

  // Filter countries by search query and region (excluding Khmer)
  const filteredCountries = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const nonKhmerCountries = allCountries.filter(
      (c: CountryLanguage) =>
        !c.code.toLowerCase().startsWith("km") && c.language.toLowerCase() !== "khmer"
    );
    return nonKhmerCountries.filter((c: CountryLanguage) => {
      const matchesRegion =
        selectedRegion === "All" || c.region === selectedRegion;
      if (!matchesRegion) return false;

      if (!q) return true;

      return (
        c.country.toLowerCase().includes(q) ||
        c.language.toLowerCase().includes(q) ||
        c.nativeName.toLowerCase().includes(q) ||
        c.code.toLowerCase().includes(q) ||
        c.currency.toLowerCase().includes(q) ||
        c.currencySymbol.toLowerCase().includes(q)
      );
    });
  }, [allCountries, searchQuery, selectedRegion]);

  useEffect(() => {
    if (!isOpen) return;
    const origBody = document.body.style.overflow;
    const origHtml = document.documentElement.style.overflow;
    const origPadding = document.body.style.paddingRight;
    const scrollbarWidth =
      window.innerWidth - document.documentElement.clientWidth;

    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";
    if (scrollbarWidth > 0) {
      document.body.style.paddingRight = `${scrollbarWidth}px`;
    }

    return () => {
      document.body.style.overflow = origBody;
      document.documentElement.style.overflow = origHtml;
      document.body.style.paddingRight = origPadding;
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const handleSelect = (c: CountryLanguage) => {
    setCountryLanguage(c.code);
    if (onSelectCountry) {
      onSelectCountry(c);
    }
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-4 bg-slate-950/60 backdrop-blur-sm animate-in fade-in duration-200 overscroll-contain overflow-y-auto"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      role="dialog"
      aria-modal="true"
      aria-labelledby="world-language-title"
    >
      <div
        ref={modalRef}
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-[480px] bg-white rounded-3xl shadow-2xl border border-slate-200/90 overflow-hidden flex flex-col max-h-[90vh] animate-in zoom-in-95 duration-200 overscroll-contain my-auto"
      >
        {/* Header matching screenshot */}
        <div className="px-5 py-4 border-b border-slate-100 flex items-center justify-between bg-white shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center border border-emerald-100 shrink-0 shadow-2xs">
              <Globe className="w-5 h-5 stroke-[2.2]" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3
                  id="world-language-title"
                  className="text-sm sm:text-base font-extrabold text-slate-900 tracking-tight"
                >
                  {title}
                </h3>
              </div>
              <p className="text-xs text-slate-500 font-medium">{subtitle}</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-[11px] bg-slate-100 text-slate-700 font-black px-2.5 py-1 rounded-full border border-slate-200/60 shrink-0">
              {allCountries.length} Total
            </span>
            <button
              type="button"
              onClick={onClose}
              className="text-slate-400 hover:text-slate-700 hover:bg-slate-100 p-1.5 rounded-xl transition-colors cursor-pointer"
              title="Close modal"
              aria-label="Close"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Search Bar matching screenshot */}
        <div className="p-4 border-b border-slate-100 bg-slate-50/70 shrink-0 space-y-3">
          <div className="relative">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              ref={searchInputRef}
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search country, language, currency (e.g. English, USD, Japan)..."
              className="w-full pl-10 pr-9 py-2 text-xs bg-white border border-emerald-500 ring-2 ring-emerald-500/10 rounded-2xl outline-none text-slate-800 placeholder:text-slate-400 shadow-2xs font-medium transition-all"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 p-0.5 rounded-full hover:bg-slate-100"
                title="Clear query"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {/* Region Filter Pills matching screenshot */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5 no-scrollbar">
            {regions.map((region) => (
              <button
                key={region}
                type="button"
                onClick={() => setSelectedRegion(region)}
                className={`text-[11px] px-3 py-1 rounded-full whitespace-nowrap font-bold transition-all cursor-pointer ${selectedRegion === region
                  ? "bg-emerald-600 text-white shadow-xs scale-100"
                  : "bg-white text-slate-600 border border-slate-200 hover:bg-slate-100 hover:border-slate-300"
                  }`}
              >
                {region}
              </button>
            ))}
          </div>
        </div>

        {/* Scrollable Country / Language List matching screenshot */}
        <div className="flex-1 overflow-y-auto divide-y divide-slate-100 py-1 min-h-[260px] max-h-[380px]">
          {filteredCountries.length === 0 ? (
            <div className="py-12 text-center px-6">
              <Globe className="w-10 h-10 text-slate-300 mx-auto mb-2.5 opacity-60" />
              <p className="text-xs font-bold text-slate-700">
                No matching countries found
              </p>
              <p className="text-[11px] text-slate-400 mt-1">
                Try searching for another country name, currency code, or region
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery("");
                  setSelectedRegion("All");
                }}
                className="mt-3 text-xs font-bold text-emerald-600 hover:text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full cursor-pointer"
              >
                Reset filters
              </button>
            </div>
          ) : (
            filteredCountries.map((c: CountryLanguage) => {
              const isSelected = selectedCountry.code === c.code;
              return (
                <button
                  key={c.code}
                  type="button"
                  onClick={() => handleSelect(c)}
                  className={`w-full flex items-center justify-between px-4 py-3 text-left transition-all cursor-pointer group ${isSelected
                    ? "bg-emerald-50/90 text-emerald-950 font-bold"
                    : "text-slate-700 hover:bg-slate-50/80"
                    }`}
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <span className="text-2xl shrink-0 leading-none select-none drop-shadow-xs transition-transform group-hover:scale-110">
                      {c.flag}
                    </span>
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5">
                        <span className="text-xs sm:text-sm font-black text-slate-900 truncate">
                          {c.nativeName}
                        </span>
                        <span className="text-[11px] text-slate-400 font-normal">
                          ({c.language})
                        </span>
                      </div>
                      <div className="text-[11px] text-slate-500 truncate flex items-center gap-1.5 mt-0.5">
                        <span className="font-medium">{c.country}</span>
                        <span>·</span>
                        <span className="font-bold text-slate-700">
                          {c.currency} ({c.currencySymbol})
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2.5 shrink-0 ml-3">
                    <span className="text-[10px] px-2 py-0.5 rounded-md bg-slate-100 text-slate-500 font-semibold hidden sm:inline border border-slate-200/60">
                      {c.region}
                    </span>
                    {isSelected ? (
                      <div className="w-6 h-6 rounded-full bg-emerald-600 text-white flex items-center justify-center shrink-0 shadow-2xs">
                        <Check className="w-3.5 h-3.5 stroke-[3]" />
                      </div>
                    ) : (
                      <div className="w-6 h-6 rounded-full border border-slate-200 flex items-center justify-center opacity-0 group-hover:opacity-100 text-slate-400 transition-opacity">
                        <span className="w-1.5 h-1.5 rounded-full bg-slate-400" />
                      </div>
                    )}
                  </div>
                </button>
              );
            })
          )}
        </div>

        {/* Footer matching screenshot */}
        <div className="px-5 py-3 border-t border-slate-100 bg-white flex items-center justify-between text-xs text-slate-500 shrink-0">
          <div className="truncate flex items-center gap-1.5">
            <span>Active:</span>
            <span className="text-slate-900 font-bold truncate">
              {selectedCountry.country} ({selectedCountry.nativeName})
            </span>
          </div>
          <span className="font-mono text-xs font-bold text-slate-700 shrink-0 ml-2 bg-slate-100 px-2 py-0.5 rounded-md border border-slate-200/60">
            {selectedCountry.currency} {selectedCountry.currencySymbol}
          </span>
        </div>
      </div>
    </div>
  );
}
