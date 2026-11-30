"use client";

import React, { useState, useEffect, useRef, useMemo } from "react";
import {
  Store,
  Search,
  Clock,
  DollarSign,
  Bell,
  ShieldCheck,
  Volume2,
  VolumeX,
  Download,
  RotateCcw,
  Save,
  CheckCircle2,
  AlertTriangle,
  Smartphone,
  CreditCard,
  Banknote,
  QrCode,
  Sliders,
  Printer,
  Sparkles,
  ChefHat,
  Lock,
  Mail,
  Phone,
  MapPin,
  ExternalLink,
  Info,
  Check,
  X,
  Radio,
  FileSpreadsheet,
  Layers,
  ArrowRight,
  Flame,
  Globe,
  RefreshCw,
  Power,
  ShieldAlert,
  Sun,
  Moon,
  Building,
  Users,
  Truck,
  Calendar,
} from "lucide-react";
import { useAdminTheme } from "../../context/AdminThemeContext";
import { useLanguage } from "../../context/LanguageContext";
import WorldLanguageModal from "./WorldLanguageModal";

export interface RestaurantSettings {
  // 1. General & Store Profile (name, logo, tax ID, currency, operating hours)
  restaurantName: string;
  tagline: string;
  taxId: string;
  supportEmail: string;
  supportPhone: string;
  address: string;
  currency: string;
  currencySymbol: string;
  timezone: string;
  isStoreOpen: boolean;
  emergencyNotice: string;
  openingTime: string;
  closingTime: string;
  openDays: string[];
  bannerUrl: string;
  logoUrl: string;

  // 2. Kitchen & Order Operations
  autoAcceptOrders: boolean;
  estimatedPrepTime: string;
  soundAlertsEnabled: boolean;
  soundAlertVolume: "Low" | "Medium" | "High";
  urgentAlertSound: boolean;
  autoPrintKitchenTickets: boolean;
  lowStockAlertThreshold: number;
  maxConcurrentOrders: number;

  // 3. Delivery Zones, Shipping Fees & Driver Settings
  standardDeliveryFee: number;
  freeDeliveryThreshold: number;
  deliveryRadiusKm: number;
  zone1Name: string;
  zone1Fee: number;
  zone2Name: string;
  zone2Fee: number;
  zone3Name: string;
  zone3Fee: number;
  driverDispatchMode: "Auto-Assign" | "Manual Dispatch" | "Partner Courier (Grab/Panda)";
  minimumOrderAmount: number;

  // 4. Tax Rates, Service Charges & Tipping Rules
  taxRatePercent: number;
  serviceChargePercent: number;
  enableCustomerTips: boolean;
  tipPreset1: number;
  tipPreset2: number;
  tipPreset3: number;

  // 5. Payment Methods & POS Integrations
  paymentCashOnDelivery: boolean;
  paymentKhqrBakong: boolean;
  paymentCards: boolean;
  paymentWingAcleda: boolean;
  paymentPaypal: boolean;
  sandboxMode: boolean;
  posTerminalId: string;
  posReceiptHeader: string;
  posReceiptFooter: string;

  // 6. Staff Permissions, Roles & Branch Locations
  branches: Array<{
    id: string;
    name: string;
    address: string;
    phone: string;
    status: "Active" | "Maintenance";
  }>;

  // Notifications & Staff
  browserPushNotifications: boolean;
  emailAlertsLargeOrders: boolean;
  largeOrderThreshold: number;
  dailySummaryEmail: boolean;
  customerSmsUpdates: boolean;

  // Security & System
  twoFactorAuth: boolean;
  sessionTimeoutMinutes: number;
  maintenanceMode: boolean;
}

export const DEFAULT_SETTINGS: RestaurantSettings = {
  restaurantName: "TastyByte Gourmet Kitchen & Bar",
  tagline: "Artisan woodfired pizzas, gourmet burgers & handcrafted beverages",
  taxId: "VAT-KH-2024-889900",
  supportEmail: "support@tastybyte.com",
  supportPhone: "+855 12 888 999",
  address: "No. 88, Preah Norodom Blvd, Daun Penh, Phnom Penh, Cambodia",
  currency: "USD",
  currencySymbol: "$",
  timezone: "Asia/Phnom_Penh (UTC+7)",
  isStoreOpen: true,
  emergencyNotice: "",
  openingTime: "08:00",
  closingTime: "22:30",
  openDays: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
  bannerUrl:
    "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1200&q=80",
  logoUrl:
    "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=200&q=80",

  autoAcceptOrders: true,
  estimatedPrepTime: "15-25 min",
  soundAlertsEnabled: true,
  soundAlertVolume: "Medium",
  urgentAlertSound: true,
  autoPrintKitchenTickets: false,
  lowStockAlertThreshold: 5,
  maxConcurrentOrders: 40,

  standardDeliveryFee: 2.5,
  freeDeliveryThreshold: 30.0,
  deliveryRadiusKm: 12,
  zone1Name: "Zone A: Daun Penh & Riverside (0-5 km)",
  zone1Fee: 1.5,
  zone2Name: "Zone B: Toul Kork & Chamkarmon (5-10 km)",
  zone2Fee: 2.5,
  zone3Name: "Zone C: Sen Sok & Outer Suburbs (10-15 km)",
  zone3Fee: 4.0,
  driverDispatchMode: "Auto-Assign",
  minimumOrderAmount: 5.0,

  taxRatePercent: 10,
  serviceChargePercent: 5,
  enableCustomerTips: true,
  tipPreset1: 5,
  tipPreset2: 10,
  tipPreset3: 15,

  paymentCashOnDelivery: true,
  paymentKhqrBakong: true,
  paymentCards: true,
  paymentWingAcleda: true,
  paymentPaypal: false,
  sandboxMode: false,
  posTerminalId: "POS-TERM-8899",
  posReceiptHeader: "TastyByte Restaurant · Phnom Penh HQ",
  posReceiptFooter: "Thank you for dining with us! Tax & VAT Included.",

  branches: [
    {
      id: "br-1",
      name: "Phnom Penh HQ & Kitchen",
      address: "No. 88, Preah Norodom Blvd, Daun Penh",
      phone: "+855 12 888 999",
      status: "Active",
    },
    {
      id: "br-2",
      name: "Toul Kork Delivery Hub",
      address: "Street 315, Toul Kork District",
      phone: "+855 12 999 888",
      status: "Active",
    },
    {
      id: "br-3",
      name: "BKK1 Station & Pickup Counter",
      address: "Street 51 corner 302, Boeung Keng Kang 1",
      phone: "+855 77 112 334",
      status: "Active",
    },
  ],

  browserPushNotifications: true,
  emailAlertsLargeOrders: true,
  largeOrderThreshold: 80,
  dailySummaryEmail: true,
  customerSmsUpdates: true,

  twoFactorAuth: true,
  sessionTimeoutMinutes: 60,
  maintenanceMode: false,
};

const SETTINGS_STORAGE_KEY = "tastybyte_restaurant_settings_v1";

type SettingsSection =
  | "general"
  | "hours"
  | "payments"
  | "delivery"
  | "taxes"
  | "notifications"
  | "appearance"
  | "language"
  | "branches"
  | "kitchen"
  | "security";

interface SettingsTabProps {
  userRole?: string;
  adminEmail?: string;
  onNavigateTab?: (tab: any) => void;
}

// Synthesize pleasant POS sound alert using Web Audio API
function playPOSChime(volumeLevel: "Low" | "Medium" | "High" = "Medium") {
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

    const vol =
      volumeLevel === "Low" ? 0.08 : volumeLevel === "High" ? 0.32 : 0.18;

    osc1.type = "sine";
    osc2.type = "triangle";

    // Pleasant two-tone chime (F5 -> C6)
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
  } catch (err) {
    console.warn("Audio playback not permitted or unavailable", err);
  }
}

// ─────────────────────────────────────────────────────────────────────────────
// THEME & LIGHTING SELECTOR CARD (WHITE / DARK)
// ─────────────────────────────────────────────────────────────────────────────
function ThemeSelectorCard({
  theme,
  setTheme,
  triggerToast,
}: {
  theme: "light" | "dark";
  setTheme: (t: "light" | "dark") => void;
  triggerToast: (msg: string, type?: "success" | "info" | "error") => void;
}) {
  return (
    <div className="bg-gradient-to-br from-slate-50 to-gray-50/50 rounded-2xl p-5 sm:p-6 border border-gray-200/90 space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-gray-200/70">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-1.5 rounded-lg bg-emerald-500/10 text-emerald-600">
              {theme === "dark" ? (
                <Moon className="w-4 h-4" />
              ) : (
                <Sun className="w-4 h-4" />
              )}
            </span>
            <h3 className="text-sm font-black text-gray-950 tracking-tight">
              Dashboard Theme &amp; Lighting
            </h3>
            <span className="text-[10px] font-black uppercase px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800">
              Full Admin
            </span>
          </div>
          <p className="text-xs text-gray-500 mt-1">
            Choose between clean White (Light) mode and Midnight Dark mode across all dashboard cards, headers, sidebars, and tables.
          </p>
        </div>

        {/* Quick toggle pill */}
        <div className="flex items-center bg-gray-200/80 p-1 rounded-xl shrink-0 self-start sm:self-auto">
          <button
            type="button"
            onClick={() => {
              setTheme("light");
              triggerToast("Switched to Light (White) mode", "info");
            }}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
              theme === "light"
                ? "bg-white text-gray-900 shadow-sm"
                : "text-gray-600 hover:text-gray-900"
            }`}
          >
            <Sun className="w-3.5 h-3.5 text-amber-500" />
            <span>White</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setTheme("dark");
              triggerToast("Switched to Dark mode", "info");
            }}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
              theme === "dark"
                ? "bg-slate-900 text-white shadow-sm"
                : "text-gray-600 hover:text-gray-900"
            }`}
          >
            <Moon className="w-3.5 h-3.5 text-emerald-400" />
            <span>Dark</span>
          </button>
        </div>
      </div>

      {/* Visual Card Selection */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
        {/* Option 1: White / Light Mode */}
        <div
          role="button"
          tabIndex={0}
          onClick={() => {
            setTheme("light");
            triggerToast("Switched to Light (White) mode", "info");
          }}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              setTheme("light");
              triggerToast("Switched to Light (White) mode", "info");
            }
          }}
          className={`rounded-2xl p-4 border transition-all cursor-pointer relative overflow-hidden group select-none ${
            theme === "light"
              ? "bg-white border-emerald-500 ring-2 ring-emerald-500/25 shadow-md"
              : "bg-white/80 border-gray-200 hover:border-gray-300"
          }`}
        >
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-amber-50 text-amber-600 border border-amber-200/60 flex items-center justify-center shrink-0">
                <Sun className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-sm font-black text-gray-900">
                  White (Light Mode)
                </h4>
                <span className="text-[10px] font-semibold text-gray-400">
                  Crisp Daytime Clarity
                </span>
              </div>
            </div>
            <div
              className={`w-5 h-5 rounded-full flex items-center justify-center border transition-all ${
                theme === "light"
                  ? "bg-emerald-500 border-emerald-500 text-white"
                  : "border-gray-300"
              }`}
            >
              {theme === "light" && <Check className="w-3 h-3 stroke-[3]" />}
            </div>
          </div>

          {/* Mini Visual Preview of White Dashboard */}
          <div className="mt-3 p-2.5 bg-slate-100 rounded-xl border border-slate-200/80 space-y-1.5">
            <div className="flex items-center gap-1.5">
              <div className="w-8 h-2 rounded bg-emerald-500" />
              <div className="flex-1 h-2 rounded bg-white" />
            </div>
            <div className="grid grid-cols-3 gap-1">
              <div className="h-6 bg-white rounded border border-slate-200" />
              <div className="h-6 bg-white rounded border border-slate-200" />
              <div className="h-6 bg-white rounded border border-slate-200" />
            </div>
          </div>

          <p className="text-[11px] text-gray-500 mt-2.5 leading-relaxed">
            Bright white canvas with subtle gray contours. Optimum contrast for high-clarity daytime operations.
          </p>
        </div>

        {/* Option 2: Dark Mode */}
        <div
          role="button"
          tabIndex={0}
          onClick={() => {
            setTheme("dark");
            triggerToast("Switched to Dark mode", "info");
          }}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              setTheme("dark");
              triggerToast("Switched to Dark mode", "info");
            }
          }}
          className={`rounded-2xl p-4 border transition-all cursor-pointer relative overflow-hidden group select-none ${
            theme === "dark"
              ? "bg-slate-900 border-emerald-500 ring-2 ring-emerald-500/25 shadow-md text-white"
              : "bg-slate-900/90 border-slate-800 hover:border-slate-700 text-white"
          }`}
        >
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-slate-800 text-emerald-400 border border-slate-700 flex items-center justify-center shrink-0">
                <Moon className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-sm font-black text-white">
                  Dark (Midnight Slate)
                </h4>
                <span className="text-[10px] font-semibold text-slate-400">
                  Low Eye-Strain Atmosphere
                </span>
              </div>
            </div>
            <div
              className={`w-5 h-5 rounded-full flex items-center justify-center border transition-all ${
                theme === "dark"
                  ? "bg-emerald-500 border-emerald-500 text-white"
                  : "border-slate-600"
              }`}
            >
              {theme === "dark" && <Check className="w-3 h-3 stroke-[3]" />}
            </div>
          </div>

          {/* Mini Visual Preview of Dark Dashboard */}
          <div className="mt-3 p-2.5 bg-slate-950 rounded-xl border border-slate-800 space-y-1.5">
            <div className="flex items-center gap-1.5">
              <div className="w-8 h-2 rounded bg-emerald-400" />
              <div className="flex-1 h-2 rounded bg-slate-800" />
            </div>
            <div className="grid grid-cols-3 gap-1">
              <div className="h-6 bg-slate-800 rounded border border-slate-700" />
              <div className="h-6 bg-slate-800 rounded border border-slate-700" />
              <div className="h-6 bg-slate-800 rounded border border-slate-700" />
            </div>
          </div>

          <p className="text-[11px] text-slate-400 mt-2.5 leading-relaxed">
            Deep charcoal surfaces with luminous emerald highlights. Ideal for low-light evening shifts and reducing eye fatigue.
          </p>
        </div>
      </div>
    </div>
  );
}

