"use client";

import React, { useState, useRef, useEffect, useMemo } from "react";
import {
  Settings,
  Sliders,
  Sun,
  Moon,
  Volume2,
  VolumeX,
  Bell,
  Globe,
  Maximize2,
  Minimize2,
  Layout,
  Check,
  ChevronRight,
  Sparkles,
  ExternalLink,
  Shield,
  X,
  Store,
  Laptop,
  Search,
} from "lucide-react";
import { useAdminTheme } from "../../context/AdminThemeContext";
import { useLanguage } from "../../context/LanguageContext";

interface AdminQuickPreferencesDropdownProps {
  onNavigateTab?: (tab: any) => void;
  isSidebarCollapsed?: boolean;
  onToggleCollapse?: () => void;
}

// Play pleasant chime using Web Audio API for testing
function playPreviewChime(volume: "Low" | "Medium" | "High" = "Medium") {
  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext })
        .webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const osc1 = ctx.createOscillator();
    const osc2 = ctx.createOscillator();
    const gainNode = ctx.createGain();

    const vol = volume === "Low" ? 0.08 : volume === "High" ? 0.32 : 0.18;

    osc1.type = "sine";
    osc2.type = "triangle";

    // F5 -> C6 chime
    osc1.frequency.setValueAtTime(698.46, ctx.currentTime);
    osc1.frequency.exponentialRampToValueAtTime(1046.5, ctx.currentTime + 0.12);

    osc2.frequency.setValueAtTime(349.23, ctx.currentTime);
    osc2.frequency.exponentialRampToValueAtTime(523.25, ctx.currentTime + 0.12);

    gainNode.gain.setValueAtTime(vol, ctx.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.45);

    osc1.connect(gainNode);
    osc2.connect(gainNode);
    gainNode.connect(ctx.destination);

    osc1.start();
    osc2.start();
    osc1.stop(ctx.currentTime + 0.45);
    osc2.stop(ctx.currentTime + 0.45);
  } catch (e) {
    console.warn("Audio playback not permitted or unavailable", e);
  }
}

export default function AdminQuickPreferencesDropdown({
  onNavigateTab,
  isSidebarCollapsed = false,
  onToggleCollapse,
}: AdminQuickPreferencesDropdownProps) {
  const { theme, setTheme, toggleTheme } = useAdminTheme();
  const { selectedCountry, setCountryLanguage, allCountries, t } = useLanguage();

  const [isOpen, setIsOpen] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [langSearch, setLangSearch] = useState("");
  const [isLangSearchFocused, setIsLangSearchFocused] = useState(false);

  // Preference states
  const [soundAlertsEnabled, setSoundAlertsEnabled] = useState(true);
  const [soundVolume, setSoundVolume] = useState<"Low" | "Medium" | "High">("Medium");
  const [urgentSoundEnabled, setUrgentSoundEnabled] = useState(true);
  const [posSoundEffects, setPosSoundEffects] = useState(true);
  const [desktopNotifications, setDesktopNotifications] = useState(true);
  const [compactDensity, setCompactDensity] = useState(false);

  const containerRef = useRef<HTMLDivElement>(null);

  // Load preferences from localStorage
  useEffect(() => {
    try {
      const stored = localStorage.getItem("tastybyte_quick_preferences_v1");
      if (stored) {
        const parsed = JSON.parse(stored);
        if (typeof parsed.soundAlertsEnabled === "boolean")
          setSoundAlertsEnabled(parsed.soundAlertsEnabled);
        if (parsed.soundVolume) setSoundVolume(parsed.soundVolume);
        if (typeof parsed.urgentSoundEnabled === "boolean")
          setUrgentSoundEnabled(parsed.urgentSoundEnabled);
        if (typeof parsed.posSoundEffects === "boolean")
          setPosSoundEffects(parsed.posSoundEffects);
        if (typeof parsed.desktopNotifications === "boolean")
          setDesktopNotifications(parsed.desktopNotifications);
        if (typeof parsed.compactDensity === "boolean")
          setCompactDensity(parsed.compactDensity);
      }
    } catch {
      // ignore
    }
  }, []);

  // Save preferences
  const savePrefs = (updates: Record<string, any>) => {
    try {
      const current = localStorage.getItem("tastybyte_quick_preferences_v1");
      const parsed = current ? JSON.parse(current) : {};
      const next = { ...parsed, ...updates };
      localStorage.setItem("tastybyte_quick_preferences_v1", JSON.stringify(next));
    } catch {
      // ignore
    }
  };

  // Close when clicking outside or Esc key
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    }

    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
      window.addEventListener("keydown", handleKeyDown);
    }
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(() => {});
      setIsFullscreen(true);
    } else {
      document.exitFullscreen().catch(() => {});
      setIsFullscreen(false);
    }
  };

  // Live search filter for languages
  const filteredSearchLanguages = useMemo(() => {
    const nonKhmerCountries = allCountries.filter(
      (c) => !c.code.toLowerCase().startsWith("km") && c.language.toLowerCase() !== "khmer"
    );
    const q = langSearch.trim().toLowerCase();
    if (!q) {
      const suggestions = [
        "en-US",
        "es-ES",
        "zh-CN",
        "ja-JP",
        "fr-FR",
        "th-TH",
        "ko-KR",
        "vi-VN",
      ];
      return nonKhmerCountries.filter((c) => suggestions.includes(c.code));
    }
    return nonKhmerCountries
      .filter((c) => {
        return (
          c.country.toLowerCase().includes(q) ||
          c.language.toLowerCase().includes(q) ||
          c.nativeName.toLowerCase().includes(q) ||
          c.code.toLowerCase().includes(q) ||
          c.currency.toLowerCase().includes(q) ||
          c.currencySymbol.toLowerCase().includes(q)
        );
      })
      .slice(0, 10);
  }, [allCountries, langSearch]);

  return (
    <div className="relative" ref={containerRef}>
      {/* Navbar Trigger Gear Icon */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`p-2 rounded-xl transition-all cursor-pointer flex items-center justify-center relative active:scale-95 ${
          isOpen
            ? "bg-emerald-50 text-emerald-700 ring-2 ring-emerald-500/20 shadow-xs"
            : "text-slate-500 hover:text-slate-800 hover:bg-slate-100"
        }`}
        title="Quick Preferences & Environment Controls"
        aria-label="Quick Preferences"
      >
        <Settings className={`w-4 h-4 transition-transform duration-300 ${isOpen ? "rotate-90 text-emerald-600" : ""}`} />
        {/* Subtle indicator dot */}
        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 absolute top-1.5 right-1.5" />
      </button>

      {/* Flyout Panel */}
      {isOpen && (
        <div className="absolute right-0 top-full mt-2 w-[340px] sm:w-[380px] bg-white rounded-3xl shadow-2xl border border-slate-200/90 z-50 text-slate-800 animate-in fade-in slide-in-from-top-2 duration-150 overflow-hidden">
          {/* Header */}
          <div className="px-5 py-4 border-b border-slate-100 flex items-center justify-between bg-slate-50/70">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center">
                <Sliders className="w-4 h-4" />
              </div>
              <div>
                <h3 className="text-xs font-black text-slate-900 tracking-tight">
                  Quick Preferences
                </h3>
                <p className="text-[11px] text-slate-400 font-medium">
                  Instant UI &amp; Environment Controls
                </p>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="p-1.5 text-slate-400 hover:text-slate-700 rounded-lg hover:bg-slate-100 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Body Content */}
          <div className="p-4 space-y-4 max-h-[calc(100vh-140px)] overflow-y-auto no-scrollbar">
            {/* ── 1. MASTER THEME HUB ── */}
            <div>
              <div className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400 mb-2 flex items-center justify-between">
                <span>Theme &amp; Lighting</span>
                <span className="text-[10px] font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full">
                  {theme === "dark" ? "Dark Mode" : "Light Mode"}
                </span>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setTheme("light")}
                  className={`p-2.5 rounded-2xl border flex items-center gap-2 text-xs font-bold transition-all cursor-pointer ${
                    theme === "light"
                      ? "bg-emerald-50/80 border-emerald-400 text-emerald-900 shadow-2xs"
                      : "bg-slate-50 border-slate-200 text-slate-600 hover:bg-white hover:border-slate-300"
                  }`}
                >
                  <div className="w-6 h-6 rounded-lg bg-amber-100 text-amber-600 flex items-center justify-center shrink-0">
                    <Sun className="w-3.5 h-3.5" />
                  </div>
                  <div className="text-left">
                    <div className="text-xs font-extrabold">White (Light)</div>
                    <div className="text-[10px] text-slate-400 font-normal">Clean daylight</div>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => setTheme("dark")}
                  className={`p-2.5 rounded-2xl border flex items-center gap-2 text-xs font-bold transition-all cursor-pointer ${
                    theme === "dark"
                      ? "bg-slate-900 border-emerald-500 text-white shadow-2xs"
                      : "bg-slate-50 border-slate-200 text-slate-600 hover:bg-white hover:border-slate-300"
                  }`}
                >
                  <div className="w-6 h-6 rounded-lg bg-slate-800 text-emerald-400 flex items-center justify-center shrink-0">
                    <Moon className="w-3.5 h-3.5" />
                  </div>
                  <div className="text-left">
                    <div className="text-xs font-extrabold">Midnight Dark</div>
                    <div className="text-[10px] text-slate-400 font-normal">Kitchen terminal</div>
                  </div>
                </button>
              </div>
            </div>

            {/* ── 2. SEARCH LINE FOR LANGUAGES (Clean & Compact) ── */}
            <div className="pt-2 border-t border-slate-100">
              <div className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400 mb-1.5 flex items-center justify-between">
                <span className="flex items-center gap-1.5 text-slate-700">
                  <Globe className="w-3.5 h-3.5 text-emerald-600" />
                  <span>Language</span>
                </span>
                <span className="text-[11px] font-bold text-slate-700 flex items-center gap-1">
                  <span>{selectedCountry.flag}</span>
                  <span className="text-emerald-700 font-extrabold">{selectedCountry.nativeName}</span>
                </span>
              </div>

              {/* Active Language Status Pill */}
              <div className="px-3 py-1.5 rounded-xl bg-slate-50 border border-slate-200/80 mb-2 flex items-center justify-between text-xs">
                <div className="flex items-center gap-2 truncate">
                  <span className="text-base leading-none select-none shrink-0">
                    {selectedCountry.flag}
                  </span>
                  <span className="font-extrabold text-slate-900 truncate">
                    {selectedCountry.nativeName}
                  </span>
                  <span className="text-[10px] text-slate-400 truncate">
                    ({selectedCountry.country})
                  </span>
                </div>
                <span className="text-[10px] font-mono font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-200/60 shrink-0">
                  {selectedCountry.currency} ({selectedCountry.currencySymbol})
                </span>
              </div>

              {/* The Search Line: Admin types here to change any language */}
              <div className="relative">
                <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  value={langSearch}
                  onChange={(e) => setLangSearch(e.target.value)}
                  onFocus={() => setIsLangSearchFocused(true)}
                  placeholder="Search language to change (e.g. English, EUR, Japan)..."
                  className="w-full pl-8 pr-7 py-2 text-xs bg-white border border-slate-200 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 rounded-xl outline-none text-slate-800 placeholder:text-slate-400 transition-all font-medium"
                />
                {langSearch ? (
                  <button
                    type="button"
                    onClick={() => {
                      setLangSearch("");
                    }}
                    className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 p-0.5 rounded-full"
                    title="Clear"
                  >
                    <X className="w-3 h-3" />
                  </button>
                ) : null}
              </div>

              {/* Instant Search Results Dropdown */}
              {isLangSearchFocused && (
                <div className="mt-1.5 max-h-48 overflow-y-auto rounded-xl border border-slate-200 bg-white shadow-xl divide-y divide-slate-100 no-scrollbar animate-in fade-in duration-100">
                  <div className="p-2 bg-slate-50/80 flex items-center justify-between text-[10px] text-slate-400 font-bold uppercase tracking-wider">
                    <span>{langSearch ? "Matching Languages" : "Popular Languages"}</span>
                    <button
                      type="button"
                      onClick={() => setIsLangSearchFocused(false)}
                      className="text-slate-400 hover:text-slate-700 cursor-pointer font-bold lowercase text-[11px]"
                    >
                      close ✕
                    </button>
                  </div>
                  {filteredSearchLanguages.length === 0 ? (
                    <div className="py-4 text-center text-xs text-slate-400">
                      No languages found for &quot;{langSearch}&quot;
                    </div>
                  ) : (
                    filteredSearchLanguages.map((c) => {
                      const isSelected = selectedCountry.code === c.code;
                      return (
                        <button
                          key={c.code}
                          type="button"
                          onClick={() => {
                            setCountryLanguage(c.code);
                            setLangSearch("");
                            setIsLangSearchFocused(false);
                          }}
                          className={`w-full px-3 py-2 text-left flex items-center justify-between text-xs transition-colors cursor-pointer ${
                            isSelected
                              ? "bg-emerald-50 text-emerald-950 font-bold"
                              : "hover:bg-slate-50 text-slate-700"
                          }`}
                        >
                          <div className="flex items-center gap-2.5 min-w-0">
                            <span className="text-lg leading-none select-none shrink-0">
                              {c.flag}
                            </span>
                            <div className="truncate min-w-0">
                              <div className="font-bold text-slate-900 truncate">
                                {c.nativeName}{" "}
                                <span className="font-normal text-[10px] text-slate-400">
                                  ({c.language})
                                </span>
                              </div>
                              <div className="text-[10px] text-slate-500 truncate">
                                {c.country} · {c.currency} ({c.currencySymbol})
                              </div>
                            </div>
                          </div>
                          {isSelected ? (
                            <Check className="w-3.5 h-3.5 text-emerald-600 stroke-[3] shrink-0 ml-2" />
                          ) : (
                            <span className="text-[9px] px-1.5 py-0.5 rounded bg-slate-100 text-slate-500 font-medium shrink-0 ml-2">
                              {c.region}
                            </span>
                          )}
                        </button>
                      );
                    })
                  )}
                </div>
              )}
            </div>

            {/* ── 3. SOUND ALERTS & NOTIFICATION PREFERENCES ── */}
            <div className="pt-2 border-t border-slate-100 space-y-2.5">
              <div className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400 flex items-center justify-between">
                <span>Audio &amp; Order Alerts</span>
                <button
                  type="button"
                  onClick={() => playPreviewChime(soundVolume)}
                  className="text-[10px] font-bold text-emerald-700 hover:text-emerald-800 bg-emerald-50 hover:bg-emerald-100 px-2 py-0.5 rounded-lg flex items-center gap-1 transition-colors cursor-pointer"
                >
                  <Volume2 className="w-3 h-3" />
                  <span>Test Chime</span>
                </button>
              </div>

              {/* Sound alert switch */}
              <div className="p-2.5 rounded-2xl bg-slate-50 border border-slate-200/80 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 ${soundAlertsEnabled ? "bg-emerald-100 text-emerald-700" : "bg-slate-200 text-slate-400"}`}>
                    {soundAlertsEnabled ? <Volume2 className="w-3.5 h-3.5" /> : <VolumeX className="w-3.5 h-3.5" />}
                  </div>
                  <div>
                    <div className="text-xs font-bold text-slate-900">Order Sound Alerts</div>
                    <div className="text-[10px] text-slate-400">Chime on new incoming orders</div>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    const next = !soundAlertsEnabled;
                    setSoundAlertsEnabled(next);
                    savePrefs({ soundAlertsEnabled: next });
                    if (next) playPreviewChime(soundVolume);
                  }}
                  className={`w-10 h-6 flex items-center rounded-full p-1 cursor-pointer transition-colors ${
                    soundAlertsEnabled ? "bg-emerald-600 justify-end" : "bg-slate-300 justify-start"
                  }`}
                >
                  <span className="w-4 h-4 bg-white rounded-full shadow-md" />
                </button>
              </div>

              {/* Chime Volume Preset Chips */}
              {soundAlertsEnabled && (
                <div className="flex items-center gap-1.5 px-1">
                  <span className="text-[10px] font-bold text-slate-400 uppercase mr-1">Volume:</span>
                  {(["Low", "Medium", "High"] as const).map((lvl) => (
                    <button
                      key={lvl}
                      type="button"
                      onClick={() => {
                        setSoundVolume(lvl);
                        savePrefs({ soundVolume: lvl });
                        playPreviewChime(lvl);
                      }}
                      className={`flex-1 py-1 rounded-lg text-[10px] font-bold transition-all cursor-pointer ${
                        soundVolume === lvl
                          ? "bg-emerald-600 text-white shadow-2xs"
                          : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                      }`}
                    >
                      {lvl}
                    </button>
                  ))}
                </div>
              )}

              {/* POS Terminal Beeps */}
              <div className="p-2.5 rounded-2xl bg-slate-50 border border-slate-200/80 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 ${posSoundEffects ? "bg-blue-100 text-blue-700" : "bg-slate-200 text-slate-400"}`}>
                    <Bell className="w-3.5 h-3.5" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-slate-900">POS Sound Effects</div>
                    <div className="text-[10px] text-slate-400">Beep on ticket actions &amp; barcode scans</div>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    const next = !posSoundEffects;
                    setPosSoundEffects(next);
                    savePrefs({ posSoundEffects: next });
                  }}
                  className={`w-10 h-6 flex items-center rounded-full p-1 cursor-pointer transition-colors ${
                    posSoundEffects ? "bg-emerald-600 justify-end" : "bg-slate-300 justify-start"
                  }`}
                >
                  <span className="w-4 h-4 bg-white rounded-full shadow-md" />
                </button>
              </div>
            </div>

            {/* ── 4. QUICK DISPLAY & LAYOUT SETTINGS ── */}
            <div className="pt-2 border-t border-slate-100 space-y-2">
              <div className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400">
                Workspace &amp; Layout Controls
              </div>

              <div className="grid grid-cols-2 gap-2">
                {/* Sidebar Rail vs Expanded */}
                {onToggleCollapse && (
                  <button
                    type="button"
                    onClick={onToggleCollapse}
                    className="p-2.5 rounded-xl border border-slate-200/80 bg-slate-50 hover:bg-white text-left transition-all cursor-pointer"
                  >
                    <div className="flex items-center justify-between text-slate-400 mb-1">
                      <Layout className="w-3.5 h-3.5" />
                      <span className="text-[9px] font-bold text-emerald-600">
                        {isSidebarCollapsed ? "Compact" : "Expanded"}
                      </span>
                    </div>
                    <div className="text-xs font-bold text-slate-800">Sidebar Rail</div>
                    <div className="text-[10px] text-slate-400">Toggle compact view</div>
                  </button>
                )}

                {/* Fullscreen Mode */}
                <button
                  type="button"
                  onClick={toggleFullscreen}
                  className="p-2.5 rounded-xl border border-slate-200/80 bg-slate-50 hover:bg-white text-left transition-all cursor-pointer"
                >
                  <div className="flex items-center justify-between text-slate-400 mb-1">
                    {isFullscreen ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
                    <span className="text-[9px] font-bold text-emerald-600">
                      {isFullscreen ? "Active" : "Normal"}
                    </span>
                  </div>
                  <div className="text-xs font-bold text-slate-800">Fullscreen Mode</div>
                  <div className="text-[10px] text-slate-400">Maximize workspace</div>
                </button>
              </div>
            </div>
          </div>

          {/* Footer: Deep link to Sidebar Settings */}
          <div className="p-3.5 bg-slate-900 text-white border-t border-slate-800 flex items-center justify-between">
            <div>
              <div className="text-[11px] font-black text-emerald-400 flex items-center gap-1.5">
                <Store className="w-3.5 h-3.5" />
                <span>Store System Settings</span>
              </div>
              <div className="text-[10px] text-slate-400">
                Profile, Tax ID, Gateways &amp; Delivery
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                if (onNavigateTab) onNavigateTab("settings");
                setIsOpen(false);
              }}
              className="px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold transition-all flex items-center gap-1 cursor-pointer shrink-0"
            >
              <span>Open</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