export default function SettingsTab({
  userRole = "Super Admin",
  adminEmail = "admin@tastybyte.com",
  onNavigateTab,
}: SettingsTabProps) {
  const { theme, setTheme } = useAdminTheme();
  const [activeSection, setActiveSection] =
    useState<SettingsSection>("general");
  const [settings, setSettings] =
    useState<RestaurantSettings>(DEFAULT_SETTINGS);
  const [savedSettings, setSavedSettings] =
    useState<RestaurantSettings>(DEFAULT_SETTINGS);
  const [isSaving, setIsSaving] = useState(false);
  const [showToast, setShowToast] = useState<{
    type: "success" | "info" | "error";
    message: string;
  } | null>(null);
  const [isResetModalOpen, setIsResetModalOpen] = useState(false);
  const [isReceiptPreviewOpen, setIsReceiptPreviewOpen] = useState(false);
  const { selectedCountry, setCountryLanguage, allCountries } = useLanguage();
  const [isLanguageModalOpen, setIsLanguageModalOpen] = useState(false);

  useEffect(() => {
    if (!isResetModalOpen && !isReceiptPreviewOpen && !isLanguageModalOpen)
      return;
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
  }, [isResetModalOpen, isReceiptPreviewOpen, isLanguageModalOpen]);
  const [tabLangSearch, setTabLangSearch] = useState("");
  const [isTabLangSearchFocused, setIsTabLangSearchFocused] = useState(false);
  const toastTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  const tabFilteredLanguages = useMemo(() => {
    // Drop Khmer language in setting
    const nonKhmerCountries = allCountries.filter(
      (c) => !c.code.toLowerCase().startsWith("km") && c.language.toLowerCase() !== "khmer"
    );
    const q = tabLangSearch.trim().toLowerCase();
    if (!q) {
      const suggestions = ["en-US", "zh-CN", "ja-JP", "fr-FR", "th-TH", "ko-KR", "vi-VN", "es-ES"];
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
  }, [allCountries, tabLangSearch]);

  // Load stored settings on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem(SETTINGS_STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        setSettings({ ...DEFAULT_SETTINGS, ...parsed });
        setSavedSettings({ ...DEFAULT_SETTINGS, ...parsed });
      }
    } catch {
      // ignore
    }
  }, []);

  const triggerToast = (
    message: string,
    type: "success" | "info" | "error" = "success"
  ) => {
    if (toastTimeoutRef.current) clearTimeout(toastTimeoutRef.current);
    setShowToast({ message, type });
    toastTimeoutRef.current = setTimeout(() => {
      setShowToast(null);
    }, 3500);
  };

  const hasUnsavedChanges =
    JSON.stringify(settings) !== JSON.stringify(savedSettings);

  const handleSaveSettings = () => {
    setIsSaving(true);
    setTimeout(() => {
      try {
        localStorage.setItem(SETTINGS_STORAGE_KEY, JSON.stringify(settings));
        setSavedSettings(settings);
        setIsSaving(false);
        triggerToast("Restaurant settings saved successfully!", "success");
      } catch {
        setIsSaving(false);
        triggerToast("Failed to save settings to storage.", "error");
      }
    }, 400);
  };

  const handleDiscardChanges = () => {
    setSettings(savedSettings);
    triggerToast("Unsaved changes discarded.", "info");
  };

  const handleRestoreDefaults = () => {
    setSettings(DEFAULT_SETTINGS);
    try {
      localStorage.setItem(
        SETTINGS_STORAGE_KEY,
        JSON.stringify(DEFAULT_SETTINGS)
      );
      setSavedSettings(DEFAULT_SETTINGS);
    } catch {
      // ignore
    }
    setIsResetModalOpen(false);
    triggerToast("Factory defaults restored successfully!", "success");
  };

  const handleExportJson = (type: "settings" | "orders" | "dishes") => {
    let filename = "tastybyte_settings.json";
    let dataStr = "";

    if (type === "settings") {
      filename = `tastybyte_settings_${new Date().toISOString().slice(0, 10)}.json`;
      dataStr = JSON.stringify(settings, null, 2);
    } else if (type === "orders") {
      filename = `tastybyte_orders_export_${new Date().toISOString().slice(0, 10)}.json`;
      try {
        const storedOrders = localStorage.getItem("tastybyte_orders_v1");
        dataStr = storedOrders || "[]";
      } catch {
        dataStr = "[]";
      }
    } else if (type === "dishes") {
      filename = `tastybyte_dishes_catalog_${new Date().toISOString().slice(0, 10)}.json`;
      try {
        const storedDishes = localStorage.getItem("tastybyte_admin_dishes_v1");
        dataStr = storedDishes || "[]";
      } catch {
        dataStr = "[]";
      }
    }

    const blob = new Blob([dataStr], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    triggerToast(`Exported ${filename} successfully!`, "success");
  };

  const daysOfWeek = [
    { id: "Mon", label: "Mon" },
    { id: "Tue", label: "Tue" },
    { id: "Wed", label: "Wed" },
    { id: "Thu", label: "Thu" },
    { id: "Fri", label: "Fri" },
    { id: "Sat", label: "Sat" },
    { id: "Sun", label: "Sun" },
  ];

  const toggleDay = (dayId: string) => {
    const current = settings.openDays || [];
    if (current.includes(dayId)) {
      setSettings({
        ...settings,
        openDays: current.filter((d) => d !== dayId),
      });
    } else {
      setSettings({
        ...settings,
        openDays: [...current, dayId],
      });
    }
  };

  const navItems = [
    {
      id: "general" as SettingsSection,
      label: "Restaurant Profile",
      icon: Store,
      badge: settings.currency,
      badgeColor: "bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300",
    },
    {
      id: "hours" as SettingsSection,
      label: "Opening Hours",
      icon: Clock,
      badge: settings.isStoreOpen ? "Open" : "Closed",
      badgeColor: settings.isStoreOpen
        ? "bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300"
        : "bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300",
    },
    {
      id: "payments" as SettingsSection,
      label: "Payment Gateways",
      icon: CreditCard,
      badge: settings.sandboxMode ? "Sandbox" : "Live",
      badgeColor: settings.sandboxMode
        ? "bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300"
        : "bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300",
    },
    {
      id: "delivery" as SettingsSection,
      label: "Delivery Zones & Fees",
      icon: Truck,
      badge: `${settings.currencySymbol}${settings.standardDeliveryFee.toFixed(2)}`,
      badgeColor: "bg-purple-100 text-purple-800 dark:bg-purple-950 dark:text-purple-300",
    },
    {
      id: "taxes" as SettingsSection,
      label: "Taxes & Service",
      icon: DollarSign,
      badge: `${settings.taxRatePercent}% VAT`,
      badgeColor: "bg-blue-100 text-blue-800 dark:bg-blue-950 dark:text-blue-300",
    },
    {
      id: "notifications" as SettingsSection,
      label: "Notifications & Alerts",
      icon: Bell,
      badge: settings.soundAlertsEnabled ? "Audio On" : "Muted",
      badgeColor: settings.soundAlertsEnabled
        ? "bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300"
        : "bg-gray-100 text-gray-800 dark:bg-slate-800 dark:text-slate-300",
    },
    {
      id: "appearance" as SettingsSection,
      label: "Theme & Master UI",
      icon: theme === "dark" ? Moon : Sun,
      badge: theme === "dark" ? "Dark Mode" : "Light Mode",
      badgeColor:
        theme === "dark"
          ? "bg-slate-800 text-slate-200 border border-slate-700"
          : "bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300",
    },
    {
      id: "language" as SettingsSection,
      label: "Language & Region",
      icon: Globe,
      badge: selectedCountry?.language || "English",
      badgeColor: "bg-cyan-100 text-cyan-800 dark:bg-cyan-950 dark:text-cyan-300",
    },
    {
      id: "branches" as SettingsSection,
      label: "Branches & Outlets",
      icon: Building,
      badge: `${settings.branches?.length || 3} Outlets`,
      badgeColor: "bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300",
    },
    {
      id: "kitchen" as SettingsSection,
      label: "Kitchen Line Operations",
      icon: ChefHat,
      badge: settings.autoAcceptOrders ? "Auto" : "Manual",
      badgeColor: "bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300",
    },
    {
      id: "security" as SettingsSection,
      label: "Security & Access Tools",
      icon: ShieldCheck,
      badge: settings.maintenanceMode ? "Maintenance" : "Secure",
      badgeColor: settings.maintenanceMode
        ? "bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300"
        : "bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300",
    },
  ];

  const isOwner =
    userRole.toLowerCase().includes("owner") ||
    userRole.toLowerCase().includes("super admin");

  if (!isOwner) {
    return (
      <div className="space-y-6 animate-fadeIn pb-20">
        <div className="bg-white dark:bg-slate-900 rounded-3xl p-8 sm:p-12 border border-rose-100 dark:border-rose-950/60 shadow-xl text-center max-w-2xl mx-auto space-y-6">
          <div className="w-20 h-20 rounded-3xl bg-rose-50 dark:bg-rose-950/40 text-rose-600 dark:text-rose-400 border border-rose-200 dark:border-rose-800 flex items-center justify-center mx-auto shadow-sm">
            <ShieldAlert className="w-10 h-10" />
          </div>
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300 text-xs font-bold uppercase tracking-wider">
              Owner Authorization Required
            </div>
            <h2 className="text-2xl font-black text-gray-900 dark:text-white">
              Access Restricted to Restaurant Owner
            </h2>
            <p className="text-sm text-gray-600 dark:text-slate-300 leading-relaxed">
              System Settings are strictly restricted to the Restaurant Owner (<strong>👑 Owner / Super Admin</strong>).
              Your current account role is <span className="font-semibold text-rose-600 dark:text-rose-400">&quot;{userRole}&quot;</span> which does not have permission to modify restaurant profile, operating hours, payment gateways, delivery zones, taxes, notifications, theme, or language.
            </p>
          </div>
          <div className="p-5 rounded-2xl bg-gray-50 dark:bg-slate-800/60 border border-gray-200 dark:border-slate-700 text-xs text-gray-600 dark:text-slate-300 text-left space-y-2">
            <div className="font-bold text-gray-800 dark:text-white flex items-center gap-2">
              <Lock className="w-4 h-4 text-rose-500" />
              <span>Owner Protected Scope (8 Core Areas):</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-gray-500 dark:text-slate-400 text-[11px]">
              <div>• Restaurant Profile &amp; Information</div>
              <div>• Operating Hours &amp; Schedule</div>
              <div>• Payment Gateways &amp; POS</div>
              <div>• Delivery Zones &amp; Delivery Fees</div>
              <div>• Taxes &amp; Service Charges</div>
              <div>• Notifications &amp; Sound Alerts</div>
              <div>• Theme (Light / Dark Mode)</div>
              <div>• Language &amp; Regional Localization</div>
            </div>
          </div>
          {onNavigateTab && (
            <button
              onClick={() => onNavigateTab("dashboard")}
              className="px-6 py-2.5 rounded-xl bg-slate-900 dark:bg-emerald-600 hover:bg-slate-800 text-white text-xs font-bold transition-all shadow-md cursor-pointer"
            >
              Back to Dashboard
            </button>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 pb-20 relative">
      {/* Toast Notification */}
      {showToast && (
        <div className="fixed top-20 right-4 sm:right-8 z-50 flex items-center gap-2.5 px-4 py-3 rounded-2xl bg-slate-900 text-white text-xs shadow-2xl border border-slate-700 animate-modalPop">
          {showToast.type === "success" && (
            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
          )}
          {showToast.type === "info" && (
            <Info className="w-4 h-4 text-blue-400 shrink-0" />
          )}
          {showToast.type === "error" && (
            <AlertTriangle className="w-4 h-4 text-rose-400 shrink-0" />
          )}
          <span className="font-medium">{showToast.message}</span>
        </div>
      )}

      {/* Hero Header Card */}
      <div className="bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 rounded-3xl p-6 sm:p-8 text-white shadow-xl relative overflow-hidden border border-slate-800">
        <div className="absolute right-0 top-0 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute right-1/3 bottom-0 w-64 h-64 bg-teal-500/10 rounded-full blur-2xl pointer-events-none" />

        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-[11px] font-bold tracking-wide uppercase border border-emerald-500/30">
                Operations Terminal
              </span>
              <span className="px-2.5 py-1 rounded-full bg-purple-500/20 text-purple-300 text-[11px] font-bold tracking-wide uppercase border border-purple-500/30 flex items-center gap-1">
                <span>👑</span>
                <span>Role: Owner</span>
              </span>
              <span className="text-slate-400 text-xs">
                Admin: <strong className="text-white">{adminEmail}</strong> (
                {userRole})
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight flex items-center gap-3">
              <span>Restaurant &amp; System Settings</span>
              <Sliders className="w-6 h-6 text-emerald-400" />
            </h1>
            <p className="text-xs sm:text-sm text-slate-300 max-w-2xl leading-relaxed">
              Configure restaurant opening status, kitchen ticket dispatch, POS
              sound alerts, delivery pricing, payment gateways, and executive
              data export.
            </p>
          </div>

          {/* Quick Action Buttons */}
          <div className="flex flex-wrap items-center gap-2.5">
            <button
              onClick={() => playPOSChime(settings.soundAlertVolume)}
              className="px-3.5 py-2.5 rounded-xl bg-slate-800/80 hover:bg-slate-700 text-slate-200 hover:text-white text-xs font-semibold border border-slate-700 transition-all flex items-center gap-2 cursor-pointer shadow-sm"
              title="Test Web Audio POS chime"
            >
              <Volume2 className="w-4 h-4 text-emerald-400" />
              <span>Test Audio POS Chime</span>
            </button>

            <button
              onClick={handleSaveSettings}
              disabled={isSaving}
              className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-500 hover:from-emerald-500 hover:to-teal-400 text-white text-xs font-bold shadow-lg shadow-emerald-950/40 transition-all flex items-center gap-2 cursor-pointer disabled:opacity-50"
            >
              {isSaving ? (
                <RefreshCw className="w-4 h-4 animate-spin text-white" />
              ) : (
                <Save className="w-4 h-4 text-white" />
              )}
              <span>{isSaving ? "Saving..." : "Save All Changes"}</span>
            </button>
          </div>
        </div>

        {/* Live Operational Quick Bar */}
        <div className="mt-6 pt-5 border-t border-slate-800/80 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {/* Quick 1: Store Open / Closed Switch */}
          <div className="p-3 rounded-2xl bg-slate-950/60 border border-slate-800 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div
                className={`w-8 h-8 rounded-xl flex items-center justify-center ${
                  settings.isStoreOpen
                    ? "bg-emerald-500/20 text-emerald-400"
                    : "bg-rose-500/20 text-rose-400"
                }`}
              >
                <Power className="w-4 h-4" />
              </div>
              <div>
                <div className="text-[11px] font-bold text-white">
                  Store Status
                </div>
                <div className="text-[10px] text-slate-400">
                  {settings.isStoreOpen
                    ? "Live accepting orders"
                    : "Ordering paused"}
                </div>
              </div>
            </div>
            <button
              onClick={() =>
                setSettings({ ...settings, isStoreOpen: !settings.isStoreOpen })
              }
              className={`px-2.5 py-1 rounded-lg text-[10px] font-bold transition-all cursor-pointer ${
                settings.isStoreOpen
                  ? "bg-emerald-600 text-white hover:bg-emerald-500"
                  : "bg-rose-600 text-white hover:bg-rose-500"
              }`}
            >
              {settings.isStoreOpen ? "Open" : "Closed"}
            </button>
          </div>

          {/* Quick 2: Kitchen Auto Accept */}
          <div className="p-3 rounded-2xl bg-slate-950/60 border border-slate-800 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-blue-500/20 text-blue-400 flex items-center justify-center">
                <ChefHat className="w-4 h-4" />
              </div>
              <div>
                <div className="text-[11px] font-bold text-white">
                  Order Dispatch
                </div>
                <div className="text-[10px] text-slate-400">
                  {settings.autoAcceptOrders
                    ? "Auto accept to kitchen"
                    : "Manual dispatch"}
                </div>
              </div>
            </div>
            <button
              onClick={() =>
                setSettings({
                  ...settings,
                  autoAcceptOrders: !settings.autoAcceptOrders,
                })
              }
              className="px-2.5 py-1 rounded-lg text-[10px] font-bold bg-slate-800 text-slate-200 hover:bg-slate-700 cursor-pointer"
            >
              {settings.autoAcceptOrders ? "Auto" : "Manual"}
            </button>
          </div>

          {/* Quick 3: Currency & Tax */}
          <div className="p-3 rounded-2xl bg-slate-950/60 border border-slate-800 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-purple-500/20 text-purple-400 flex items-center justify-center">
                <DollarSign className="w-4 h-4" />
              </div>
              <div>
                <div className="text-[11px] font-bold text-white">
                  Currency &amp; Tax
                </div>
                <div className="text-[10px] text-slate-400">
                  {settings.currency} ({settings.currencySymbol}) ·{" "}
                  {settings.taxRatePercent}% VAT
                </div>
              </div>
            </div>
            <span className="text-[11px] font-bold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-md">
              {settings.currencySymbol}
            </span>
          </div>

          {/* Quick 4: Sound Chime Status */}
          <div className="p-3 rounded-2xl bg-slate-950/60 border border-slate-800 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div
                className={`w-8 h-8 rounded-xl flex items-center justify-center ${
                  settings.soundAlertsEnabled
                    ? "bg-amber-500/20 text-amber-400"
                    : "bg-slate-800 text-slate-500"
                }`}
              >
                {settings.soundAlertsEnabled ? (
                  <Volume2 className="w-4 h-4" />
                ) : (
                  <VolumeX className="w-4 h-4" />
                )}
              </div>
              <div>
                <div className="text-[11px] font-bold text-white">
                  Audio Chimes
                </div>
                <div className="text-[10px] text-slate-400">
                  {settings.soundAlertsEnabled
                    ? `${settings.soundAlertVolume} Volume`
                    : "Muted"}
                </div>
              </div>
            </div>
            <button
              onClick={() =>
                setSettings({
                  ...settings,
                  soundAlertsEnabled: !settings.soundAlertsEnabled,
                })
              }
              className={`px-2.5 py-1 rounded-lg text-[10px] font-bold cursor-pointer ${
                settings.soundAlertsEnabled
                  ? "bg-amber-500/20 text-amber-300 hover:bg-amber-500/30"
                  : "bg-slate-800 text-slate-400"
              }`}
            >
              {settings.soundAlertsEnabled ? "Enabled" : "Muted"}
            </button>
          </div>
        </div>
      </div>

      {/* Unsaved Changes Banner */}
      {hasUnsavedChanges && (
        <div className="sticky top-20 z-20 bg-amber-500 text-slate-950 px-4 sm:px-6 py-3 rounded-2xl shadow-xl flex flex-col sm:flex-row items-center justify-between gap-3 animate-modalPop font-semibold text-xs border border-amber-400">
          <div className="flex items-center gap-2.5">
            <AlertTriangle className="w-4 h-4 text-slate-950 shrink-0" />
            <span>
              You have unsaved configuration changes. Remember to save to update
              terminal operations.
            </span>
          </div>
          <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
            <button
              onClick={handleDiscardChanges}
              className="px-3 py-1.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-900 text-xs font-bold transition-all cursor-pointer"
            >
              Discard
            </button>
            <button
              onClick={handleSaveSettings}
              className="px-4 py-1.5 rounded-xl bg-slate-950 hover:bg-slate-900 text-white text-xs font-bold shadow-md transition-all cursor-pointer flex items-center gap-1.5"
            >
              <Save className="w-3.5 h-3.5 text-emerald-400" />
              <span>Save Changes</span>
            </button>
          </div>
        </div>
      )}

      {/* Main Grid: Sidebar Subnavigation & Form Panels */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Navigation Sidebar */}
        <div className="lg:col-span-3 space-y-2">
          <div className="bg-white rounded-2xl p-2 border border-gray-100 shadow-xs space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveSection(item.id)}
                  className={`w-full flex items-center justify-between px-3.5 py-3 rounded-xl text-xs font-semibold transition-all cursor-pointer text-left ${
                    isActive
                      ? "bg-emerald-50 text-emerald-900 border border-emerald-200/80 shadow-2xs"
                      : "text-gray-600 hover:text-gray-900 hover:bg-gray-50 border border-transparent"
                  }`}
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div
                      className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 ${
                        isActive
                          ? "bg-emerald-600 text-white"
                          : "bg-gray-100 text-gray-500"
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                    </div>
                    <span className="truncate">{item.label}</span>
                  </div>
                  <span
                    className={`text-[10px] font-black uppercase px-2 py-0.5 rounded-md ${item.badgeColor}`}
                  >
                    {item.badge}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Quick Helper Box */}
          <div className="bg-emerald-50/80 rounded-2xl p-4 border border-emerald-200/80 text-emerald-950 space-y-2">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-emerald-600" />
              <span className="text-xs font-bold text-emerald-900">
                TastyByte Terminal
              </span>
            </div>
            <p className="text-[11px] text-emerald-800 leading-relaxed">
              Modifications saved here take effect immediately across all
              kitchen dispatch stations, orders tracking, and billing
              calculators.
            </p>
            <div className="pt-2 border-t border-emerald-200/60 flex items-center justify-between text-[11px]">
              <span className="text-emerald-700">Storage Version</span>
              <span className="font-mono font-bold text-emerald-900">
                v1.2.0-POS
              </span>
            </div>
          </div>
        </div>

        {/* Content Panel Area */}
        <div className="lg:col-span-9 space-y-6">
          {/* ══════════ SECTION 1: GENERAL & PROFILE ══════════ */}
          {activeSection === "general" && (
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-gray-100 shadow-xs space-y-6 animate-fadeIn">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-gray-100">
                <div>
                  <h2 className="text-lg font-bold text-gray-900 flex items-center gap-2">
                    <Store className="w-5 h-5 text-emerald-600" />
                    <span>Restaurant Identity &amp; Storefront Profile</span>
                  </h2>
                  <p className="text-xs text-gray-500 mt-1">
                    Manage the public brand name, operating schedule, contact
                    channels, and address.
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-semibold text-gray-500">
                    Store Live Status:
                  </span>
                  <button
                    onClick={() =>
                      setSettings({
                        ...settings,
                        isStoreOpen: !settings.isStoreOpen,
                      })
                    }
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer ${
                      settings.isStoreOpen
                        ? "bg-emerald-600 hover:bg-emerald-700 text-white shadow-xs"
                        : "bg-rose-600 hover:bg-rose-700 text-white shadow-xs"
                    }`}
                  >
                    <Power className="w-3.5 h-3.5" />
                    <span>
                      {settings.isStoreOpen ? "Open for Orders" : "Store Closed"}
                    </span>
                  </button>
                </div>
              </div>

              {/* Theme & Visual Lighting Selection */}
              <ThemeSelectorCard
                theme={theme}
                setTheme={setTheme}
                triggerToast={triggerToast}
              />

              {/* Form Fields */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-gray-700">
                    Restaurant Display Name
                  </label>
                  <input
                    type="text"
                    value={settings.restaurantName}
                    onChange={(e) =>
                      setSettings({
                        ...settings,
                        restaurantName: e.target.value,
                      })
                    }
                    className="w-full px-3.5 py-2.5 bg-gray-50 text-xs text-gray-800 rounded-xl border border-gray-200 focus:bg-white focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 outline-none transition-all"
                    placeholder="e.g. TastyByte Restaurant"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-gray-700">
                    Tagline / Slogan
                  </label>
                  <input
                    type="text"
                    value={settings.tagline}
                    onChange={(e) =>
                      setSettings({ ...settings, tagline: e.target.value })
                    }
                    className="w-full px-3.5 py-2.5 bg-gray-50 text-xs text-gray-800 rounded-xl border border-gray-200 focus:bg-white focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 outline-none transition-all"
                    placeholder="e.g. Fresh Artisan Food & Woodfire Pizzas"
                  />
                </div>

                {/* Tax ID & Business Registration */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-gray-700 flex items-center justify-between">
                    <span>Tax ID / VAT Registration Number</span>
                    <span className="text-[10px] text-emerald-600 font-semibold bg-emerald-50 px-2 py-0.5 rounded-full">
                      Official Tax ID
                    </span>
                  </label>
                  <input
                    type="text"
                    value={settings.taxId || ""}
                    onChange={(e) =>
                      setSettings({ ...settings, taxId: e.target.value })
                    }
                    className="w-full px-3.5 py-2.5 bg-gray-50 text-xs font-mono text-gray-800 rounded-xl border border-gray-200 focus:bg-white focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 outline-none transition-all font-bold"
                    placeholder="e.g. VAT-KH-2024-889900"
                  />
                </div>

                {/* System Language, Country & Operating Currency */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <label className="text-xs font-bold text-gray-700 flex items-center gap-1.5">
                      <Globe className="w-3.5 h-3.5 text-emerald-600" />
                      <span>System Language &amp; Regional Currency</span>
                    </label>
                    <span className="text-[10px] text-emerald-600 font-bold bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200/60">
                      75 Countries
                    </span>
                  </div>

                  {/* Active Country Card with 1-Click Change */}
                  <div className="p-3 rounded-2xl bg-gradient-to-r from-emerald-50/80 via-teal-50/40 to-slate-50 border border-emerald-200/80 flex items-center justify-between gap-3 shadow-2xs">
                    <div className="flex items-center gap-3 min-w-0">
                      <span className="text-2xl leading-none select-none drop-shadow-xs shrink-0">
                        {selectedCountry.flag}
                      </span>
                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5">
                          <span className="text-xs font-black text-slate-900 truncate">
                            {selectedCountry.nativeName}
                          </span>
                          <span className="text-[10px] text-slate-500 font-medium truncate">
                            ({selectedCountry.language})
                          </span>
                        </div>
                        <div className="text-[10px] text-slate-500 truncate flex items-center gap-1.5 mt-0.5">
                          <span className="font-semibold text-slate-700">{selectedCountry.country}</span>
                          <span>·</span>
                          <span className="font-bold text-emerald-700">
                            {settings.currency} ({settings.currencySymbol})
                          </span>
                        </div>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => setIsLanguageModalOpen(true)}
                      className="px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-[11px] font-bold transition-all shadow-xs shrink-0 cursor-pointer flex items-center gap-1 active:scale-95"
                    >
                      <Globe className="w-3 h-3 text-emerald-400" />
                      <span>All Languages</span>
                    </button>
                  </div>

                  {/* Search Line: Admin types here to change any language */}
                  <div className="relative">
                    <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                    <input
                      type="text"
                      value={tabLangSearch}
                      onChange={(e) => setTabLangSearch(e.target.value)}
                      onFocus={() => setIsTabLangSearchFocused(true)}
                      placeholder="Search to change language (e.g. English, EUR, Japan)..."
                      className="w-full pl-8 pr-7 py-2 text-xs bg-gray-50 hover:bg-white focus:bg-white border border-gray-200 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 rounded-xl outline-none text-gray-800 placeholder:text-gray-400 transition-all font-medium"
                    />
                    {tabLangSearch && (
                      <button
                        type="button"
                        onClick={() => setTabLangSearch("")}
                        className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 p-0.5 rounded-full"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    )}
                  </div>

                  {/* Live Search Results */}
                  {isTabLangSearchFocused && (
                    <div className="max-h-48 overflow-y-auto rounded-xl border border-gray-200 bg-white shadow-xl divide-y divide-gray-100 no-scrollbar">
                      <div className="p-2 bg-gray-50 flex items-center justify-between text-[10px] text-gray-400 font-bold uppercase tracking-wider">
                        <span>{tabLangSearch ? "Matching Languages" : "Popular Languages"}</span>
                        <button
                          type="button"
                          onClick={() => setIsTabLangSearchFocused(false)}
                          className="text-gray-400 hover:text-gray-700 cursor-pointer text-[11px]"
                        >
                          close ✕
                        </button>
                      </div>
                      {tabFilteredLanguages.length === 0 ? (
                        <div className="py-3 text-center text-xs text-gray-400">
                          No matching languages found
                        </div>
                      ) : (
                        tabFilteredLanguages.map((c) => {
                          const isSelected = selectedCountry.code === c.code;
                          return (
                            <button
                              key={c.code}
                              type="button"
                              onClick={() => {
                                setCountryLanguage(c.code);
                                setSettings((prev) => ({
                                  ...prev,
                                  currency: c.currency,
                                  currencySymbol: c.currencySymbol,
                                }));
                                setTabLangSearch("");
                                setIsTabLangSearchFocused(false);
                                triggerToast(
                                  `Applied ${c.country} (${c.nativeName}) · Currency set to ${c.currency} (${c.currencySymbol})`,
                                  "success"
                                );
                              }}
                              className={`w-full px-3 py-2 text-left flex items-center justify-between text-xs transition-colors cursor-pointer ${
                                isSelected
                                  ? "bg-emerald-50 text-emerald-950 font-bold"
                                  : "hover:bg-gray-50 text-gray-700"
                              }`}
                            >
                              <div className="flex items-center gap-2.5 min-w-0">
                                <span className="text-lg leading-none select-none shrink-0">{c.flag}</span>
                                <div className="truncate min-w-0">
                                  <div className="font-bold text-gray-900 truncate">
                                    {c.nativeName} <span className="font-normal text-[10px] text-gray-400">({c.language})</span>
                                  </div>
                                  <div className="text-[10px] text-gray-500 truncate">
                                    {c.country} · {c.currency} ({c.currencySymbol})
                                  </div>
                                </div>
                              </div>
                              {isSelected ? (
                                <Check className="w-3.5 h-3.5 text-emerald-600 stroke-[3] shrink-0 ml-2" />
                              ) : (
                                <span className="text-[9px] px-1.5 py-0.5 rounded bg-gray-100 text-gray-500 font-medium shrink-0 ml-2">
                                  {c.region}
                                </span>
                              )}
                            </button>
                          );
                        })
                      )}
                    </div>
                  )}

                  {/* Fine-tune Currency Codes */}
                  <div className="grid grid-cols-2 gap-2 pt-1">
                    <div>
                      <span className="text-[10px] text-gray-500 font-medium block mb-1">Currency Code</span>
                      <input
                        type="text"
                        value={settings.currency}
                        onChange={(e) =>
                          setSettings({ ...settings, currency: e.target.value })
                        }
                        className="w-full px-3 py-2 bg-gray-50 text-xs font-bold text-gray-800 rounded-xl border border-gray-200 focus:bg-white focus:border-emerald-500 outline-none"
                        placeholder="USD"
                      />
                    </div>
                    <div>
                      <span className="text-[10px] text-gray-500 font-medium block mb-1">Currency Symbol</span>
                      <input
                        type="text"
                        value={settings.currencySymbol}
                        onChange={(e) =>
                          setSettings({
                            ...settings,
                            currencySymbol: e.target.value,
                          })
                        }
                        className="w-full px-3 py-2 bg-gray-50 text-xs font-bold text-gray-800 rounded-xl border border-gray-200 focus:bg-white focus:border-emerald-500 outline-none text-center"
                        placeholder="$"
                      />
                    </div>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-gray-700 flex items-center gap-1.5">
                    <Mail className="w-3.5 h-3.5 text-gray-400" />
                    <span>Customer Support Email</span>
                  </label>
                  <input
                    type="email"
                    value={settings.supportEmail}
                    onChange={(e) =>
                      setSettings({ ...settings, supportEmail: e.target.value })
                    }
                    className="w-full px-3.5 py-2.5 bg-gray-50 text-xs text-gray-800 rounded-xl border border-gray-200 focus:bg-white focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 outline-none transition-all"
                    placeholder="support@tastybyte.com"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-gray-700 flex items-center gap-1.5">
                    <Phone className="w-3.5 h-3.5 text-gray-400" />
                    <span>Order Hotline &amp; Phone</span>
                  </label>
                  <input
                    type="text"
                    value={settings.supportPhone}
                    onChange={(e) =>
                      setSettings({ ...settings, supportPhone: e.target.value })
                    }
                    className="w-full px-3.5 py-2.5 bg-gray-50 text-xs text-gray-800 rounded-xl border border-gray-200 focus:bg-white focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 outline-none transition-all"
                    placeholder="+855 12 888 999"
                  />
                </div>

                <div className="sm:col-span-2 space-y-1.5">
                  <label className="text-xs font-bold text-gray-700 flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-gray-400" />
                    <span>Physical Kitchen &amp; Headquarters Address</span>
                  </label>
                  <input
                    type="text"
                    value={settings.address}
                    onChange={(e) =>
                      setSettings({ ...settings, address: e.target.value })
                    }
                    className="w-full px-3.5 py-2.5 bg-gray-50 text-xs text-gray-800 rounded-xl border border-gray-200 focus:bg-white focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 outline-none transition-all"
                    placeholder="Address street, city, country"
                  />
                </div>
              </div>

            </div>
          )}

          {/* ══════════ SECTION: OPENING HOURS ══════════ */}
          {activeSection === "hours" && (
            <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-8 border border-gray-100 dark:border-slate-800 shadow-xs space-y-6 animate-fadeIn">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-gray-100 dark:border-slate-800">
                <div>
                  <h2 className="text-lg font-bold text-gray-900 dark:text-white flex items-center gap-2">
                    <Clock className="w-5 h-5 text-emerald-600" />
                    <span>Opening Hours &amp; Operating Schedule</span>
                  </h2>
                  <p className="text-xs text-gray-500 dark:text-slate-400 mt-1">
                    Control live store ordering availability, daily opening and closing hours, weekly schedule, and customer emergency notices.
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1.5 ${
                      settings.isStoreOpen
                        ? "bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300"
                        : "bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300"
                    }`}
                  >
                    <span
                      className={`w-2 h-2 rounded-full ${
                        settings.isStoreOpen ? "bg-emerald-500 animate-pulse" : "bg-rose-500"
                      }`}
                    />
                    {settings.isStoreOpen ? "Open for Orders" : "Store Closed"}
                  </span>
                </div>
              </div>

              {/* Master Live Store Status Toggle Card */}
              <div className="p-5 rounded-2xl bg-gradient-to-r from-slate-50 to-emerald-50/30 dark:from-slate-800/40 dark:to-emerald-950/20 border border-emerald-100 dark:border-emerald-900/40 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-center gap-3.5">
                  <div
                    className={`w-12 h-12 rounded-2xl flex items-center justify-center ${
                      settings.isStoreOpen
                        ? "bg-emerald-600 text-white shadow-md shadow-emerald-600/30"
                        : "bg-rose-600 text-white shadow-md shadow-rose-600/30"
                    }`}
                  >
                    <Store className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-gray-900 dark:text-white">
                      Live Storefront Ordering Status
                    </h3>
                    <p className="text-xs text-gray-500 dark:text-slate-400">
                      {settings.isStoreOpen
                        ? "Store is currently accepting online orders and POS tickets."
                        : "Ordering is currently paused. Customers see a 'Store Closed' notice."}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    const nextVal = !settings.isStoreOpen;
                    setSettings({ ...settings, isStoreOpen: nextVal });
                    triggerToast(
                      nextVal ? "Store Opened for Orders" : "Store Paused / Closed",
                      nextVal ? "success" : "info"
                    );
                  }}
                  className={`px-5 py-2.5 rounded-xl font-bold text-xs cursor-pointer transition-all shadow-sm flex items-center gap-2 ${
                    settings.isStoreOpen
                      ? "bg-emerald-600 hover:bg-emerald-700 text-white"
                      : "bg-rose-600 hover:bg-rose-700 text-white"
                  }`}
                >
                  <Power className="w-4 h-4" />
                  <span>{settings.isStoreOpen ? "Close Store Now" : "Open Store Now"}</span>
                </button>
              </div>

              {/* Standard Hours & Timezone */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-gray-700 dark:text-slate-300 flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-emerald-600" />
                    <span>Daily Opening Time</span>
                  </label>
                  <input
                    type="time"
                    value={settings.openingTime}
                    onChange={(e) =>
                      setSettings({ ...settings, openingTime: e.target.value })
                    }
                    className="w-full px-3.5 py-2.5 bg-gray-50 dark:bg-slate-800 text-xs font-mono text-gray-800 dark:text-white rounded-xl border border-gray-200 dark:border-slate-700 focus:bg-white focus:border-emerald-500 outline-none"
                  />
                  <p className="text-[10px] text-gray-400">Standard: 08:00 AM</p>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-gray-700 dark:text-slate-300 flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-rose-500" />
                    <span>Daily Closing Time</span>
                  </label>
                  <input
                    type="time"
                    value={settings.closingTime}
                    onChange={(e) =>
                      setSettings({ ...settings, closingTime: e.target.value })
                    }
                    className="w-full px-3.5 py-2.5 bg-gray-50 dark:bg-slate-800 text-xs font-mono text-gray-800 dark:text-white rounded-xl border border-gray-200 dark:border-slate-700 focus:bg-white focus:border-emerald-500 outline-none"
                  />
                  <p className="text-[10px] text-gray-400">Standard: 22:30 PM</p>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-gray-700 dark:text-slate-300 flex items-center gap-1.5">
                    <Globe className="w-3.5 h-3.5 text-blue-500" />
                    <span>Operating Timezone</span>
                  </label>
                  <select
                    value={settings.timezone}
                    onChange={(e) =>
                      setSettings({ ...settings, timezone: e.target.value })
                    }
                    className="w-full px-3.5 py-2.5 bg-gray-50 dark:bg-slate-800 text-xs text-gray-800 dark:text-white rounded-xl border border-gray-200 dark:border-slate-700 focus:bg-white focus:border-emerald-500 outline-none"
                  >
                    <option value="Asia/Phnom_Penh (UTC+7)">Asia/Phnom_Penh (UTC+7)</option>
                    <option value="Asia/Bangkok (UTC+7)">Asia/Bangkok (UTC+7)</option>
                    <option value="Asia/Singapore (UTC+8)">Asia/Singapore (UTC+8)</option>
                    <option value="Asia/Tokyo (UTC+9)">Asia/Tokyo (UTC+9)</option>
                    <option value="UTC">UTC (Universal)</option>
                    <option value="America/New_York (EST)">America/New_York (EST)</option>
                  </select>
                  <p className="text-[10px] text-gray-400">Aligned with Bakong settlement</p>
                </div>
              </div>

              {/* Operating Days Multi-Select */}
              <div className="p-4 rounded-2xl bg-gray-50 dark:bg-slate-800/40 border border-gray-200 dark:border-slate-700 space-y-3">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <label className="text-xs font-bold text-gray-800 dark:text-white flex items-center gap-1.5">
                    <Calendar className="w-4 h-4 text-emerald-600" />
                    <span>Weekly Operating Days</span>
                  </label>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        setSettings({
                          ...settings,
                          openDays: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
                        })
                      }
                      className="px-2.5 py-1 text-[11px] font-bold text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/60 rounded-lg hover:bg-emerald-100 transition-colors cursor-pointer"
                    >
                      Select All 7 Days
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setSettings({
                          ...settings,
                          openDays: ["Mon", "Tue", "Wed", "Thu", "Fri"],
                        })
                      }
                      className="px-2.5 py-1 text-[11px] font-semibold text-gray-600 dark:text-slate-300 bg-white dark:bg-slate-700 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer"
                    >
                      Weekdays Only
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-7 gap-2">
                  {daysOfWeek.map((day) => {
                    const isSelected = settings.openDays?.includes(day.id);
                    return (
                      <button
                        key={day.id}
                        type="button"
                        onClick={() => toggleDay(day.id)}
                        className={`p-3 rounded-xl text-center border transition-all cursor-pointer ${
                          isSelected
                            ? "bg-emerald-600 text-white border-emerald-600 shadow-xs font-bold"
                            : "bg-white dark:bg-slate-800 text-gray-600 dark:text-slate-400 border-gray-200 dark:border-slate-700 hover:border-emerald-300 font-medium"
                        }`}
                      >
                        <div className="text-xs">{day.label}</div>
                        <div className="text-[10px] opacity-80 mt-0.5">
                          {isSelected ? "Open" : "Closed"}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Emergency Banner Notice */}
              <div className="space-y-2 p-4 rounded-2xl bg-amber-50/60 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-900/40">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-bold text-amber-900 dark:text-amber-300 flex items-center gap-1.5">
                    <AlertTriangle className="w-4 h-4 text-amber-600" />
                    <span>Emergency Store Notice Banner</span>
                  </label>
                  <span className="text-[10px] text-amber-700 dark:text-amber-400 font-medium">
                    Displayed prominently on customer storefront
                  </span>
                </div>
                <input
                  type="text"
                  value={settings.emergencyNotice}
                  onChange={(e) =>
                    setSettings({ ...settings, emergencyNotice: e.target.value })
                  }
                  className="w-full px-3.5 py-2.5 bg-white dark:bg-slate-800 text-xs text-gray-800 dark:text-white rounded-xl border border-amber-200 dark:border-amber-800 focus:border-amber-500 outline-none"
                  placeholder="e.g. Woodfire oven maintenance in progress. Online orders resume at 4:00 PM."
                />
                {settings.emergencyNotice && (
                  <div className="p-2.5 rounded-xl bg-amber-100/70 dark:bg-amber-900/40 text-amber-900 dark:text-amber-200 text-xs flex items-center gap-2">
                    <span className="font-bold text-[10px] uppercase px-1.5 py-0.5 rounded-md bg-amber-600 text-white">
                      Live Preview
                    </span>
                    <span className="truncate">{settings.emergencyNotice}</span>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* ══════════ SECTION: THEME & LIGHTING (WHITE / DARK) ══════════ */}
          {activeSection === "appearance" && (
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-gray-100 shadow-xs space-y-6 animate-fadeIn">
              <div className="pb-5 border-b border-gray-100">
                <h2 className="text-lg font-bold text-gray-900 flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-emerald-600" />
                  <span>Theme &amp; Terminal Lighting</span>
                </h2>
                <p className="text-xs text-gray-500 mt-1">
                  Configure visual lighting preferences across the restaurant admin terminal. Preferences persist in your browser.
                </p>
              </div>

              <ThemeSelectorCard
                theme={theme}
                setTheme={setTheme}
                triggerToast={triggerToast}
              />

              {/* Theme Details Breakdown */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-4 rounded-2xl bg-gray-50 border border-gray-200 space-y-2">
                  <div className="flex items-center gap-2 font-bold text-xs text-gray-900">
                    <Sun className="w-4 h-4 text-amber-500" />
                    <span>White (Light) Specifications</span>
                  </div>
                  <ul className="text-[11px] text-gray-500 space-y-1 list-disc pl-4">
                    <li>Pure white surfaces with subtle slate-200 borders</li>
                    <li>Designed for bright dining rooms and POS stations</li>
                    <li>High contrast black &amp; slate typography</li>
                    <li>TastyByte emerald (#05a363) accents</li>
                  </ul>
                </div>

                <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 text-white space-y-2">
                  <div className="flex items-center gap-2 font-bold text-xs text-emerald-400">
                    <Moon className="w-4 h-4" />
                    <span>Dark Mode Specifications</span>
                  </div>
                  <ul className="text-[11px] text-slate-400 space-y-1 list-disc pl-4">
                    <li>Deep slate-950 and charcoal-900 backgrounds</li>
                    <li>Optimized for kitchen display systems (KDS) &amp; night shifts</li>
                    <li>Minimizes OLED battery consumption &amp; glare</li>
                    <li>Luminous emerald (#10b981) live status indicators</li>
                  </ul>
                </div>
              </div>
            </div>
          )}

          {/* ══════════ SECTION: LANGUAGE & REGIONAL ══════════ */}
          {activeSection === "language" && (
            <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-8 border border-gray-100 dark:border-slate-800 shadow-xs space-y-6 animate-fadeIn">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-gray-100 dark:border-slate-800">
                <div>
                  <h2 className="text-lg font-bold text-gray-900 dark:text-white flex items-center gap-2">
                    <Globe className="w-5 h-5 text-emerald-600" />
                    <span>Language &amp; Regional Localization</span>
                  </h2>
                  <p className="text-xs text-gray-500 dark:text-slate-400 mt-1">
                    Select the primary operating language for your admin console, POS order receipts, and customer storefront.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setIsLanguageModalOpen(true)}
                  className="px-3.5 py-2 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 hover:bg-emerald-100 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800 text-xs font-bold transition-all flex items-center gap-2 cursor-pointer shadow-xs shrink-0"
                >
                  <Globe className="w-4 h-4 text-emerald-600" />
                  <span>Browse All 200+ World Languages</span>
                </button>
              </div>

              {/* Active Language Status Banner */}
              <div className="p-4 rounded-2xl bg-gradient-to-r from-emerald-500/10 via-teal-500/10 to-cyan-500/10 border border-emerald-200 dark:border-emerald-900 flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-2xl bg-emerald-600 text-white flex items-center justify-center text-2xl shadow-md">
                    {selectedCountry.flag}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold text-gray-900 dark:text-white">
                        {selectedCountry.language}
                      </span>
                      <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 text-[10px] font-bold uppercase">
                        Current System Language
                      </span>
                    </div>
                    <p className="text-[11px] text-gray-500 dark:text-slate-400 mt-0.5">
                      Country: {selectedCountry.country} ({selectedCountry.code.toUpperCase()}) · Currency: {settings.currency} ({settings.currencySymbol})
                    </p>
                  </div>
                </div>
                <div className="text-right hidden sm:block">
                  <div className="text-xs font-mono font-bold text-gray-700 dark:text-slate-300">
                    1 USD = 0.92 EUR / 0.79 GBP
                  </div>
                  <div className="text-[10px] text-gray-400">Global FX Benchmark</div>
                </div>
              </div>

              {/* 8 Primary Language Selector Cards */}
              <div className="space-y-3">
                <label className="text-xs font-bold text-gray-800 dark:text-white block">
                  Featured Restaurant Languages
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                  {[
                    { code: "en-us", name: "English (US)", country: "United States", flag: "🇺🇸", native: "English", sub: "International Standard" },
                    { code: "es-es", name: "Español (Spanish)", country: "Spain", flag: "🇪🇸", native: "Español", sub: "European & Latin American Dining" },
                    { code: "zh-cn", name: "简体中文 (Chinese)", country: "China", flag: "🇨🇳", native: "中文", sub: "Mandarin Chinese" },
                    { code: "fr-fr", name: "Français (French)", country: "France", flag: "🇫🇷", native: "Français", sub: "French Cuisine & Gastronomy" },
                    { code: "th-th", name: "ภาษาไทย (Thai)", country: "Thailand", flag: "🇹🇭", native: "ไทย", sub: "Southeast Asia Regional" },
                    { code: "ja-jp", name: "日本語 (Japanese)", country: "Japan", flag: "🇯🇵", native: "日本語", sub: "Sushi & Ramen Menus" },
                    { code: "ko-kr", name: "한국어 (Korean)", country: "South Korea", flag: "🇰🇷", native: "한국어", sub: "Korean Dining & BBQ" },
                    { code: "vi-vn", name: "Tiếng Việt (Vietnamese)", country: "Vietnam", flag: "🇻🇳", native: "Tiếng Việt", sub: "Regional Partner" },
                  ].map((lang) => {
                    const isSelected = selectedCountry?.code?.toLowerCase() === lang.code.toLowerCase();
                    return (
                      <button
                        key={lang.code}
                        type="button"
                        onClick={() => {
                          const match = allCountries.find((c) => c.code.toLowerCase() === lang.code.toLowerCase());
                          if (match) {
                            setCountryLanguage(match.code);
                            triggerToast(`Language changed to ${lang.name}`, "success");
                          }
                        }}
                        className={`p-4 rounded-2xl border text-left transition-all cursor-pointer flex flex-col justify-between relative ${
                          isSelected
                            ? "bg-emerald-50/70 dark:bg-emerald-950/40 border-emerald-500 ring-2 ring-emerald-500/20 shadow-xs"
                            : "bg-white dark:bg-slate-800/60 border-gray-200 dark:border-slate-700 hover:border-emerald-300"
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-2xl">{lang.flag}</span>
                          {isSelected && (
                            <span className="w-5 h-5 rounded-full bg-emerald-600 text-white flex items-center justify-center text-[10px]">
                              ✓
                            </span>
                          )}
                        </div>
                        <div className="mt-2 space-y-0.5">
                          <div className="font-bold text-xs text-gray-900 dark:text-white">
                            {lang.name}
                          </div>
                          <div className="text-[11px] text-gray-500 dark:text-slate-400">
                            {lang.sub}
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Currency & Exchange Rate Section */}
              <div className="pt-4 border-t border-gray-100 dark:border-slate-800 grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-gray-700 dark:text-slate-300 flex items-center gap-1.5">
                    <DollarSign className="w-3.5 h-3.5 text-emerald-600" />
                    <span>Primary Menu Currency</span>
                  </label>
                  <select
                    value={settings.currency}
                    onChange={(e) => {
                      const curr = e.target.value;
                      const symb = curr === "EUR" ? "€" : curr === "GBP" ? "£" : curr === "SGD" ? "S$" : curr === "AUD" ? "A$" : "$";
                      setSettings({ ...settings, currency: curr, currencySymbol: symb });
                      triggerToast(`Currency set to ${curr} (${symb})`, "info");
                    }}
                    className="w-full px-3.5 py-2.5 bg-gray-50 dark:bg-slate-800 text-xs text-gray-800 dark:text-white rounded-xl border border-gray-200 dark:border-slate-700 focus:bg-white focus:border-emerald-500 outline-none font-bold"
                  >
                    <option value="USD">USD ($) - US Dollar</option>
                    <option value="EUR">EUR (€) - Euro</option>
                    <option value="GBP">GBP (£) - British Pound</option>
                    <option value="SGD">SGD (S$) - Singapore Dollar</option>
                    <option value="AUD">AUD (A$) - Australian Dollar</option>
                  </select>
                  <p className="text-[10px] text-gray-400">Used on POS receipts and customer bills</p>
                </div>

                <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-700 space-y-1">
                  <div className="text-xs font-bold text-gray-900 dark:text-white flex items-center justify-between">
                    <span>Multi-Currency &amp; FX Benchmark</span>
                    <span className="px-2 py-0.5 rounded-md bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 text-[10px] font-bold">
                      Live Rates
                    </span>
                  </div>
                  <div className="text-xl font-black text-emerald-600 font-mono pt-1">
                    1 USD = 0.92 EUR / 0.79 GBP
                  </div>
                  <p className="text-[10px] text-gray-400">
                    Dual currency POS receipts automatically compute real-time exchange rates for international guests.
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* ══════════ SECTION 2: KITCHEN & POS OPERATIONS ══════════ */}
          {activeSection === "kitchen" && (
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-gray-100 shadow-xs space-y-6 animate-fadeIn">
              <div className="pb-5 border-b border-gray-100">
                <h2 className="text-lg font-bold text-gray-900 flex items-center gap-2">
                  <ChefHat className="w-5 h-5 text-emerald-600" />
                  <span>Kitchen &amp; Order Dispatch Automation</span>
                </h2>
                <p className="text-xs text-gray-500 mt-1">
                  Tune kitchen ticket generation, dispatch rules, prep timing,
                  and live sound alerts.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {/* Auto Accept Switch */}
                <div className="p-4 rounded-2xl bg-gray-50 border border-gray-200/80 space-y-3">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="text-xs font-bold text-gray-900">
                        Auto-Accept Incoming Orders
                      </h4>
                      <p className="text-[11px] text-gray-500 mt-0.5">
                        Send approved customer orders straight to cook stations
                      </p>
                    </div>
                    <input
                      type="checkbox"
                      checked={settings.autoAcceptOrders}
                      onChange={(e) =>
                        setSettings({
                          ...settings,
                          autoAcceptOrders: e.target.checked,
                        })
                      }
                      className="w-4 h-4 accent-emerald-600 cursor-pointer"
                    />
                  </div>
                  <span
                    className={`inline-block text-[10px] font-bold px-2 py-0.5 rounded-md ${
                      settings.autoAcceptOrders
                        ? "bg-emerald-100 text-emerald-800"
                        : "bg-amber-100 text-amber-800"
                    }`}
                  >
                    {settings.autoAcceptOrders
                      ? "● Instant Dispatch Enabled"
                      : "● Requires Manual Review"}
                  </span>
                </div>

                {/* Kitchen Auto Print */}
                <div className="p-4 rounded-2xl bg-gray-50 border border-gray-200/80 space-y-3">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="text-xs font-bold text-gray-900">
                        Kitchen Ticket Auto-Print
                      </h4>
                      <p className="text-[11px] text-gray-500 mt-0.5">
                        Trigger thermal slip receipt upon order placement
                      </p>
                    </div>
                    <input
                      type="checkbox"
                      checked={settings.autoPrintKitchenTickets}
                      onChange={(e) =>
                        setSettings({
                          ...settings,
                          autoPrintKitchenTickets: e.target.checked,
                        })
                      }
                      className="w-4 h-4 accent-emerald-600 cursor-pointer"
                    />
                  </div>
                  <button
                    type="button"
                    onClick={() => setIsReceiptPreviewOpen(true)}
                    className="text-[11px] text-emerald-600 hover:text-emerald-700 font-bold flex items-center gap-1 cursor-pointer"
                  >
                    <Printer className="w-3 h-3" />
                    <span>Preview Kitchen Thermal Ticket</span>
                  </button>
                </div>

                {/* Estimated Prep Time */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-gray-700">
                    Default Preparation Window
                  </label>
                  <select
                    value={settings.estimatedPrepTime}
                    onChange={(e) =>
                      setSettings({
                        ...settings,
                        estimatedPrepTime: e.target.value,
                      })
                    }
                    className="w-full px-3.5 py-2.5 bg-gray-50 text-xs text-gray-800 rounded-xl border border-gray-200 focus:bg-white focus:border-emerald-500 outline-none"
                  >
                    <option value="10-15 min">10 - 15 min (Fast Casual)</option>
                    <option value="15-25 min">15 - 25 min (Standard)</option>
                    <option value="25-35 min">25 - 35 min (Gourmet / Peak)</option>
                    <option value="35-50 min">35 - 50 min (Large Catering)</option>
                  </select>
                </div>

                {/* Low Stock Alert Threshold */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-gray-700 flex items-center justify-between">
                    <span>Low Stock Warning Threshold</span>
                    <span className="text-[10px] text-gray-400 font-normal">
                      Units remaining
                    </span>
                  </label>
                  <input
                    type="number"
                    min="1"
                    max="50"
                    value={settings.lowStockAlertThreshold}
                    onChange={(e) =>
                      setSettings({
                        ...settings,
                        lowStockAlertThreshold: parseInt(e.target.value) || 5,
                      })
                    }
                    className="w-full px-3.5 py-2.5 bg-gray-50 text-xs font-mono text-gray-800 rounded-xl border border-gray-200 focus:bg-white focus:border-emerald-500 outline-none"
                  />
                </div>

                {/* Max Concurrent Orders */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-gray-700 flex items-center justify-between">
                    <span>Max Concurrent Active Orders</span>
                    <span className="text-[10px] text-gray-400 font-normal">
                      Capacity limit
                    </span>
                  </label>
                  <input
                    type="number"
                    min="5"
                    max="200"
                    value={settings.maxConcurrentOrders}
                    onChange={(e) =>
                      setSettings({
                        ...settings,
                        maxConcurrentOrders: parseInt(e.target.value) || 40,
                      })
                    }
                    className="w-full px-3.5 py-2.5 bg-gray-50 text-xs font-mono text-gray-800 rounded-xl border border-gray-200 focus:bg-white focus:border-emerald-500 outline-none"
                  />
                </div>

                {/* Sound Chimes Configuration */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-gray-700 flex items-center justify-between">
                    <span>POS Chime Volume</span>
                    <button
                      type="button"
                      onClick={() => playPOSChime(settings.soundAlertVolume)}
                      className="text-[10px] text-emerald-600 hover:text-emerald-700 font-bold flex items-center gap-1 cursor-pointer"
                    >
                      <Volume2 className="w-3 h-3" />
                      <span>Test Sound</span>
                    </button>
                  </label>
                  <div className="grid grid-cols-3 gap-2">
                    {(["Low", "Medium", "High"] as const).map((vol) => (
                      <button
                        key={vol}
                        type="button"
                        onClick={() => {
                          setSettings({ ...settings, soundAlertVolume: vol });
                          playPOSChime(vol);
                        }}
                        className={`py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                          settings.soundAlertVolume === vol
                            ? "bg-emerald-600 text-white shadow-xs"
                            : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                        }`}
                      >
                        {vol}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ══════════ SECTION 3: DELIVERY ZONES & DRIVER SETTINGS ══════════ */}
          {activeSection === "delivery" && (
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-gray-100 shadow-xs space-y-6 animate-fadeIn">
              <div className="pb-5 border-b border-gray-100">
                <h2 className="text-lg font-bold text-gray-900 flex items-center gap-2">
                  <Truck className="w-5 h-5 text-emerald-600" />
                  <span>Delivery Zones, Shipping Fees &amp; Driver Settings</span>
                </h2>
                <p className="text-xs text-gray-500 mt-1">
                  Configure multi-zone delivery radius, shipping rates, minimum cart amounts, and courier dispatch modes.
                </p>
              </div>

              {/* Standard Delivery & Radius */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-gray-700 flex items-center justify-between">
                    <span>Base Standard Delivery Fee</span>
                    <span className="text-[10px] text-gray-400 font-normal">
                      Default baseline
                    </span>
                  </label>
                  <div className="relative">
                    <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 text-xs font-bold">
                      {settings.currencySymbol}
                    </span>
                    <input
                      type="number"
                      step="0.5"
                      min="0"
                      value={settings.standardDeliveryFee}
                      onChange={(e) =>
                        setSettings({
                          ...settings,
                          standardDeliveryFee: parseFloat(e.target.value) || 0,
                        })
                      }
                      className="w-full pl-8 pr-3.5 py-2.5 bg-gray-50 text-xs font-mono text-gray-800 rounded-xl border border-gray-200 focus:bg-white focus:border-emerald-500 outline-none"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-gray-700 flex items-center justify-between">
                    <span>Free Delivery Threshold</span>
                    <span className="text-[10px] text-gray-400 font-normal">
                      Free shipping when above
                    </span>
                  </label>
                  <div className="relative">
                    <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 text-xs font-bold">
                      {settings.currencySymbol}
                    </span>
                    <input
                      type="number"
                      step="1"
                      min="0"
                      value={settings.freeDeliveryThreshold}
                      onChange={(e) =>
                        setSettings({
                          ...settings,
                          freeDeliveryThreshold:
                            parseFloat(e.target.value) || 0,
                        })
                      }
                      className="w-full pl-8 pr-3.5 py-2.5 bg-gray-50 text-xs font-mono text-gray-800 rounded-xl border border-gray-200 focus:bg-white focus:border-emerald-500 outline-none"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-gray-700 flex items-center justify-between">
                    <span>Maximum Delivery Radius</span>
                    <span className="text-[10px] text-gray-400 font-normal">
                      Coverage limit (km)
                    </span>
                  </label>
                  <input
                    type="number"
                    step="1"
                    min="1"
                    max="100"
                    value={settings.deliveryRadiusKm}
                    onChange={(e) =>
                      setSettings({
                        ...settings,
                        deliveryRadiusKm: parseInt(e.target.value) || 10,
                      })
                    }
                    className="w-full px-3.5 py-2.5 bg-gray-50 text-xs font-mono text-gray-800 rounded-xl border border-gray-200 focus:bg-white focus:border-emerald-500 outline-none"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-gray-700 flex items-center justify-between">
                    <span>Minimum Order Value for Delivery</span>
                    <span className="text-[10px] text-gray-400 font-normal">
                      Checkout minimum
                    </span>
                  </label>
                  <div className="relative">
                    <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 text-xs font-bold">
                      {settings.currencySymbol}
                    </span>
                    <input
                      type="number"
                      step="1"
                      min="0"
                      value={settings.minimumOrderAmount}
                      onChange={(e) =>
                        setSettings({
                          ...settings,
                          minimumOrderAmount: parseFloat(e.target.value) || 0,
                        })
                      }
                      className="w-full pl-8 pr-3.5 py-2.5 bg-gray-50 text-xs font-mono text-gray-800 rounded-xl border border-gray-200 focus:bg-white focus:border-emerald-500 outline-none"
                    />
                  </div>
                </div>
              </div>

              {/* Tiered Delivery Zones */}
              <div className="pt-4 border-t border-gray-100 space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="text-xs font-bold text-gray-900 uppercase tracking-wider">
                    Tiered Regional Delivery Zones
                  </h3>
                  <span className="text-[10px] text-emerald-600 font-semibold bg-emerald-50 px-2 py-0.5 rounded-full">
                    3 Active Zones
                  </span>
                </div>

                <div className="space-y-2.5">
                  <div className="p-3 rounded-2xl bg-gray-50 border border-gray-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div className="flex-1">
                      <span className="text-[10px] font-bold text-slate-400 uppercase">Zone A (0-5 km)</span>
                      <input
                        type="text"
                        value={settings.zone1Name || "Zone A: Daun Penh & Riverside (0-5 km)"}
                        onChange={(e) => setSettings({ ...settings, zone1Name: e.target.value })}
                        className="w-full bg-transparent text-xs font-bold text-gray-900 outline-none"
                      />
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold text-gray-500">Fee:</span>
                      <div className="relative w-24">
                        <span className="absolute left-2.5 top-1/2 -translate-y-1/2 text-xs font-bold text-gray-400">
                          {settings.currencySymbol}
                        </span>
                        <input
                          type="number"
                          step="0.5"
                          value={settings.zone1Fee || 1.5}
                          onChange={(e) => setSettings({ ...settings, zone1Fee: parseFloat(e.target.value) || 0 })}
                          className="w-full pl-6 pr-2 py-1 bg-white border border-gray-200 rounded-lg text-xs font-mono font-bold"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="p-3 rounded-2xl bg-gray-50 border border-gray-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div className="flex-1">
                      <span className="text-[10px] font-bold text-slate-400 uppercase">Zone B (5-10 km)</span>
                      <input
                        type="text"
                        value={settings.zone2Name || "Zone B: Toul Kork & Chamkarmon (5-10 km)"}
                        onChange={(e) => setSettings({ ...settings, zone2Name: e.target.value })}
                        className="w-full bg-transparent text-xs font-bold text-gray-900 outline-none"
                      />
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold text-gray-500">Fee:</span>
                      <div className="relative w-24">
                        <span className="absolute left-2.5 top-1/2 -translate-y-1/2 text-xs font-bold text-gray-400">
                          {settings.currencySymbol}
                        </span>
                        <input
                          type="number"
                          step="0.5"
                          value={settings.zone2Fee || 2.5}
                          onChange={(e) => setSettings({ ...settings, zone2Fee: parseFloat(e.target.value) || 0 })}
                          className="w-full pl-6 pr-2 py-1 bg-white border border-gray-200 rounded-lg text-xs font-mono font-bold"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="p-3 rounded-2xl bg-gray-50 border border-gray-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div className="flex-1">
                      <span className="text-[10px] font-bold text-slate-400 uppercase">Zone C (10-15 km)</span>
                      <input
                        type="text"
                        value={settings.zone3Name || "Zone C: Sen Sok & Outer Suburbs (10-15 km)"}
                        onChange={(e) => setSettings({ ...settings, zone3Name: e.target.value })}
                        className="w-full bg-transparent text-xs font-bold text-gray-900 outline-none"
                      />
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold text-gray-500">Fee:</span>
                      <div className="relative w-24">
                        <span className="absolute left-2.5 top-1/2 -translate-y-1/2 text-xs font-bold text-gray-400">
                          {settings.currencySymbol}
                        </span>
                        <input
                          type="number"
                          step="0.5"
                          value={settings.zone3Fee || 4.0}
                          onChange={(e) => setSettings({ ...settings, zone3Fee: parseFloat(e.target.value) || 0 })}
                          className="w-full pl-6 pr-2 py-1 bg-white border border-gray-200 rounded-lg text-xs font-mono font-bold"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Driver Dispatch Mode */}
              <div className="pt-4 border-t border-gray-100 space-y-3">
                <h3 className="text-xs font-bold text-gray-900 uppercase tracking-wider">
                  Driver Dispatch Mode &amp; Fleet Assignment
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {[
                    { id: "Auto-Assign", title: "Auto-Assign", desc: "Instantly notify nearest active rider" },
                    { id: "Manual Dispatch", title: "Manual Station", desc: "Dispatcher manually selects rider" },
                    { id: "Partner Courier (Grab/Panda)", title: "Partner Fleet", desc: "Bridge to Grab / FoodPanda API" },
                  ].map((mode) => {
                    const isSelected = (settings.driverDispatchMode || "Auto-Assign") === mode.id;
                    return (
                      <button
                        key={mode.id}
                        type="button"
                        onClick={() => setSettings({ ...settings, driverDispatchMode: mode.id as any })}
                        className={`p-3.5 rounded-2xl border text-left transition-all cursor-pointer ${
                          isSelected
                            ? "bg-emerald-50 border-emerald-500 shadow-2xs"
                            : "bg-gray-50 border-gray-200 hover:bg-white hover:border-gray-300"
                        }`}
                      >
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-xs font-extrabold text-gray-900">{mode.title}</span>
                          {isSelected && <Check className="w-3.5 h-3.5 text-emerald-600" />}
                        </div>
                        <p className="text-[11px] text-gray-500 leading-tight">{mode.desc}</p>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* ══════════ SECTION: TAX RATES, SERVICE CHARGES & TIPPING ══════════ */}
          {activeSection === "taxes" && (
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-gray-100 shadow-xs space-y-6 animate-fadeIn">
              <div className="pb-5 border-b border-gray-100">
                <h2 className="text-lg font-bold text-gray-900 flex items-center gap-2">
                  <DollarSign className="w-5 h-5 text-emerald-600" />
                  <span>Tax Rates, Service Charges &amp; Tipping Rules</span>
                </h2>
                <p className="text-xs text-gray-500 mt-1">
                  Manage commercial value-added tax (VAT), restaurant service charges, and customer courier gratuity rules.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {/* VAT / Tax Rate */}
                <div className="p-4 rounded-2xl bg-gray-50 border border-gray-200/80 space-y-2">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="text-xs font-bold text-gray-900">Commercial VAT / Sales Tax</h4>
                      <p className="text-[11px] text-gray-500">Government mandatory tax rate</p>
                    </div>
                    <span className="text-xs font-extrabold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-md">
                      {settings.taxRatePercent}%
                    </span>
                  </div>
                  <div className="relative pt-1">
                    <input
                      type="number"
                      step="0.5"
                      min="0"
                      max="30"
                      value={settings.taxRatePercent}
                      onChange={(e) =>
                        setSettings({
                          ...settings,
                          taxRatePercent: parseFloat(e.target.value) || 0,
                        })
                      }
                      className="w-full px-3.5 py-2 bg-white text-xs font-mono font-bold text-gray-800 rounded-xl border border-gray-200 focus:border-emerald-500 outline-none"
                    />
                  </div>
                </div>

                {/* Service Charge */}
                <div className="p-4 rounded-2xl bg-gray-50 border border-gray-200/80 space-y-2">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="text-xs font-bold text-gray-900">Dine-In / Service Charge</h4>
                      <p className="text-[11px] text-gray-500">Staff service surcharge percentage</p>
                    </div>
                    <span className="text-xs font-extrabold text-blue-600 bg-blue-50 px-2 py-0.5 rounded-md">
                      {settings.serviceChargePercent || 5}%
                    </span>
                  </div>
                  <div className="relative pt-1">
                    <input
                      type="number"
                      step="0.5"
                      min="0"
                      max="20"
                      value={settings.serviceChargePercent ?? 5}
                      onChange={(e) =>
                        setSettings({
                          ...settings,
                          serviceChargePercent: parseFloat(e.target.value) || 0,
                        })
                      }
                      className="w-full px-3.5 py-2 bg-white text-xs font-mono font-bold text-gray-800 rounded-xl border border-gray-200 focus:border-emerald-500 outline-none"
                    />
                  </div>
                </div>
              </div>

              {/* Tipping Rules */}
              <div className="pt-4 border-t border-gray-100 space-y-3">
                <div className="p-4 rounded-2xl bg-gray-50 border border-gray-200/80 flex items-center justify-between">
                  <div>
                    <h4 className="text-xs font-bold text-gray-900">
                      Customer Tipping at Checkout
                    </h4>
                    <p className="text-[11px] text-gray-500 mt-0.5">
                      Prompt customer to tip courier rider during web/app checkout
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      setSettings({
                        ...settings,
                        enableCustomerTips: !settings.enableCustomerTips,
                      })
                    }
                    className={`w-11 h-6 flex items-center rounded-full p-1 cursor-pointer transition-colors ${
                      settings.enableCustomerTips ? "bg-emerald-600 justify-end" : "bg-gray-300 justify-start"
                    }`}
                  >
                    <span className="w-4 h-4 bg-white rounded-full shadow-md" />
                  </button>
                </div>

                {settings.enableCustomerTips && (
                  <div className="p-4 rounded-2xl bg-emerald-50/50 border border-emerald-200 space-y-2">
                    <span className="text-xs font-bold text-emerald-950">Default Gratuity Presets (%):</span>
                    <div className="grid grid-cols-3 gap-3">
                      <div>
                        <span className="text-[10px] text-emerald-700 font-bold block mb-1">Preset 1</span>
                        <input
                          type="number"
                          value={settings.tipPreset1 ?? 5}
                          onChange={(e) => setSettings({ ...settings, tipPreset1: parseInt(e.target.value) || 5 })}
                          className="w-full p-2 bg-white rounded-xl border border-emerald-200 text-xs font-mono font-bold text-center"
                        />
                      </div>
                      <div>
                        <span className="text-[10px] text-emerald-700 font-bold block mb-1">Preset 2</span>
                        <input
                          type="number"
                          value={settings.tipPreset2 ?? 10}
                          onChange={(e) => setSettings({ ...settings, tipPreset2: parseInt(e.target.value) || 10 })}
                          className="w-full p-2 bg-white rounded-xl border border-emerald-200 text-xs font-mono font-bold text-center"
                        />
                      </div>
                      <div>
                        <span className="text-[10px] text-emerald-700 font-bold block mb-1">Preset 3</span>
                        <input
                          type="number"
                          value={settings.tipPreset3 ?? 15}
                          onChange={(e) => setSettings({ ...settings, tipPreset3: parseInt(e.target.value) || 15 })}
                          className="w-full p-2 bg-white rounded-xl border border-emerald-200 text-xs font-mono font-bold text-center"
                        />
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* ══════════ SECTION: STAFF PERMISSIONS, ROLES & BRANCHES ══════════ */}
          {activeSection === "branches" && (
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-gray-100 shadow-xs space-y-6 animate-fadeIn">
              <div className="pb-5 border-b border-gray-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h2 className="text-lg font-bold text-gray-900 flex items-center gap-2">
                    <Building className="w-5 h-5 text-emerald-600" />
                    <span>Staff Permissions, Roles &amp; Branch Locations</span>
                  </h2>
                  <p className="text-xs text-gray-500 mt-1">
                    Manage multi-outlet restaurant physical locations and review staff role authorization tiers.
                  </p>
                </div>

                {onNavigateTab && (
                  <button
                    type="button"
                    onClick={() => onNavigateTab("roles")}
                    className="flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-md shadow-emerald-950/20 transition-all cursor-pointer self-start sm:self-auto shrink-0"
                  >
                    <ShieldCheck className="w-4 h-4" />
                    <span>Manage Staff Roles Matrix →</span>
                  </button>
                )}
              </div>

              {/* Branch Locations Cards */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="text-xs font-bold text-gray-900 uppercase tracking-wider">
                    Operating Branch Outlets
                  </h3>
                  <span className="text-[10px] text-slate-500 font-semibold">
                    {settings.branches?.length || 3} Registered Outlets
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  {(settings.branches || DEFAULT_SETTINGS.branches).map((br) => (
                    <div
                      key={br.id}
                      className="p-4 rounded-2xl bg-gray-50 border border-gray-200 flex flex-col justify-between space-y-3"
                    >
                      <div>
                        <div className="flex items-center justify-between">
                          <span className="text-[10px] font-bold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-full">
                            ● {br.status}
                          </span>
                          <Building className="w-4 h-4 text-gray-400" />
                        </div>
                        <h4 className="text-xs font-black text-gray-900 mt-2">{br.name}</h4>
                        <p className="text-[11px] text-gray-500 mt-0.5">{br.address}</p>
                      </div>

                      <div className="pt-2 border-t border-gray-200/80 flex items-center justify-between text-[11px]">
                        <span className="text-gray-400">Hotline:</span>
                        <strong className="text-gray-800">{br.phone}</strong>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Staff Role Authorization Tiers Card */}
              <div className="p-5 rounded-2xl bg-slate-900 text-white space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-sm font-black text-white flex items-center gap-2">
                      <ShieldCheck className="w-4 h-4 text-emerald-400" />
                      <span>Role Permissions &amp; Access Controls</span>
                    </h3>
                    <p className="text-xs text-slate-400 mt-0.5">
                      Administrative security tiers governing terminal functions
                    </p>
                  </div>
                  {onNavigateTab && (
                    <button
                      type="button"
                      onClick={() => onNavigateTab("roles")}
                      className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-emerald-400 text-xs font-bold border border-slate-700 transition-all cursor-pointer"
                    >
                      Full Matrix →
                    </button>
                  )}
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-1 text-xs">
                  <div className="p-3 rounded-xl bg-slate-950/80 border border-slate-800">
                    <span className="text-purple-400 font-bold block">Super Admin</span>
                    <span className="text-[10px] text-slate-400">Root Access &amp; Database</span>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-950/80 border border-slate-800">
                    <span className="text-blue-400 font-bold block">Store Manager</span>
                    <span className="text-[10px] text-slate-400">Pricing &amp; Reports</span>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-950/80 border border-slate-800">
                    <span className="text-amber-400 font-bold block">Kitchen Chef</span>
                    <span className="text-[10px] text-slate-400">Order Tickets &amp; Ops</span>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-950/80 border border-slate-800">
                    <span className="text-emerald-400 font-bold block">Dispatch Lead</span>
                    <span className="text-[10px] text-slate-400">Couriers &amp; Delivery</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ══════════ SECTION 4: PAYMENT GATEWAYS ══════════ */}
          {activeSection === "payments" && (
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-gray-100 shadow-xs space-y-6 animate-fadeIn">
              <div className="pb-5 border-b border-gray-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h2 className="text-lg font-bold text-gray-900 flex items-center gap-2">
                    <CreditCard className="w-5 h-5 text-emerald-600" />
                    <span>Payment Methods &amp; Gateway Configuration</span>
                  </h2>
                  <p className="text-xs text-gray-500 mt-1">
                    Enable or disable payment options presented to customers
                    during checkout.
                  </p>
                </div>

                <div className="flex items-center gap-2 bg-gray-100 p-1 rounded-xl">
                  <button
                    type="button"
                    onClick={() =>
                      setSettings({ ...settings, sandboxMode: false })
                    }
                    className={`px-3 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                      !settings.sandboxMode
                        ? "bg-emerald-600 text-white shadow-2xs"
                        : "text-gray-600"
                    }`}
                  >
                    Live Production
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setSettings({ ...settings, sandboxMode: true })
                    }
                    className={`px-3 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                      settings.sandboxMode
                        ? "bg-amber-600 text-white shadow-2xs"
                        : "text-gray-600"
                    }`}
                  >
                    Sandbox Testing
                  </button>
                </div>
              </div>

              {/* Payment Methods List */}
              <div className="space-y-3">
                {/* Method 1: Cash on Delivery */}
                <div className="p-4 rounded-2xl bg-gray-50 border border-gray-200/80 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0">
                      <Banknote className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-gray-900">
                        Cash on Delivery (COD) / Pay at Restaurant
                      </h4>
                      <p className="text-[11px] text-gray-500">
                        Allow customers to pay in cash upon doorstep arrival or
                        dine-in pickup
                      </p>
                    </div>
                  </div>
                  <input
                    type="checkbox"
                    checked={settings.paymentCashOnDelivery}
                    onChange={(e) =>
                      setSettings({
                        ...settings,
                        paymentCashOnDelivery: e.target.checked,
                      })
                    }
                    className="w-4 h-4 accent-emerald-600 cursor-pointer"
                  />
                </div>

                {/* Method 2: KHQR / ABA Pay */}
                <div className="p-4 rounded-2xl bg-gray-50 border border-gray-200/80 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-blue-100 text-blue-700 flex items-center justify-center shrink-0">
                      <QrCode className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-gray-900">
                        KHQR / ABA Mobile / Bakong Scan
                      </h4>
                      <p className="text-[11px] text-gray-500">
                        Instant scan-to-pay via Cambodian national QR payment
                        switch
                      </p>
                    </div>
                  </div>
                  <input
                    type="checkbox"
                    checked={settings.paymentKhqrBakong}
                    onChange={(e) =>
                      setSettings({
                        ...settings,
                        paymentKhqrBakong: e.target.checked,
                      })
                    }
                    className="w-4 h-4 accent-emerald-600 cursor-pointer"
                  />
                </div>

                {/* Method 3: Credit / Debit Cards */}
                <div className="p-4 rounded-2xl bg-gray-50 border border-gray-200/80 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-purple-100 text-purple-700 flex items-center justify-center shrink-0">
                      <CreditCard className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-gray-900">
                        Credit &amp; Debit Cards (Visa / MasterCard / JCB)
                      </h4>
                      <p className="text-[11px] text-gray-500">
                        Direct merchant checkout with 3D-Secure fraud protection
                      </p>
                    </div>
                  </div>
                  <input
                    type="checkbox"
                    checked={settings.paymentCards}
                    onChange={(e) =>
                      setSettings({
                        ...settings,
                        paymentCards: e.target.checked,
                      })
                    }
                    className="w-4 h-4 accent-emerald-600 cursor-pointer"
                  />
                </div>

                {/* Method 4: Wing / ACLEDA */}
                <div className="p-4 rounded-2xl bg-gray-50 border border-gray-200/80 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center shrink-0">
                      <Smartphone className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-gray-900">
                        Wing Bank &amp; ACLEDA Mobile
                      </h4>
                      <p className="text-[11px] text-gray-500">
                        Local bank deep link integration with automated payment
                        reconciliation
                      </p>
                    </div>
                  </div>
                  <input
                    type="checkbox"
                    checked={settings.paymentWingAcleda}
                    onChange={(e) =>
                      setSettings({
                        ...settings,
                        paymentWingAcleda: e.target.checked,
                      })
                    }
                    className="w-4 h-4 accent-emerald-600 cursor-pointer"
                  />
                </div>

                {/* Method 5: PayPal */}
                <div className="p-4 rounded-2xl bg-gray-50 border border-gray-200/80 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-sky-100 text-sky-700 flex items-center justify-center shrink-0">
                      <Globe className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-gray-900">
                        PayPal &amp; Digital International Wallets
                      </h4>
                      <p className="text-[11px] text-gray-500">
                        Global customer payments for tourists and international
                        diners
                      </p>
                    </div>
                  </div>
                  <input
                    type="checkbox"
                    checked={settings.paymentPaypal}
                    onChange={(e) =>
                      setSettings({
                        ...settings,
                        paymentPaypal: e.target.checked,
                      })
                    }
                    className="w-4 h-4 accent-emerald-600 cursor-pointer"
                  />
                </div>
              </div>
            </div>
          )}

          {/* ══════════ SECTION 5: NOTIFICATIONS & ALERTS ══════════ */}
          {activeSection === "notifications" && (
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-gray-100 shadow-xs space-y-6 animate-fadeIn">
              <div className="pb-5 border-b border-gray-100">
                <h2 className="text-lg font-bold text-gray-900 flex items-center gap-2">
                  <Bell className="w-5 h-5 text-emerald-600" />
                  <span>Real-Time Notifications &amp; Staff Alerts</span>
                </h2>
                <p className="text-xs text-gray-500 mt-1">
                  Manage push notifications, manager email triggers, and
                  customer updates.
                </p>
              </div>

              <div className="space-y-4">
                <div className="p-4 rounded-2xl bg-gray-50 border border-gray-200/80 flex items-center justify-between">
                  <div>
                    <h4 className="text-xs font-bold text-gray-900">
                      Browser Desktop Push Notifications
                    </h4>
                    <p className="text-[11px] text-gray-500 mt-0.5">
                      Show desktop notification banners even when terminal tab
                      is in background
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => {
                        if (
                          typeof window !== "undefined" &&
                          "Notification" in window
                        ) {
                          Notification.requestPermission().then(
                            (permission) => {
                              if (permission === "granted") {
                                new Notification("TastyByte Admin Alert", {
                                  body: "Desktop alerts successfully linked to your terminal!",
                                });
                                triggerToast(
                                  "Notification permission granted!",
                                  "success"
                                );
                              } else {
                                triggerToast(
                                  "Notification permission was denied or dismissed.",
                                  "info"
                                );
                              }
                            }
                          );
                        } else {
                          triggerToast(
                            "Notifications not supported in this browser environment.",
                            "info"
                          );
                        }
                      }}
                      className="px-2.5 py-1 rounded-lg text-[10px] font-bold bg-white text-emerald-700 border border-emerald-200 hover:bg-emerald-50 cursor-pointer"
                    >
                      Request Permission
                    </button>
                    <input
                      type="checkbox"
                      checked={settings.browserPushNotifications}
                      onChange={(e) =>
                        setSettings({
                          ...settings,
                          browserPushNotifications: e.target.checked,
                        })
                      }
                      className="w-4 h-4 accent-emerald-600 cursor-pointer"
                    />
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-gray-50 border border-gray-200/80 flex items-center justify-between">
                  <div>
                    <h4 className="text-xs font-bold text-gray-900">
                      Email Alert for High-Value Orders
                    </h4>
                    <p className="text-[11px] text-gray-500 mt-0.5">
                      Notify store manager when an order exceeds the threshold
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="flex items-center gap-1.5">
                      <span className="text-[11px] text-gray-500 font-semibold">
                        Threshold:
                      </span>
                      <span className="text-xs font-mono font-bold text-gray-900">
                        {settings.currencySymbol}
                      </span>
                      <input
                        type="number"
                        min="20"
                        max="500"
                        value={settings.largeOrderThreshold}
                        onChange={(e) =>
                          setSettings({
                            ...settings,
                            largeOrderThreshold:
                              parseInt(e.target.value) || 80,
                          })
                        }
                        className="w-16 px-2 py-1 bg-white text-xs font-mono font-bold text-gray-800 rounded-lg border border-gray-200"
                      />
                    </div>
                    <input
                      type="checkbox"
                      checked={settings.emailAlertsLargeOrders}
                      onChange={(e) =>
                        setSettings({
                          ...settings,
                          emailAlertsLargeOrders: e.target.checked,
                        })
                      }
                      className="w-4 h-4 accent-emerald-600 cursor-pointer"
                    />
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-gray-50 border border-gray-200/80 flex items-center justify-between">
                  <div>
                    <h4 className="text-xs font-bold text-gray-900">
                      Daily Operations Summary Email
                    </h4>
                    <p className="text-[11px] text-gray-500 mt-0.5">
                      Receive an automated daily revenue and order volume
                      recap every night at 11:00 PM
                    </p>
                  </div>
                  <input
                    type="checkbox"
                    checked={settings.dailySummaryEmail}
                    onChange={(e) =>
                      setSettings({
                        ...settings,
                        dailySummaryEmail: e.target.checked,
                      })
                    }
                    className="w-4 h-4 accent-emerald-600 cursor-pointer"
                  />
                </div>

                <div className="p-4 rounded-2xl bg-gray-50 border border-gray-200/80 flex items-center justify-between">
                  <div>
                    <h4 className="text-xs font-bold text-gray-900">
                      Customer SMS &amp; Dispatch Updates
                    </h4>
                    <p className="text-[11px] text-gray-500 mt-0.5">
                      Send automated SMS tracking links when kitchen starts
                      cooking and rider is out for delivery
                    </p>
                  </div>
                  <input
                    type="checkbox"
                    checked={settings.customerSmsUpdates}
                    onChange={(e) =>
                      setSettings({
                        ...settings,
                        customerSmsUpdates: e.target.checked,
                      })
                    }
                    className="w-4 h-4 accent-emerald-600 cursor-pointer"
                  />
                </div>
              </div>
            </div>
          )}

          {/* ══════════ SECTION 6: SECURITY & DATA TOOLS ══════════ */}
          {activeSection === "security" && (
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-gray-100 shadow-xs space-y-6 animate-fadeIn">
              <div className="pb-5 border-b border-gray-100">
                <h2 className="text-lg font-bold text-gray-900 flex items-center gap-2">
                  <ShieldCheck className="w-5 h-5 text-emerald-600" />
                  <span>Security, Terminal Sessions &amp; Data Tools</span>
                </h2>
                <p className="text-xs text-gray-500 mt-1">
                  Manage two-factor authentication, inactivity timers, full data
                  backup exports, and system reset.
                </p>
              </div>

              {/* Security Items */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="p-4 rounded-2xl bg-gray-50 border border-gray-200/80 space-y-2">
                  <div className="flex items-center justify-between">
                    <h4 className="text-xs font-bold text-gray-900">
                      Two-Factor Authentication (2FA)
                    </h4>
                    <input
                      type="checkbox"
                      checked={settings.twoFactorAuth}
                      onChange={(e) =>
                        setSettings({
                          ...settings,
                          twoFactorAuth: e.target.checked,
                        })
                      }
                      className="w-4 h-4 accent-emerald-600 cursor-pointer"
                    />
                  </div>
                  <p className="text-[11px] text-gray-500">
                    Require OTP token when signing into the administrator
                    dashboard from new devices
                  </p>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-gray-700">
                    Session Inactivity Auto-Logout
                  </label>
                  <select
                    value={settings.sessionTimeoutMinutes}
                    onChange={(e) =>
                      setSettings({
                        ...settings,
                        sessionTimeoutMinutes: parseInt(e.target.value) || 60,
                      })
                    }
                    className="w-full px-3.5 py-2.5 bg-gray-50 text-xs text-gray-800 rounded-xl border border-gray-200 focus:bg-white focus:border-emerald-500 outline-none"
                  >
                    <option value={15}>15 Minutes of inactivity</option>
                    <option value={30}>30 Minutes of inactivity</option>
                    <option value={60}>1 Hour of inactivity</option>
                    <option value={240}>4 Hours of inactivity</option>
                    <option value={0}>Never (Keep terminal alive)</option>
                  </select>
                </div>
              </div>

              {/* Maintenance Mode Warning */}
              <div className="p-5 rounded-2xl bg-rose-50 border border-rose-200/80 text-rose-950 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <ShieldAlert className="w-5 h-5 text-rose-600 shrink-0" />
                    <h4 className="text-xs font-bold text-rose-900">
                      Storefront Maintenance Mode
                    </h4>
                  </div>
                  <p className="text-[11px] text-rose-800 leading-relaxed max-w-xl">
                    When enabled, the public customer storefront displays a
                    &ldquo;Under Scheduled Maintenance&rdquo; holding screen.
                    Only admin accounts can access the system.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    setSettings({
                      ...settings,
                      maintenanceMode: !settings.maintenanceMode,
                    })
                  }
                  className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer shrink-0 ${
                    settings.maintenanceMode
                      ? "bg-rose-600 hover:bg-rose-700 text-white shadow-xs"
                      : "bg-white hover:bg-rose-100 text-rose-800 border border-rose-300"
                  }`}
                >
                  {settings.maintenanceMode ? "Disable Maintenance" : "Enable Maintenance"}
                </button>
              </div>

              {/* Data Export & Backup Section */}
              <div className="pt-4 border-t border-gray-100 space-y-4">
                <h3 className="text-sm font-bold text-gray-900 flex items-center gap-2">
                  <Download className="w-4 h-4 text-emerald-600" />
                  <span>Data Export &amp; System Backups</span>
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {/* Export 1: Settings */}
                  <div className="p-4 rounded-2xl bg-gray-50 border border-gray-200/80 space-y-3">
                    <div>
                      <h5 className="text-xs font-bold text-gray-900">
                        Restaurant Settings
                      </h5>
                      <p className="text-[10px] text-gray-500 mt-0.5">
                        JSON snapshot of operational rules
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleExportJson("settings")}
                      className="w-full py-2 rounded-xl bg-white text-gray-700 hover:text-emerald-700 hover:border-emerald-300 border border-gray-200 text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer shadow-2xs"
                    >
                      <Download className="w-3.5 h-3.5 text-emerald-600" />
                      <span>Export Settings</span>
                    </button>
                  </div>

                  {/* Export 2: Orders */}
                  <div className="p-4 rounded-2xl bg-gray-50 border border-gray-200/80 space-y-3">
                    <div>
                      <h5 className="text-xs font-bold text-gray-900">
                        Orders &amp; Invoices
                      </h5>
                      <p className="text-[10px] text-gray-500 mt-0.5">
                        All historical records &amp; receipts
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleExportJson("orders")}
                      className="w-full py-2 rounded-xl bg-white text-gray-700 hover:text-emerald-700 hover:border-emerald-300 border border-gray-200 text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer shadow-2xs"
                    >
                      <Download className="w-3.5 h-3.5 text-blue-600" />
                      <span>Export Orders</span>
                    </button>
                  </div>

                  {/* Export 3: Dishes */}
                  <div className="p-4 rounded-2xl bg-gray-50 border border-gray-200/80 space-y-3">
                    <div>
                      <h5 className="text-xs font-bold text-gray-900">
                        Dishes &amp; Catalog
                      </h5>
                      <p className="text-[10px] text-gray-500 mt-0.5">
                        Current recipes, stock &amp; pricing
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleExportJson("dishes")}
                      className="w-full py-2 rounded-xl bg-white text-gray-700 hover:text-emerald-700 hover:border-emerald-300 border border-gray-200 text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer shadow-2xs"
                    >
                      <Download className="w-3.5 h-3.5 text-purple-600" />
                      <span>Export Catalog</span>
                    </button>
                  </div>
                </div>
              </div>

              {/* Danger Zone: Factory Reset */}
              <div className="pt-4 border-t border-gray-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-2xl bg-gray-50 border border-gray-200">
                <div>
                  <h4 className="text-xs font-bold text-gray-900">
                    Restore Factory Defaults
                  </h4>
                  <p className="text-[11px] text-gray-500 mt-0.5">
                    Reset operating hours, fees, taxes, and notification
                    parameters to standard defaults
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setIsResetModalOpen(true)}
                  className="px-4 py-2 rounded-xl bg-white text-rose-600 hover:bg-rose-50 border border-rose-200 text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer shrink-0"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Restore Factory Defaults</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Reset Confirmation Modal */}
      {isResetModalOpen && (
        <div
          onClick={(e) => {
            if (e.target === e.currentTarget) setIsResetModalOpen(false);
          }}
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 animate-fadeIn overscroll-contain overflow-y-auto"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md bg-white rounded-3xl p-6 border border-gray-100 shadow-2xl space-y-4 animate-modalPop overscroll-contain my-auto"
          >
            <div className="w-12 h-12 rounded-2xl bg-rose-100 text-rose-600 flex items-center justify-center mx-auto">
              <AlertTriangle className="w-6 h-6" />
            </div>

            <div className="text-center space-y-1">
              <h3 className="text-base font-bold text-gray-900">
                Restore Factory Settings?
              </h3>
              <p className="text-xs text-gray-500 leading-relaxed">
                This action will restore all restaurant configuration values,
                delivery rates, tax percentages, and audio alerts to default
                TastyByte settings.
              </p>
            </div>

            <div className="flex items-center gap-2.5 pt-2">
              <button
                type="button"
                onClick={() => setIsResetModalOpen(false)}
                className="flex-1 py-2.5 rounded-xl bg-gray-100 hover:bg-gray-200 text-gray-700 text-xs font-bold transition-all cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleRestoreDefaults}
                className="flex-1 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold shadow-md transition-all cursor-pointer"
              >
                Yes, Restore Defaults
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Thermal Slip Receipt Preview Modal */}
      {isReceiptPreviewOpen && (
        <div
          onClick={(e) => {
            if (e.target === e.currentTarget) setIsReceiptPreviewOpen(false);
          }}
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 animate-fadeIn overscroll-contain overflow-y-auto"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-sm bg-white rounded-3xl p-6 border border-gray-100 shadow-2xl space-y-4 animate-modalPop overscroll-contain my-auto"
          >
            <div className="flex items-center justify-between pb-3 border-b border-gray-100">
              <div className="flex items-center gap-2">
                <Printer className="w-4 h-4 text-emerald-600" />
                <h4 className="text-xs font-bold text-gray-900">
                  Kitchen Thermal Slip Preview
                </h4>
              </div>
              <button
                onClick={() => setIsReceiptPreviewOpen(false)}
                className="text-gray-400 hover:text-gray-700 p-1 rounded-lg cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Simulated 80mm POS Receipt Slip */}
            <div className="p-4 bg-amber-50/50 rounded-2xl border border-amber-200/80 font-mono text-[11px] text-gray-800 space-y-2 shadow-inner">
              <div className="text-center pb-2 border-b border-dashed border-gray-400">
                <div className="font-bold text-xs uppercase tracking-wider">
                  {settings.restaurantName}
                </div>
                <div className="text-[10px] text-gray-500">
                  {settings.address}
                </div>
                <div className="text-[10px] text-gray-500">
                  TEL: {settings.supportPhone}
                </div>
              </div>

              <div className="flex justify-between text-[10px] py-1 border-b border-dashed border-gray-400">
                <span>ORDER: #TB-8842</span>
                <span>TABLE / DISPATCH</span>
              </div>

              <div className="space-y-1 py-1">
                <div className="flex justify-between font-bold">
                  <span>2x Truffle Burrata Margherita</span>
                  <span>{settings.currencySymbol}37.00</span>
                </div>
                <div className="text-[9px] text-gray-500 pl-2">
                  * Extra basil, crispy crust
                </div>
                <div className="flex justify-between font-bold">
                  <span>1x Wagyu Smash Cheeseburger</span>
                  <span>{settings.currencySymbol}14.50</span>
                </div>
                <div className="text-[9px] text-gray-500 pl-2">
                  * No pickles, medium-well
                </div>
              </div>

              <div className="pt-2 border-t border-dashed border-gray-400 text-[10px] space-y-1">
                <div className="flex justify-between">
                  <span>Subtotal:</span>
                  <span>{settings.currencySymbol}51.50</span>
                </div>
                <div className="flex justify-between">
                  <span>VAT ({settings.taxRatePercent}%):</span>
                  <span>{settings.currencySymbol}5.15</span>
                </div>
                <div className="flex justify-between">
                  <span>Delivery:</span>
                  <span>{settings.currencySymbol}{settings.standardDeliveryFee.toFixed(2)}</span>
                </div>
                <div className="flex justify-between font-bold text-xs pt-1 border-t border-gray-400">
                  <span>TOTAL:</span>
                  <span>
                    {settings.currencySymbol}
                    {(
                      51.5 +
                      5.15 +
                      settings.standardDeliveryFee
                    ).toFixed(2)}
                  </span>
                </div>
              </div>

              <div className="text-center pt-2 text-[9px] text-gray-400">
                PREP TARGET: {settings.estimatedPrepTime}
              </div>
            </div>

            <button
              onClick={() => {
                window.print();
                setIsReceiptPreviewOpen(false);
              }}
              className="w-full py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5 text-emerald-400" />
              <span>Send to Hardware Printer</span>
            </button>
          </div>
        </div>
      )}
      {/* World Languages & Countries Full Modal */}
      <WorldLanguageModal
        isOpen={isLanguageModalOpen}
        onClose={() => setIsLanguageModalOpen(false)}
        onSelectCountry={(c) => {
          setSettings((prev) => ({
            ...prev,
            currency: c.currency,
            currencySymbol: c.currencySymbol,
          }));
          triggerToast(
            `Selected ${c.country} (${c.nativeName}) · Currency set to ${c.currency} (${c.currencySymbol})`,
            "success"
          );
        }}
      />
    </div>
  );
}
