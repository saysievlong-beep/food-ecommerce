"use client";

import React, { useState, useMemo, useRef, useEffect } from "react";
import Link from "next/link";
import {
  Rocket,
  Search,
  MoreHorizontal,
  ChevronRight,
  Zap,
  Plus,
  Minus,
  Trash2,
  Printer,
  Receipt,
  CreditCard,
  Banknote,
  QrCode,
  X,
  Sparkles,
  ArrowUpRight,
  Clock,
  ShoppingBag,
  CheckCircle2,
  Copy,
  Check,
  Download,
  FileText,
  Utensils,
  ChefHat,
  Home,
  Globe,
  Coins,
  ChevronDown,
} from "lucide-react";
import { useOrders } from "../../context/OrderContext";
import { useLanguage } from "../../context/LanguageContext";

// Audio chime using Web Audio API
function playChime(type: "add" | "done" | "paid" = "add") {
  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext })
        .webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    if (type === "add") {
      osc.type = "sine";
      osc.frequency.setValueAtTime(523.25, ctx.currentTime); // C5
      osc.frequency.exponentialRampToValueAtTime(783.99, ctx.currentTime + 0.1); // G5
      gain.gain.setValueAtTime(0.12, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.25);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.25);
    } else if (type === "done") {
      osc.type = "triangle";
      osc.frequency.setValueAtTime(587.33, ctx.currentTime); // D5
      osc.frequency.exponentialRampToValueAtTime(880, ctx.currentTime + 0.15); // A5
      gain.gain.setValueAtTime(0.2, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.35);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.35);
    } else if (type === "paid") {
      osc.type = "sine";
      osc.frequency.setValueAtTime(659.25, ctx.currentTime); // E5
      osc.frequency.exponentialRampToValueAtTime(1046.5, ctx.currentTime + 0.2); // C6
      gain.gain.setValueAtTime(0.25, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.5);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.5);
    }
  } catch {
    // ignore
  }
}

export type POSCurrencyCode =
  | "USD"
  | "KHR"
  | "EUR"
  | "CNY"
  | "GBP"
  | "JPY"
  | "THB"
  | "SGD"
  | "VND"
  | "KRW"
  | "AUD"
  | "CAD"
  | "CHF"
  | "HKD"
  | "MYR"
  | "INR"
  | "AED"
  | "PHP"
  | "IDR"
  | "LAK";

export interface POSCurrencyConfig {
  code: POSCurrencyCode;
  name: string;
  region: string;
  category: "Major" | "Asia-Pacific" | "Americas & Europe" | "Middle East & South Asia";
  flag: string;
  symbol: string;
  rateFromUSD: number;
  rateDisplay: string;
  noDecimals?: boolean;
  cashTenderPresets: number[];
  qrName: string;
  qrButtonLabel: string;
}

export const POS_CURRENCIES: Record<POSCurrencyCode, POSCurrencyConfig> = {
  USD: {
    code: "USD",
    name: "US Dollar",
    region: "USA",
    category: "Major",
    flag: "🇺🇸",
    symbol: "$",
    rateFromUSD: 1.0,
    rateDisplay: "$1.00 USD",
    cashTenderPresets: [20, 50, 100],
    qrName: "Digital Pay / Card",
    qrButtonLabel: "Digital QR",
  },
  KHR: {
    code: "KHR",
    name: "Cambodian Riel",
    region: "Cambodia",
    category: "Asia-Pacific",
    flag: "🇰🇭",
    symbol: "KHR",
    rateFromUSD: 4100,
    rateDisplay: "4,100 KHR",
    noDecimals: true,
    cashTenderPresets: [20000, 50000, 100000],
    qrName: "Bakong KHQR (Universal)",
    qrButtonLabel: "KHQR",
  },
  EUR: {
    code: "EUR",
    name: "Euro",
    region: "European Union",
    category: "Major",
    flag: "🇪🇺",
    symbol: "€",
    rateFromUSD: 0.92,
    rateDisplay: "€0.92 EUR",
    cashTenderPresets: [20, 50, 100],
    qrName: "SEPA / Contactless QR",
    qrButtonLabel: "SEPA QR",
  },
  CNY: {
    code: "CNY",
    name: "Chinese Yuan",
    region: "China",
    category: "Major",
    flag: "🇨🇳",
    symbol: "¥",
    rateFromUSD: 7.25,
    rateDisplay: "¥7.25 CNY",
    cashTenderPresets: [50, 100, 200],
    qrName: "Alipay / WeChat Pay",
    qrButtonLabel: "Alipay",
  },
  GBP: {
    code: "GBP",
    name: "British Pound",
    region: "United Kingdom",
    category: "Major",
    flag: "🇬🇧",
    symbol: "£",
    rateFromUSD: 0.79,
    rateDisplay: "£0.79 GBP",
    cashTenderPresets: [20, 50, 100],
    qrName: "UK Faster Payments / QR",
    qrButtonLabel: "UK Pay",
  },
  JPY: {
    code: "JPY",
    name: "Japanese Yen",
    region: "Japan",
    category: "Major",
    flag: "🇯🇵",
    symbol: "¥",
    rateFromUSD: 152,
    rateDisplay: "¥152 JPY",
    noDecimals: true,
    cashTenderPresets: [2000, 5000, 10000],
    qrName: "PayPay / Japan QR",
    qrButtonLabel: "PayPay",
  },
  THB: {
    code: "THB",
    name: "Thai Baht",
    region: "Thailand",
    category: "Asia-Pacific",
    flag: "🇹🇭",
    symbol: "฿",
    rateFromUSD: 34.5,
    rateDisplay: "฿34.50 THB",
    cashTenderPresets: [100, 500, 1000],
    qrName: "PromptPay QR",
    qrButtonLabel: "PromptPay",
  },
  SGD: {
    code: "SGD",
    name: "Singapore Dollar",
    region: "Singapore",
    category: "Asia-Pacific",
    flag: "🇸🇬",
    symbol: "S$",
    rateFromUSD: 1.34,
    rateDisplay: "S$1.34 SGD",
    cashTenderPresets: [20, 50, 100],
    qrName: "PayNow QR",
    qrButtonLabel: "PayNow",
  },
  VND: {
    code: "VND",
    name: "Vietnamese Dong",
    region: "Vietnam",
    category: "Asia-Pacific",
    flag: "🇻🇳",
    symbol: "₫",
    rateFromUSD: 25300,
    rateDisplay: "25,300 ₫ VND",
    noDecimals: true,
    cashTenderPresets: [100000, 200000, 500000],
    qrName: "VietQR / MoMo",
    qrButtonLabel: "VietQR",
  },
  KRW: {
    code: "KRW",
    name: "South Korean Won",
    region: "South Korea",
    category: "Asia-Pacific",
    flag: "🇰🇷",
    symbol: "₩",
    rateFromUSD: 1380,
    rateDisplay: "₩1,380 KRW",
    noDecimals: true,
    cashTenderPresets: [20000, 50000, 100000],
    qrName: "KakaoPay / Toss QR",
    qrButtonLabel: "KakaoPay",
  },
  AUD: {
    code: "AUD",
    name: "Australian Dollar",
    region: "Australia",
    category: "Americas & Europe",
    flag: "🇦🇺",
    symbol: "A$",
    rateFromUSD: 1.52,
    rateDisplay: "A$1.52 AUD",
    cashTenderPresets: [20, 50, 100],
    qrName: "PayID / Beem",
    qrButtonLabel: "PayID",
  },
  CAD: {
    code: "CAD",
    name: "Canadian Dollar",
    region: "Canada",
    category: "Americas & Europe",
    flag: "🇨🇦",
    symbol: "C$",
    rateFromUSD: 1.38,
    rateDisplay: "C$1.38 CAD",
    cashTenderPresets: [20, 50, 100],
    qrName: "Interac e-Transfer",
    qrButtonLabel: "Interac",
  },
  CHF: {
    code: "CHF",
    name: "Swiss Franc",
    region: "Switzerland",
    category: "Americas & Europe",
    flag: "🇨🇭",
    symbol: "CHF",
    rateFromUSD: 0.88,
    rateDisplay: "0.88 CHF",
    cashTenderPresets: [20, 50, 100],
    qrName: "TWINT QR",
    qrButtonLabel: "TWINT",
  },
  HKD: {
    code: "HKD",
    name: "Hong Kong Dollar",
    region: "Hong Kong",
    category: "Asia-Pacific",
    flag: "🇭🇰",
    symbol: "HK$",
    rateFromUSD: 7.78,
    rateDisplay: "HK$7.78 HKD",
    cashTenderPresets: [100, 200, 500],
    qrName: "FPS (Faster Payment System)",
    qrButtonLabel: "FPS QR",
  },
  MYR: {
    code: "MYR",
    name: "Malaysian Ringgit",
    region: "Malaysia",
    category: "Asia-Pacific",
    flag: "🇲🇾",
    symbol: "RM",
    rateFromUSD: 4.42,
    rateDisplay: "RM 4.42 MYR",
    cashTenderPresets: [50, 100, 200],
    qrName: "DuitNow QR",
    qrButtonLabel: "DuitNow",
  },
  INR: {
    code: "INR",
    name: "Indian Rupee",
    region: "India",
    category: "Middle East & South Asia",
    flag: "🇮🇳",
    symbol: "₹",
    rateFromUSD: 84.1,
    rateDisplay: "₹84.10 INR",
    cashTenderPresets: [500, 1000, 2000],
    qrName: "UPI QR (PhonePe / GPay)",
    qrButtonLabel: "UPI QR",
  },
  AED: {
    code: "AED",
    name: "UAE Dirham",
    region: "United Arab Emirates",
    category: "Middle East & South Asia",
    flag: "🇦🇪",
    symbol: "AED",
    rateFromUSD: 3.67,
    rateDisplay: "3.67 AED",
    cashTenderPresets: [50, 100, 200],
    qrName: "Jaywan / UAE Central QR",
    qrButtonLabel: "Jaywan",
  },
  PHP: {
    code: "PHP",
    name: "Philippine Peso",
    region: "Philippines",
    category: "Asia-Pacific",
    flag: "🇵🇭",
    symbol: "₱",
    rateFromUSD: 58.2,
    rateDisplay: "₱58.20 PHP",
    cashTenderPresets: [500, 1000, 2000],
    qrName: "GCash / Maya QR",
    qrButtonLabel: "GCash",
  },
  IDR: {
    code: "IDR",
    name: "Indonesian Rupiah",
    region: "Indonesia",
    category: "Asia-Pacific",
    flag: "🇮🇩",
    symbol: "Rp",
    rateFromUSD: 15800,
    rateDisplay: "Rp 15,800 IDR",
    noDecimals: true,
    cashTenderPresets: [50000, 100000, 200000],
    qrName: "QRIS Universal QR",
    qrButtonLabel: "QRIS",
  },
  LAK: {
    code: "LAK",
    name: "Lao Kip",
    region: "Laos",
    category: "Asia-Pacific",
    flag: "🇱🇦",
    symbol: "₭",
    rateFromUSD: 21900,
    rateDisplay: "21,900 ₭ LAK",
    noDecimals: true,
    cashTenderPresets: [50000, 100000, 200000],
    qrName: "LAO QR / BCEL One",
    qrButtonLabel: "LAO QR",
  },
};

export interface POSMenuItem {
  id: string;
  name: string;
  category: "Drink" | "Main Course" | "Appetizer" | "Soups" | "Salad";
  price: number;
  availableStock: number;
  imageUrl: string;
  popular?: boolean;
}

export interface POSOrderTicket {
  id: string;
  orderNumber: string;
  orderType: "Dine in" | "Take Away" | "Delivery";
  tableOrChannel: string;
  timeAgo: string;
  itemsCount: number;
  status: "Ready" | "Cooking" | "Done";
  total: number;
  currency?: POSCurrencyCode;
  currencySymbol?: string;
  currencyRate?: number;
  convertedTotal?: number;
  subtotal?: number;
  tax?: number;
  paymentMethod?: string;
  cashTendered?: number;
  cashTenderedCurrency?: number;
  changeDue?: number;
  changeDueCurrency?: number;
  createdAt?: string;
  cashierName?: string;
  items: {
    name: string;
    qty: number;
    price: number;
    size?: string;
    ice?: string;
  }[];
}

export interface CartItem {
  id: string;
  name: string;
  price: number;
  qty: number;
  size: "S" | "M" | "L";
  ice: "20" | "30" | "50";
  imageUrl: string;
}

// Initial Menu items matching exact Indonesian/Asian teas and restaurant dishes from screenshot
const INITIAL_MENU: POSMenuItem[] = [
  {
    id: "tea-1",
    name: "Teh Manis Banget",
    category: "Drink",
    price: 45.0,
    availableStock: 24,
    imageUrl:
      "https://images.unsplash.com/photo-1556679343-c7306c1976bc?auto=format&fit=crop&w=400&q=80",
    popular: true,
  },
  {
    id: "tea-2",
    name: "Teh Mabok",
    category: "Drink",
    price: 45.0,
    availableStock: 24,
    imageUrl:
      "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=400&q=80",
    popular: true,
  },
  {
    id: "tea-3",
    name: "Teh Kacang Hijau",
    category: "Drink",
    price: 45.0,
    availableStock: 24,
    imageUrl:
      "https://images.unsplash.com/photo-1546173159-315724a31696?auto=format&fit=crop&w=400&q=80",
    popular: true,
  },
  {
    id: "tea-4",
    name: "Teh Merah",
    category: "Drink",
    price: 42.0,
    availableStock: 24,
    imageUrl:
      "https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&w=400&q=80",
  },
  {
    id: "tea-5",
    name: "Teh Jawa",
    category: "Drink",
    price: 40.0,
    availableStock: 24,
    imageUrl:
      "https://images.unsplash.com/photo-1595981267035-7b04ca84a82d?auto=format&fit=crop&w=400&q=80",
  },
  {
    id: "tea-6",
    name: "Caramel Java Tea",
    category: "Drink",
    price: 48.0,
    availableStock: 24,
    imageUrl:
      "https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&w=400&q=80",
    popular: true,
  },
  // Main Courses
  {
    id: "food-1",
    name: "Truffle Burrata Margherita",
    category: "Main Course",
    price: 18.5,
    availableStock: 45,
    imageUrl:
      "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=400&q=80",
    popular: true,
  },
  {
    id: "food-2",
    name: "Pepperoni Diavola Crisp",
    category: "Main Course",
    price: 17.0,
    availableStock: 28,
    imageUrl:
      "https://images.unsplash.com/photo-1628840042765-356cda07504e?auto=format&fit=crop&w=400&q=80",
    popular: true,
  },
  {
    id: "food-3",
    name: "Truffle Wagyu Melt Burger",
    category: "Main Course",
    price: 16.5,
    availableStock: 14,
    imageUrl:
      "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=400&q=80",
    popular: true,
  },
  {
    id: "drink-7",
    name: "Iced Uji Matcha Latte",
    category: "Drink",
    price: 18.0,
    availableStock: 30,
    imageUrl:
      "https://images.unsplash.com/photo-1536256263959-770b48d82b0a?auto=format&fit=crop&w=400&q=80",
    popular: true,
  },
  {
    id: "drink-8",
    name: "Cold Brew Espresso",
    category: "Drink",
    price: 14.0,
    availableStock: 20,
    imageUrl:
      "https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&w=400&q=80",
  },
  // Main Courses
  {
    id: "food-4",
    name: "Crispy Korean Kimchi Chicken",
    category: "Main Course",
    price: 13.5,
    availableStock: 32,
    imageUrl:
      "https://images.unsplash.com/photo-1625813506062-0aeb1d7a094b?auto=format&fit=crop&w=400&q=80",
    popular: true,
  },
  {
    id: "food-5",
    name: "Salmon Aburi Nigiri Set (8pcs)",
    category: "Main Course",
    price: 19.5,
    availableStock: 24,
    imageUrl:
      "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=400&q=80",
    popular: true,
  },
  {
    id: "food-6",
    name: "Dragon Roll Deluxe (Unagi)",
    category: "Main Course",
    price: 18.0,
    availableStock: 18,
    imageUrl:
      "https://images.unsplash.com/photo-1617196034796-73dfa7b1fd56?auto=format&fit=crop&w=400&q=80",
  },
  // Appetizers
  {
    id: "app-1",
    name: "Crispy Calamari Rings",
    category: "Appetizer",
    price: 12.0,
    availableStock: 30,
    imageUrl:
      "https://images.unsplash.com/photo-1599488615731-7e5c2823ff28?auto=format&fit=crop&w=400&q=80",
  },
  {
    id: "app-2",
    name: "Truffle Parmesan Fries",
    category: "Appetizer",
    price: 8.5,
    availableStock: 40,
    imageUrl:
      "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=400&q=80",
  },
  {
    id: "app-3",
    name: "Buffalo Glazed Wings",
    category: "Appetizer",
    price: 11.5,
    availableStock: 25,
    imageUrl:
      "https://images.unsplash.com/photo-1527477321075-d3a726f4b3f5?auto=format&fit=crop&w=400&q=80",
  },
  // Soups & Salads
  {
    id: "soup-1",
    name: "Wild Mushroom Truffle Soup",
    category: "Soups",
    price: 9.5,
    availableStock: 25,
    imageUrl:
      "https://images.unsplash.com/photo-1547592166-23ac45744acd?auto=format&fit=crop&w=400&q=80",
  },
  {
    id: "soup-2",
    name: "Thai Tom Yum Goong",
    category: "Soups",
    price: 12.0,
    availableStock: 22,
    imageUrl:
      "https://images.unsplash.com/photo-1548946526-f69e2424cf45?auto=format&fit=crop&w=400&q=80",
    popular: true,
  },
  {
    id: "salad-1",
    name: "Classic Caesar Salad",
    category: "Salad",
    price: 11.0,
    availableStock: 20,
    imageUrl:
      "https://images.unsplash.com/photo-1550304943-4f24f54ddde9?auto=format&fit=crop&w=400&q=80",
  },
  {
    id: "salad-2",
    name: "Mediterranean Greek Salad",
    category: "Salad",
    price: 12.5,
    availableStock: 18,
    imageUrl:
      "https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=400&q=80",
  },
  {
    id: "salad-3",
    name: "Burrata Caprese Salad",
    category: "Salad",
    price: 14.0,
    availableStock: 16,
    imageUrl:
      "https://images.unsplash.com/photo-1592417817098-8f3d69109853?auto=format&fit=crop&w=400&q=80",
  },
];

// Initial Order Line tickets exactly matching screenshot
const INITIAL_TICKETS: POSOrderTicket[] = [
  {
    id: "t-1",
    orderNumber: "Order #12314",
    orderType: "Dine in",
    tableOrChannel: "Dine in - Table 4",
    timeAgo: "2 Minutes ago",
    itemsCount: 12,
    status: "Ready",
    total: 135.0,
    createdAt: "2026-11-13T14:22:00.000Z",
    items: [
      { name: "Teh Manis Banget", qty: 4, price: 45.0, size: "M", ice: "50" },
      { name: "Teh Mabok", qty: 4, price: 45.0, size: "M", ice: "30" },
      { name: "Truffle Burrata Margherita", qty: 2, price: 18.5 },
      { name: "Crispy Calamari Rings", qty: 2, price: 12.0 },
    ],
  },
  {
    id: "t-2",
    orderNumber: "Order #12320",
    orderType: "Dine in",
    tableOrChannel: "Dine in - Table 2",
    timeAgo: "2 Minutes ago",
    itemsCount: 2,
    status: "Ready",
    total: 90.0,
    createdAt: "2026-11-13T14:20:00.000Z",
    items: [
      { name: "Teh Kacang Hijau", qty: 2, price: 45.0, size: "M", ice: "50" },
    ],
  },
  {
    id: "t-3",
    orderNumber: "Order #12325",
    orderType: "Dine in",
    tableOrChannel: "Dine in - Table 6",
    timeAgo: "4 Minutes ago",
    itemsCount: 5,
    status: "Ready",
    total: 112.5,
    createdAt: "2026-11-13T14:18:00.000Z",
    items: [
      { name: "Teh Merah", qty: 2, price: 42.0, size: "L", ice: "50" },
      { name: "Truffle Wagyu Melt Burger", qty: 2, price: 16.5 },
      { name: "Truffle Parmesan Fries", qty: 1, price: 8.5 },
    ],
  },
  {
    id: "t-4",
    orderNumber: "Order #12330",
    orderType: "Take Away",
    tableOrChannel: "Take Away - Counter #12",
    timeAgo: "7 Minutes ago",
    itemsCount: 3,
    status: "Ready",
    total: 76.5,
    createdAt: "2026-11-13T14:15:00.000Z",
    items: [
      { name: "Caramel Java Tea", qty: 1, price: 48.0, size: "M", ice: "50" },
      { name: "Pepperoni Diavola Crisp", qty: 1, price: 17.0 },
      { name: "Classic Caesar Salad", qty: 1, price: 11.0 },
    ],
  },
  {
    id: "t-5",
    orderNumber: "Order #12334",
    orderType: "Delivery",
    tableOrChannel: "Delivery - Grab Express",
    timeAgo: "10 Minutes ago",
    itemsCount: 4,
    status: "Ready",
    total: 89.0,
    createdAt: "2026-11-13T14:12:00.000Z",
    items: [
      { name: "Teh Jawa", qty: 2, price: 40.0, size: "M", ice: "30" },
      { name: "Wild Mushroom Truffle Soup", qty: 1, price: 9.5 },
    ],
  },
];

interface POSTabProps {
  onNavigateTab?: (tab: any) => void;
  searchFilter?: string;
}

export default function POSTab({
  onNavigateTab: _onNavigateTab,
  searchFilter = "",
}: POSTabProps) {
  const { placeOrder } = useOrders();
  const { t, isKhmer } = useLanguage();

  // Order Line Tab filter
  const [orderLineFilter, setOrderLineFilter] = useState<
    "All" | "Dine in" | "Take Away" | "Delivery"
  >("All");

  // Menu Category Tab filter
  const [menuCategoryFilter, setMenuCategoryFilter] = useState<string>("All");

  // Menu search & sorting
  const [searchQuery, setSearchQuery] = useState(searchFilter || "");

  // Sync with searchFilter prop from AdminHeader / parent
  useEffect(() => {
    if (searchFilter !== undefined && searchFilter !== null) {
      setSearchQuery(searchFilter);
    }
  }, [searchFilter]);

  // Dynamic dishes inventory: loads from localStorage if available, merged with INITIAL_MENU
  const [allMenuDishes, setAllMenuDishes] = useState<POSMenuItem[]>(INITIAL_MENU);

  useEffect(() => {
    try {
      const stored = localStorage.getItem("tastybyte_admin_dishes_v2");
      if (stored) {
        const parsed = JSON.parse(stored);
        if (Array.isArray(parsed) && parsed.length > 0) {
          const mapped: POSMenuItem[] = parsed.map((d: any) => {
            let cat: POSMenuItem["category"] = "Main Course";
            const c = (d.category || "").toLowerCase();
            if (
              c.includes("drink") ||
              c.includes("tea") ||
              c.includes("beverage") ||
              c.includes("coffee") ||
              c.includes("juice")
            ) {
              cat = "Drink";
            } else if (
              c.includes("appetizer") ||
              c.includes("side") ||
              c.includes("snack") ||
              c.includes("fries")
            ) {
              cat = "Appetizer";
            } else if (c.includes("soup")) {
              cat = "Soups";
            } else if (c.includes("salad")) {
              cat = "Salad";
            } else {
              cat = "Main Course";
            }
            return {
              id: d.id,
              name: d.name,
              category: cat,
              price: Number(d.price) || 15.0,
              availableStock: Number(d.stock) || 20,
              imageUrl:
                d.imageUrl ||
                "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=400&q=80",
              popular: Boolean(d.popular || (d.rating && d.rating >= 4.8)),
            };
          });

          const existingIds = new Set(mapped.map((m) => m.id));
          const uniqueInitial = INITIAL_MENU.filter((m) => !existingIds.has(m.id));
          setAllMenuDishes([...mapped, ...uniqueInitial]);
        }
      }
    } catch {
      // ignore
    }
  }, []);

  const [sortOption, setSortOption] = useState<
    "Popular" | "PriceLow" | "PriceHigh" | "Newest"
  >("Popular");

  // Active tickets in Order Line
  const [tickets, setTickets] = useState<POSOrderTicket[]>(INITIAL_TICKETS);

  // Card customization state: keyed by dish id { cupSize, iceLevel, amount }
  const [cardCustomizations, setCardCustomizations] = useState<
    Record<string, { size: "S" | "M" | "L"; ice: "20" | "30" | "50"; amount: number }>
  >({
    "tea-1": { size: "M", ice: "50", amount: 5 },
    "tea-2": { size: "M", ice: "50", amount: 10 },
    "tea-3": { size: "M", ice: "50", amount: 24 },
  });

  // Current Live POS Cart (Right Panel)
  const [cart, setCart] = useState<CartItem[]>([]);
  const [orderType, setOrderType] = useState<"Dine in" | "Take Away" | "Delivery">(
    "Dine in"
  );
  const [selectedTable, setSelectedTable] = useState("Table 4");
  const [paymentMethod, setPaymentMethod] = useState<"Cash" | "KHQR" | "Card">(
    "Cash"
  );
  const [cashTendered, setCashTendered] = useState<number | "">("");
  const [selectedCurrency, setSelectedCurrency] = useState<POSCurrencyCode>("USD");

  // Modals
  const [inspectingTicket, setInspectingTicket] =
    useState<POSOrderTicket | null>(null);
  const [isRecentOrdersModalOpen, setIsRecentOrdersModalOpen] = useState(false);
  const [isManageTableModalOpen, setIsManageTableModalOpen] = useState(false);
  const [receiptTicket, setReceiptTicket] = useState<POSOrderTicket | null>(
    null
  );
  const [receiptViewType, setReceiptViewType] = useState<
    "thermal" | "invoice" | "kot"
  >("thermal");
  const [copiedReceipt, setCopiedReceipt] = useState(false);

  // Toast
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const triggerToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  // Safe Date parsing helpers for POS receipts & tickets
  const getTicketDate = (dateVal?: string): Date => {
    if (!dateVal || dateVal === "Invalid Date" || dateVal === "null" || dateVal === "undefined") {
      return new Date();
    }
    const direct = new Date(dateVal);
    if (!isNaN(direct.getTime())) return direct;
    const cleaned = dateVal.replace("•", " ").trim();
    const cleanedDate = new Date(cleaned);
    if (!isNaN(cleanedDate.getTime())) return cleanedDate;
    return new Date();
  };

  const formatTicketDate = (dateVal?: string): string => {
    try {
      const d = getTicketDate(dateVal);
      const res = d.toLocaleDateString("en-GB").replace(/\//g, "-");
      return res === "Invalid Date"
        ? new Date().toLocaleDateString("en-GB").replace(/\//g, "-")
        : res;
    } catch {
      return new Date().toLocaleDateString("en-GB").replace(/\//g, "-");
    }
  };

  const formatTicketTime = (dateVal?: string): string => {
    try {
      const d = getTicketDate(dateVal);
      const res = d.toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
      });
      return res === "Invalid Date"
        ? new Date().toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
            hour12: false,
          })
        : res;
    } catch {
      return new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
      });
    }
  };

  // Lock background scrolling whenever any POS modal is open
  const isAnyModalOpen = Boolean(
    receiptTicket ||
    inspectingTicket ||
    isRecentOrdersModalOpen ||
    isManageTableModalOpen
  );

  useEffect(() => {
    if (!isAnyModalOpen) return;

    const originalBodyOverflow = document.body.style.overflow;
    const originalHtmlOverflow = document.documentElement.style.overflow;
    const originalBodyPaddingRight = document.body.style.paddingRight;

    // Calculate scrollbar width to prevent layout shift when scrollbar is hidden
    const scrollbarWidth =
      window.innerWidth - document.documentElement.clientWidth;

    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";
    if (scrollbarWidth > 0) {
      document.body.style.paddingRight = `${scrollbarWidth}px`;
    }

    return () => {
      document.body.style.overflow = originalBodyOverflow;
      document.documentElement.style.overflow = originalHtmlOverflow;
      document.body.style.paddingRight = originalBodyPaddingRight;
    };
  }, [isAnyModalOpen]);


  // Helper for per-card customization
  const getCardOptions = (dishId: string) => {
    return (
      cardCustomizations[dishId] || {
        size: "M",
        ice: "50",
        amount: 1,
      }
    );
  };

  const updateCardOption = (
    dishId: string,
    field: "size" | "ice" | "amount",
    val: any
  ) => {
    const current = getCardOptions(dishId);
    const newAmount = field === "amount" ? Math.max(1, val) : current.amount;
    setCardCustomizations({
      ...cardCustomizations,
      [dishId]: {
        ...current,
        [field]: field === "amount" ? newAmount : val,
      },
    });
  };

  // Add Item to POS Cart
  const handleAddToCart = (dish: POSMenuItem) => {
    const opts = getCardOptions(dish.id);
    const existingIndex = cart.findIndex(
      (item) =>
        item.id === dish.id &&
        item.size === opts.size &&
        item.ice === opts.ice
    );

    if (existingIndex > -1) {
      const updated = [...cart];
      updated[existingIndex].qty += opts.amount;
      setCart(updated);
    } else {
      setCart([
        ...cart,
        {
          id: dish.id,
          name: dish.name,
          price: dish.price,
          qty: opts.amount,
          size: opts.size,
          ice: opts.ice,
          imageUrl: dish.imageUrl,
        },
      ]);
    }

    playChime("add");
    triggerToast(`Added ${opts.amount}x ${dish.name} to POS Cart`);
  };

  // Remove / Decrement from cart
  const updateCartQty = (index: number, delta: number) => {
    const updated = [...cart];
    updated[index].qty += delta;
    if (updated[index].qty <= 0) {
      updated.splice(index, 1);
    }
    setCart(updated);
  };

  const removeCartItem = (index: number) => {
    const updated = [...cart];
    updated.splice(index, 1);
    setCart(updated);
  };

  // Complete Order Ticket in Order Line ("It's Done ⚡")
  const handleMarkTicketDone = (ticketId: string) => {
    playChime("done");
    const target = tickets.find((t) => t.id === ticketId);
    setTickets((prev) => prev.filter((t) => t.id !== ticketId));
    triggerToast(
      `⚡ ${target?.orderNumber || "Order"} marked served and completed!`
    );
  };

  // Calculate Cart totals
  const subtotal = useMemo(() => {
    return cart.reduce((acc, item) => acc + item.price * item.qty, 0);
  }, [cart]);

  const tax = subtotal * 0.1; // 10%
  const grandTotal = subtotal + tax;

  const currentCurrency = POS_CURRENCIES[selectedCurrency];

  const formatMoney = (
    usdAmount: number,
    targetCurrency: POSCurrencyCode = selectedCurrency
  ) => {
    const curr = POS_CURRENCIES[targetCurrency] || POS_CURRENCIES.USD;
    const val = usdAmount * curr.rateFromUSD;
    if (targetCurrency === "KHR") {
      const rounded = Math.round(val / 100) * 100;
      return `${rounded.toLocaleString()} KHR`;
    }
    if (curr.noDecimals) {
      return `${curr.symbol}${Math.round(val).toLocaleString()}`;
    }
    return `${curr.symbol}${val.toFixed(2)}`;
  };

  const getConvertedVal = (
    usdAmount: number,
    targetCurrency: POSCurrencyCode = selectedCurrency
  ) => {
    const curr = POS_CURRENCIES[targetCurrency] || POS_CURRENCIES.USD;
    if (targetCurrency === "KHR") {
      return Math.round((usdAmount * curr.rateFromUSD) / 100) * 100;
    }
    if (curr.noDecimals) {
      return Math.round(usdAmount * curr.rateFromUSD);
    }
    return Number((usdAmount * curr.rateFromUSD).toFixed(2));
  };

  // Checkout and place POS order
  const handleCompleteOrder = () => {
    if (cart.length === 0) {
      triggerToast("POS cart is empty. Please add items first.");
      return;
    }

    const newOrderNum = `Order #${Math.floor(10000 + Math.random() * 90000)}`;
    const subtotalVal = subtotal;
    const taxVal = tax;
    const totalVal = grandTotal;

    const currConf = POS_CURRENCIES[selectedCurrency];
    const convertedTotalVal = getConvertedVal(totalVal, selectedCurrency);
    const tenderedInCurr =
      paymentMethod === "Cash" && typeof cashTendered === "number" && cashTendered > 0
        ? cashTendered
        : convertedTotalVal;
    const changeInCurr = Math.max(0, tenderedInCurr - convertedTotalVal);
    const changeInUSD =
      currConf.rateFromUSD > 0
        ? Number((changeInCurr / currConf.rateFromUSD).toFixed(2))
        : 0;

    const now = new Date();
    const formattedCreatedAt = now.toISOString();

    const newTicket: POSOrderTicket = {
      id: `ticket-${Date.now()}`,
      orderNumber: newOrderNum,
      orderType: orderType,
      tableOrChannel:
        orderType === "Dine in"
          ? `Dine in - ${selectedTable}`
          : orderType === "Take Away"
          ? "Take Away - Counter"
          : "Delivery - Expedited",
      timeAgo: "Just now",
      itemsCount: cart.reduce((acc, item) => acc + item.qty, 0),
      status: "Ready",
      total: totalVal,
      currency: selectedCurrency,
      currencySymbol: currConf.symbol,
      currencyRate: currConf.rateFromUSD,
      convertedTotal: convertedTotalVal,
      subtotal: subtotalVal,
      tax: taxVal,
      paymentMethod:
        paymentMethod === "KHQR"
          ? currConf.qrName
          : paymentMethod === "Card"
          ? "Credit/Debit Card"
          : `Cash (${currConf.symbol})`,
      cashTendered: Number((tenderedInCurr / currConf.rateFromUSD).toFixed(2)),
      cashTenderedCurrency: tenderedInCurr,
      changeDue: changeInUSD,
      changeDueCurrency: changeInCurr,
      createdAt: formattedCreatedAt,
      cashierName: "Sarah Connor (POS #01)",
      items: cart.map((item) => ({
        name: item.name,
        qty: item.qty,
        price: item.price,
        size: item.size,
        ice: item.ice,
      })),
    };

    // Prepend to tickets
    setTickets([newTicket, ...tickets]);

    // Also register in main app OrderContext if available
    try {
      if (placeOrder) {
        placeOrder(
          cart.map((item) => ({
            id: item.id,
            name: `${item.name} (${item.size}, ${item.ice}% Ice)`,
            category: "POS",
            price: item.price,
            quantity: item.qty,
            imageUrl: item.imageUrl,
          })),
          {
            subtotal,
            discountPercent: 0,
            discountAmount: 0,
            deliveryFee: 0,
            tax,
            total: grandTotal,
            paymentMethod:
              paymentMethod === "KHQR" ? "ABA Mobile / KHQR" : paymentMethod,
            paymentStatus: "Paid",
          },
          {
            name:
              orderType === "Dine in"
                ? `Dine-in (${selectedTable})`
                : "Walk-in Customer",
            phone: "+855 12 000 000",
            address:
              orderType === "Dine in"
                ? `TastyByte POS - ${selectedTable}`
                : "POS Takeaway / Express",
          }
        );
      }
    } catch {
      // ignore
    }

    playChime("paid");
    setReceiptTicket(newTicket);
    setCart([]);
    setCashTendered("");
    triggerToast(`🎉 ${newOrderNum} paid and dispatched successfully!`);
  };

  // Helper to copy text receipt summary
  const handleCopyReceiptText = (ticket: POSOrderTicket) => {
    const text = `
              CASH RECEIPT
       Adress: Preah Monivong Blvd, Phnom Penh
             Tel: +855 12 888 999
---------------------------------------------
Date: ${new Date().toLocaleDateString("en-GB").replace(/\//g, "-")}                        ${new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", hour12: false })}
Receipt: ${ticket.orderNumber}          ${ticket.tableOrChannel}
---------------------------------------------
${ticket.items
  .map(
    (it) =>
      `${(it.qty > 1 ? `${it.qty}x ` : "") + it.name}`.padEnd(36).slice(0, 36) +
      ` ${(it.qty * it.price).toFixed(2).padStart(8)}`
  )
  .join("\n")}
---------------------------------------------
Total                                ${(ticket.total).toFixed(2).padStart(8)}
Sub-total                            ${(ticket.subtotal || ticket.total * 0.9).toFixed(2).padStart(8)}
Sales Tax                            ${(ticket.tax || ticket.total * 0.1).toFixed(2).padStart(8)}
Balance                              ${(ticket.total).toFixed(2).padStart(8)}

                 THANK YOU
             *${ticket.orderNumber.replace(/[^0-9]/g, "") || "34476"}*
`.trim();

    navigator.clipboard.writeText(text);
    setCopiedReceipt(true);
    triggerToast("📋 Receipt summary copied to clipboard!");
    setTimeout(() => setCopiedReceipt(false), 2000);
  };

  // Helper to download text receipt file
  const handleDownloadReceipt = (ticket: POSOrderTicket) => {
    const text = `
              CASH RECEIPT
       Adress: Preah Monivong Blvd, Phnom Penh
             Tel: +855 12 888 999
---------------------------------------------
Date: ${new Date().toLocaleDateString("en-GB").replace(/\//g, "-")}                        ${new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", hour12: false })}
Receipt: ${ticket.orderNumber}          ${ticket.tableOrChannel}
---------------------------------------------
${ticket.items
  .map(
    (it) =>
      `${(it.qty > 1 ? `${it.qty}x ` : "") + it.name}`.padEnd(36).slice(0, 36) +
      ` ${(it.qty * it.price).toFixed(2).padStart(8)}`
  )
  .join("\n")}
---------------------------------------------
Total                                ${(ticket.total).toFixed(2).padStart(8)}
Sub-total                            ${(ticket.subtotal || ticket.total * 0.9).toFixed(2).padStart(8)}
Sales Tax                            ${(ticket.tax || ticket.total * 0.1).toFixed(2).padStart(8)}
Balance                              ${(ticket.total).toFixed(2).padStart(8)}

                 THANK YOU
             *${ticket.orderNumber.replace(/[^0-9]/g, "") || "34476"}*
`.trim();

    const element = document.createElement("a");
    const file = new Blob([text], { type: "text/plain" });
    element.href = URL.createObjectURL(file);
    element.download = `${ticket.orderNumber.replace(/[^a-zA-Z0-9]/g, "_")}_receipt.txt`;
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
    triggerToast("💾 Receipt slip downloaded!");
  };

  // Filtered tickets in Order Line with search support
  const filteredTickets = useMemo(() => {
    let list = tickets;
    if (orderLineFilter !== "All") {
      list = list.filter((t) => t.orderType === orderLineFilter);
    }

    const q = searchQuery.trim().toLowerCase();
    if (q) {
      const matched = list.filter(
        (t) =>
          t.orderNumber.toLowerCase().includes(q) ||
          t.tableOrChannel.toLowerCase().includes(q) ||
          t.status.toLowerCase().includes(q) ||
          t.items.some((it) => it.name.toLowerCase().includes(q))
      );
      if (matched.length > 0) {
        return matched;
      }
    }

    return list;
  }, [tickets, orderLineFilter, searchQuery]);

  // Category counts reflecting active search query
  const getCategoryCount = (category: string) => {
    const q = searchQuery.trim().toLowerCase();
    return allMenuDishes.filter((d) => {
      const matchCat =
        category === "All" ||
        d.category.toLowerCase() === category.toLowerCase();
      if (!q) return matchCat;
      const matchQuery =
        d.name.toLowerCase().includes(q) ||
        d.category.toLowerCase().includes(q) ||
        d.price.toString().includes(q);
      return matchCat && matchQuery;
    }).length;
  };

  // Filtered menu dishes (search across allMenuDishes with name, category, and price matching)
  const filteredMenu = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    return allMenuDishes
      .filter((dish) => {
        // Search Filter
        if (q) {
          const matchesName = dish.name.toLowerCase().includes(q);
          const matchesCategory = dish.category.toLowerCase().includes(q);
          const matchesPrice = dish.price.toString().includes(q);
          const matchesQuery = matchesName || matchesCategory || matchesPrice;

          // If category filter is "All", return true if matches query
          if (menuCategoryFilter === "All") {
            return matchesQuery;
          }

          // If a specific category tab is active:
          // Include if it belongs to this category AND matches query,
          // OR if dish name directly matches the search query, prioritize it so users find it!
          return (
            matchesQuery &&
            (dish.category.toLowerCase() ===
              menuCategoryFilter.toLowerCase() ||
              matchesName)
          );
        }

        // Category tab filter (when no search query)
        if (
          menuCategoryFilter !== "All" &&
          dish.category.toLowerCase() !== menuCategoryFilter.toLowerCase()
        ) {
          return false;
        }

        return true;
      })
      .sort((a, b) => {
        if (sortOption === "Popular")
          return (b.popular ? 1 : 0) - (a.popular ? 1 : 0);
        if (sortOption === "PriceLow") return a.price - b.price;
        if (sortOption === "PriceHigh") return b.price - a.price;
        return 0;
      });
  }, [allMenuDishes, menuCategoryFilter, searchQuery, sortOption]);

  const tablesList = [
    { id: "Table 1", status: "Available" },
    { id: "Table 2", status: "Occupied", order: "#12320" },
    { id: "Table 3", status: "Available" },
    { id: "Table 4", status: "Occupied", order: "#12314" },
    { id: "Table 5", status: "Available" },
    { id: "Table 6", status: "Occupied", order: "#12325" },
    { id: "Table 7", status: "Reserved" },
    { id: "Table 8", status: "Available" },
    { id: "Table 9", status: "Available" },
    { id: "Table 10", status: "Available" },
    { id: "Table 11", status: "Reserved" },
    { id: "Table 12", status: "Available" },
  ];

  return (
    <div className="bg-[#f3f6fa] rounded-3xl border border-gray-200/80 shadow-sm flex flex-col xl:flex-row overflow-hidden min-h-[920px] relative font-sans text-gray-800">
      {/* Toast Alert */}
      {toastMessage && (
        <div className="fixed top-20 right-6 z-50 flex items-center gap-2.5 px-4 py-3 rounded-2xl bg-slate-900 text-white text-xs font-semibold shadow-2xl border border-slate-700 animate-modalPop">
          <Sparkles className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* ══════════════════════════════════════════════════════════
          MAIN CANVAS: ORDER LINE & MENU (GREEN THEME)
      ══════════════════════════════════════════════════════════ */}
      <main className="flex-1 flex flex-col min-w-0 p-4 sm:p-6 lg:p-7 space-y-6 overflow-y-auto">
        {/* ── BREADCRUMBS NAVIGATION & QUICK ACTIONS ── */}
        <section className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white/90 backdrop-blur-xs px-4 py-3 rounded-2xl border border-gray-200/80 shadow-2xs">
          <nav aria-label="Breadcrumb" className="flex items-center flex-wrap gap-2 text-xs">
            <Link
              href="/admin"
              className="flex items-center gap-1.5 font-semibold text-gray-500 hover:text-emerald-700 transition-colors"
            >
              <Home className="w-3.5 h-3.5 text-gray-400" />
              <span>{isKhmer ? "ផ្ទាំងគ្រប់គ្រង" : "Admin"}</span>
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-gray-300 shrink-0" />
            <Link
              href="/pos"
              className="font-medium text-gray-500 hover:text-emerald-700 transition-colors"
            >
              {t("admin.pos", "POS Terminal")}
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-gray-300 shrink-0" />
            <span className="inline-flex items-center gap-1.5 font-bold text-emerald-700 bg-emerald-50 border border-emerald-200/80 px-2.5 py-0.5 rounded-full">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              {isKhmer ? "ការបញ្ជាទិញ & ម៉ឺនុយផ្ទាល់" : "Live Order & Menu"}
            </span>
          </nav>

          <div className="flex items-center gap-2 self-start sm:self-auto shrink-0">
            <button
              onClick={() => setIsManageTableModalOpen(true)}
              className="px-3.5 py-1.5 bg-gray-50 hover:bg-emerald-50 text-gray-700 hover:text-emerald-800 text-xs font-semibold rounded-xl border border-gray-200/90 shadow-2xs flex items-center gap-1.5 transition-all cursor-pointer hover:border-emerald-300"
            >
              <Rocket className="w-3.5 h-3.5 text-emerald-600" />
              <span>{isKhmer ? "គ្រប់គ្រងតុ" : "Manage Table"}</span>
            </button>

            <button
              onClick={() => setIsRecentOrdersModalOpen(true)}
              className="px-3.5 py-1.5 bg-gray-50 hover:bg-emerald-50 text-gray-700 hover:text-emerald-800 text-xs font-semibold rounded-xl border border-gray-200/90 shadow-2xs flex items-center gap-2 transition-all cursor-pointer hover:border-emerald-300"
            >
              <Clock className="w-3.5 h-3.5 text-emerald-600" />
              <span>{isKhmer ? "ការបញ្ជាទិញថ្មីៗ" : "Recent Orders"}</span>
              <MoreHorizontal className="w-4 h-4 text-gray-400" />
            </button>
          </div>
        </section>

        {/* ── BOTTOM SECTION: MENU & ITEMS (GREEN THEME) ── */}
        <section className="space-y-4">
          {/* Header Row: Menu title, Search Bar, Popular Dropdown */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
            <h2 className="text-xl sm:text-2xl font-black text-gray-900 tracking-tight">
              {t("admin.pos_menu", "Menu")}
            </h2>

            <div className="flex items-center gap-3">
              {/* Pill Search bar with instant real-time response & clear button */}
              <div className="relative w-full sm:w-72">
                <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={isKhmer ? "ស្វែងរកម្ហូប ភេសជ្ជៈ តម្លៃ..." : "Search dishes, drinks, price..."}
                  className="w-full pl-9 pr-8 py-2 bg-white text-xs text-gray-800 placeholder:text-gray-400 rounded-full border border-gray-200/90 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 outline-none transition-all shadow-2xs"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery("")}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-700 cursor-pointer p-0.5"
                    title="Clear search"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>

              {/* Popular Dropdown */}
              <select
                value={sortOption}
                onChange={(e) => setSortOption(e.target.value as any)}
                className="px-3.5 py-2 bg-white text-xs font-semibold text-gray-700 rounded-xl border border-gray-200/90 shadow-2xs outline-none cursor-pointer focus:border-emerald-500"
              >
                <option value="Popular">Popular •••</option>
                <option value="PriceLow">Price: Low to High</option>
                <option value="PriceHigh">Price: High to Low</option>
              </select>
            </div>
          </div>

          {/* Active Search Result Summary */}
          {searchQuery.trim() && (
            <div className="flex items-center justify-between bg-emerald-50/90 border border-emerald-200/90 px-4 py-2.5 rounded-2xl text-xs text-emerald-950 shadow-2xs animate-fadeIn">
              <div className="flex items-center gap-2">
                <Search className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>
                  Showing results for &quot;<strong>{searchQuery}</strong>&quot; ({filteredMenu.length}{" "}
                  {filteredMenu.length === 1 ? "dish" : "dishes"} found)
                </span>
              </div>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery("");
                  setMenuCategoryFilter("All");
                }}
                className="text-emerald-700 hover:text-emerald-900 font-bold underline cursor-pointer text-[11px]"
              >
                Clear Search
              </button>
            </div>
          )}

          {/* Menu Category Navigation Tabs in GREEN */}
          <div className="flex items-center gap-6 border-b border-gray-200/80 text-xs font-semibold overflow-x-auto pb-1">
            <button
              onClick={() => setMenuCategoryFilter("All")}
              className={`pb-3 flex items-center gap-1.5 transition-all cursor-pointer relative shrink-0 ${
                menuCategoryFilter === "All"
                  ? "text-emerald-700 font-bold"
                  : "text-gray-500 hover:text-gray-800"
              }`}
            >
              <span>All</span>
              <span
                className={`px-1.5 py-0.2 rounded-full text-[10px] font-black ${
                  menuCategoryFilter === "All"
                    ? "bg-emerald-600 text-white"
                    : "bg-gray-100 text-gray-500"
                }`}
              >
                {getCategoryCount("All")}
              </span>
              {menuCategoryFilter === "All" && (
                <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-emerald-600 rounded-full" />
              )}
            </button>

            {["Main Course", "Appetizer", "Soups", "Salad", "Drink"].map(
              (cat) => (
                <button
                  key={cat}
                  onClick={() => setMenuCategoryFilter(cat)}
                  className={`pb-3 transition-all cursor-pointer relative shrink-0 flex items-center gap-1.5 ${
                    menuCategoryFilter === cat
                      ? "text-emerald-700 font-bold"
                      : "text-gray-500 hover:text-gray-800"
                  }`}
                >
                  <span>{cat}</span>
                  <span
                    className={`px-1.5 py-0.2 rounded-full text-[10px] font-bold ${
                      menuCategoryFilter === cat
                        ? "bg-emerald-100 text-emerald-800"
                        : "bg-gray-100 text-gray-500"
                    }`}
                  >
                    {getCategoryCount(cat)}
                  </span>
                  {menuCategoryFilter === cat && (
                    <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-emerald-600 rounded-full" />
                  )}
                </button>
              )
            )}
          </div>

          {/* Menu Cards Grid in GREEN (matching screenshot) */}
          {filteredMenu.length === 0 ? (
            <div className="bg-white rounded-3xl p-10 border border-gray-200 text-center space-y-3.5 shadow-2xs animate-fadeIn">
              <div className="w-14 h-14 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto shadow-inner">
                <Search className="w-7 h-7 text-emerald-600" />
              </div>
              <div className="space-y-1">
                <h3 className="text-base font-black text-gray-900">
                  No menu items found matching &quot;{searchQuery}&quot;
                </h3>
                <p className="text-xs text-gray-500 max-w-sm mx-auto">
                  Try checking for typos or searching a general keyword like &quot;Tea&quot;, &quot;Burger&quot;, &quot;Pizza&quot;, &quot;Sushi&quot;, or &quot;Salad&quot;.
                </p>
              </div>
              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery("");
                    setMenuCategoryFilter("All");
                  }}
                  className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-xl shadow-xs transition-all cursor-pointer"
                >
                  Clear Search & View All Menu
                </button>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 2xl:grid-cols-3 gap-4">
            {filteredMenu.map((dish) => {
              const opts = getCardOptions(dish.id);
              const isBeverage = dish.category === "Drink";

              return (
                <div
                  key={dish.id}
                  className="bg-white rounded-3xl p-4 sm:p-5 border border-gray-200/80 shadow-xs flex flex-col justify-between space-y-4 hover:shadow-md hover:border-emerald-200 transition-all"
                >
                  {/* Top: Image Thumbnail + Dish Title + Stock + Price */}
                  <div className="flex items-start gap-3.5">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={dish.imageUrl}
                      alt={dish.name}
                      className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl object-cover shrink-0 border border-gray-100"
                    />

                    <div className="min-w-0 flex-1">
                      <h4 className="text-sm font-black text-gray-900 truncate">
                        {dish.name}
                      </h4>
                      <div className="text-[11px] text-gray-400 mt-0.5 font-medium">
                        {dish.availableStock} Available
                      </div>
                      <div className="text-base font-black text-emerald-700 mt-1">
                        ${dish.price.toFixed(2)}
                      </div>
                    </div>
                  </div>

                  {/* Middle Options: Cup Size & Ice Level in GREEN */}
                  <div className="grid grid-cols-2 gap-3 pt-1 text-xs">
                    {/* Cup Size Selector */}
                    <div className="space-y-1.5">
                      <span className="text-[11px] font-semibold text-gray-500 block">
                        {isBeverage ? "Cup Size" : "Portion"}
                      </span>
                      <div className="flex items-center gap-1.5">
                        {(["S", "M", "L"] as const).map((size) => (
                          <button
                            key={size}
                            type="button"
                            onClick={() =>
                              updateCardOption(dish.id, "size", size)
                            }
                            className={`w-7 h-7 rounded-full text-[11px] font-bold transition-all cursor-pointer flex items-center justify-center ${
                              opts.size === size
                                ? "bg-emerald-100 text-emerald-800 border border-emerald-300 ring-2 ring-emerald-500/20"
                                : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                            }`}
                          >
                            {size}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Ice Level Selector */}
                    <div className="space-y-1.5">
                      <span className="text-[11px] font-semibold text-gray-500 block">
                        {isBeverage ? "Ice Level" : "Spice"}
                      </span>
                      <div className="flex items-center gap-1.5">
                        {(["20", "30", "50"] as const).map((ice) => (
                          <button
                            key={ice}
                            type="button"
                            onClick={() =>
                              updateCardOption(dish.id, "ice", ice)
                            }
                            className={`w-7 h-7 rounded-full text-[10px] font-bold transition-all cursor-pointer flex items-center justify-center ${
                              opts.ice === ice
                                ? "bg-emerald-100 text-emerald-800 border border-emerald-300 ring-2 ring-emerald-500/20"
                                : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                            }`}
                          >
                            {ice}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Quantity Stepper & Add to Cart button in GREEN */}
                  <div className="space-y-3 pt-1">
                    <div className="space-y-1">
                      <span className="text-[11px] font-semibold text-gray-500 block">
                        Amount
                      </span>
                      <div className="flex items-center justify-between bg-gray-50 p-1.5 rounded-2xl border border-gray-200/80">
                        <button
                          type="button"
                          onClick={() =>
                            updateCardOption(
                              dish.id,
                              "amount",
                              opts.amount - 1
                            )
                          }
                          className="w-7 h-7 rounded-xl bg-gray-200 hover:bg-gray-300 text-gray-700 flex items-center justify-center cursor-pointer transition-colors"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="text-xs font-black text-gray-900 px-3">
                          {opts.amount}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            updateCardOption(
                              dish.id,
                              "amount",
                              opts.amount + 1
                            )
                          }
                          className="w-7 h-7 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white flex items-center justify-center cursor-pointer transition-colors shadow-2xs"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleAddToCart(dish)}
                      className="w-full py-2.5 rounded-2xl bg-emerald-600 hover:bg-emerald-700 active:scale-[0.98] text-white text-xs font-black shadow-xs transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                    >
                      <span>{isKhmer ? "បន្ថែមទៅកន្ត្រក" : "Add To Cart"}</span>
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
          )}
        </section>
      </main>

      {/* ══════════════════════════════════════════════════════════
          RIGHT PANEL: LIVE POS CART & BILL RECEIPT (GREEN THEME)
      ══════════════════════════════════════════════════════════ */}
      <aside className="w-full xl:w-96 bg-white border-t xl:border-t-0 xl:border-l border-gray-100 flex flex-col shrink-0 p-5 space-y-4 overflow-y-auto">
        <div className="space-y-4">
          {/* Header */}
          <div className="flex items-center justify-between pb-3 border-b border-gray-100">
            <div className="flex items-center gap-2">
              <Receipt className="w-5 h-5 text-emerald-600" />
              <h3 className="text-base font-black text-gray-900 tracking-tight">
                {t("admin.current_order", "Current Order")}
              </h3>
            </div>
            <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-200">
              {cart.reduce((acc, i) => acc + i.qty, 0)} {isKhmer ? "មុខ" : "Items"}
            </span>
          </div>

          {/* Dining / Table Selector */}
          <div className="space-y-2">
            <div className="grid grid-cols-3 gap-1 bg-gray-100 p-1 rounded-xl text-xs font-semibold">
              {(["Dine in", "Take Away", "Delivery"] as const).map((type) => (
                <button
                  key={type}
                  onClick={() => setOrderType(type)}
                  className={`py-1.5 rounded-lg transition-all cursor-pointer text-center ${
                    orderType === type
                      ? "bg-white text-emerald-900 shadow-2xs font-bold"
                      : "text-gray-500 hover:text-gray-900"
                  }`}
                >
                  {type === "Dine in"
                    ? t("admin.dine_in", "Dine in")
                    : type === "Take Away"
                    ? t("admin.take_away", "Take Away")
                    : t("admin.delivery", "Delivery")}
                </button>
              ))}
            </div>

            {orderType === "Dine in" && (
              <div className="flex items-center justify-between px-3 py-2 bg-emerald-50/60 rounded-xl border border-emerald-200/80 text-xs">
                <span className="text-emerald-900 font-medium">Assigned Table:</span>
                <select
                  value={selectedTable}
                  onChange={(e) => setSelectedTable(e.target.value)}
                  className="bg-transparent font-bold text-emerald-700 outline-none cursor-pointer"
                >
                  {tablesList.map((t) => (
                    <option key={t.id} value={t.id}>
                      {t.id} {t.status !== "Available" ? `(${t.status})` : ""}
                    </option>
                  ))}
                </select>
              </div>
            )}
          </div>

          {/* Cart Items List */}
          <div className="space-y-2.5 max-h-[300px] overflow-y-auto pr-1">
            {cart.length === 0 ? (
              <div className="py-12 text-center text-xs text-gray-400 space-y-2">
                <ShoppingBag className="w-8 h-8 text-gray-300 mx-auto stroke-1" />
                <p>No items added yet. Click &quot;Add To Cart&quot; on menu cards.</p>
              </div>
            ) : (
              cart.map((item, index) => (
                <div
                  key={`${item.id}-${item.size}-${item.ice}`}
                  className="p-3 bg-gray-50 rounded-2xl border border-gray-200/60 flex items-center justify-between gap-3 text-xs"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={item.imageUrl}
                      alt={item.name}
                      className="w-10 h-10 rounded-xl object-cover shrink-0"
                    />
                    <div className="min-w-0">
                      <div className="font-bold text-gray-900 truncate">
                        {item.name}
                      </div>
                      <div className="text-[10px] text-gray-400 font-medium">
                        Size: {item.size} · Ice: {item.ice}%
                      </div>
                      <div className="text-xs font-bold text-emerald-700 mt-0.5">
                        ${(item.price * item.qty).toFixed(2)}
                      </div>
                    </div>
                  </div>

                  {/* Quantity Stepper */}
                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      onClick={() => updateCartQty(index, -1)}
                      className="w-6 h-6 rounded-lg bg-gray-200 hover:bg-gray-300 text-gray-700 flex items-center justify-center cursor-pointer"
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <span className="w-5 text-center font-bold text-gray-900 text-xs">
                      {item.qty}
                    </span>
                    <button
                      onClick={() => updateCartQty(index, 1)}
                      className="w-6 h-6 rounded-lg bg-emerald-600 text-white flex items-center justify-center cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => removeCartItem(index)}
                      className="text-gray-400 hover:text-rose-500 p-1 cursor-pointer ml-1"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Global Multi-Currency Selector */}
        <div className="bg-slate-50/80 rounded-2xl p-2.5 border border-slate-200/70 space-y-1.5 shadow-2xs">
          <div className="flex items-center justify-between text-[11px]">
            <span className="font-bold text-slate-700 flex items-center gap-1.5">
              <Globe className="w-3.5 h-3.5 text-emerald-600" />
              <span>Currency</span>
            </span>
            <span className="text-[10px] text-slate-500 font-mono font-semibold bg-white px-2 py-0.5 rounded-lg border border-slate-200/80 shadow-2xs">
              1 USD = {currentCurrency.rateDisplay}
            </span>
          </div>

          {/* World Currency Select Dropdown */}
          <div className="relative">
            <select
              id="pos-world-currency-select"
              value={selectedCurrency}
              onChange={(e) => {
                setSelectedCurrency(e.target.value as POSCurrencyCode);
                setCashTendered("");
              }}
              className="w-full pl-3 pr-8 py-2 bg-white hover:bg-slate-50/60 border border-slate-200 hover:border-slate-300 focus:border-emerald-500 rounded-xl text-xs font-semibold text-slate-800 shadow-2xs focus:outline-none focus:ring-2 focus:ring-emerald-500/20 transition-all cursor-pointer appearance-none truncate"
            >
              <optgroup label="Major Global Currencies">
                {Object.values(POS_CURRENCIES)
                  .filter((c) => c.category === "Major")
                  .map((c) => (
                    <option key={c.code} value={c.code}>
                      {c.flag} {c.code} — {c.name} ({c.symbol})
                    </option>
                  ))}
              </optgroup>
              <optgroup label="Asia-Pacific & ASEAN">
                {Object.values(POS_CURRENCIES)
                  .filter((c) => c.category === "Asia-Pacific")
                  .map((c) => (
                    <option key={c.code} value={c.code}>
                      {c.flag} {c.code} — {c.name} ({c.symbol})
                    </option>
                  ))}
              </optgroup>
              <optgroup label="Americas, Europe & Oceania">
                {Object.values(POS_CURRENCIES)
                  .filter((c) => c.category === "Americas & Europe")
                  .map((c) => (
                    <option key={c.code} value={c.code}>
                      {c.flag} {c.code} — {c.name} ({c.symbol})
                    </option>
                  ))}
              </optgroup>
              <optgroup label="Middle East & South Asia">
                {Object.values(POS_CURRENCIES)
                  .filter((c) => c.category === "Middle East & South Asia")
                  .map((c) => (
                    <option key={c.code} value={c.code}>
                      {c.flag} {c.code} — {c.name} ({c.symbol})
                    </option>
                  ))}
              </optgroup>
            </select>
            <ChevronDown className="w-4 h-4 text-slate-400 absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          </div>
        </div>

        {/* Bill Calculations & Checkout in GREEN */}
        <div className="space-y-3 pt-3 border-t border-gray-100">
          <div className="space-y-1.5 text-xs text-gray-600 bg-emerald-50/40 p-3 rounded-2xl border border-emerald-100/60">
            <div className="flex justify-between items-center">
              <span>{t("admin.subtotal", "Subtotal")}:</span>
              <div className="text-right">
                <span className="font-bold text-gray-900">
                  ${subtotal.toFixed(2)}
                </span>
                {selectedCurrency !== "USD" && (
                  <span className="text-[10px] text-gray-500 font-medium block">
                    ≈ {formatMoney(subtotal)}
                  </span>
                )}
              </div>
            </div>
            <div className="flex justify-between items-center">
              <span>{isKhmer ? "ពន្ធអាករ (10%):" : "VAT / Tax (10%):"}</span>
              <div className="text-right">
                <span className="font-bold text-gray-900">${tax.toFixed(2)}</span>
                {selectedCurrency !== "USD" && (
                  <span className="text-[10px] text-gray-500 font-medium block">
                    ≈ {formatMoney(tax)}
                  </span>
                )}
              </div>
            </div>
            <div className="flex justify-between items-center text-sm font-black text-gray-900 pt-1.5 border-t border-emerald-200/60">
              <span className="text-gray-900">{t("admin.grand_total", "Grand Total")}:</span>
              <div className="text-right">
                <span className="text-emerald-600 text-base font-black">
                  {formatMoney(grandTotal)}
                </span>
                {selectedCurrency !== "USD" && (
                  <span className="text-[10px] text-slate-500 font-semibold block">
                    (${grandTotal.toFixed(2)} USD)
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* Payment Method Selector with Context-Aware Regional QR */}
          <div className="grid grid-cols-3 gap-1.5 pt-1">
            <button
              onClick={() => setPaymentMethod("Cash")}
              className={`py-2 px-1 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1 cursor-pointer ${
                paymentMethod === "Cash"
                  ? "bg-emerald-600 text-white shadow-xs"
                  : "bg-gray-100 text-gray-600 hover:bg-gray-200"
              }`}
            >
              <Banknote className="w-3.5 h-3.5" />
              <span>Cash ({currentCurrency.symbol})</span>
            </button>

            <button
              onClick={() => setPaymentMethod("KHQR")}
              className={`py-2 px-1 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1 cursor-pointer ${
                paymentMethod === "KHQR"
                  ? "bg-emerald-600 text-white shadow-xs"
                  : "bg-gray-100 text-gray-600 hover:bg-gray-200"
              }`}
              title={currentCurrency.qrName}
            >
              <QrCode className="w-3.5 h-3.5" />
              <span className="truncate">
                {currentCurrency.qrButtonLabel}
              </span>
            </button>

            <button
              onClick={() => setPaymentMethod("Card")}
              className={`py-2 px-1 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1 cursor-pointer ${
                paymentMethod === "Card"
                  ? "bg-emerald-600 text-white shadow-xs"
                  : "bg-gray-100 text-gray-600 hover:bg-gray-200"
              }`}
            >
              <CreditCard className="w-3.5 h-3.5" />
              <span>Card</span>
            </button>
          </div>

          {/* Quick Cash Tender Presets in Selected Currency */}
          {paymentMethod === "Cash" && (
            <div className="space-y-1.5">
              <div className="flex items-center gap-1.5 text-xs flex-wrap">
                <span className="text-[10px] text-gray-400 font-bold uppercase shrink-0">
                  Tender:
                </span>
                {currentCurrency.cashTenderPresets.map((amt) => {
                  const isSelected = cashTendered === amt;
                  const label =
                    currentCurrency.code === "KHR"
                      ? `${(amt / 1000).toLocaleString()}k KHR`
                      : amt >= 10000
                      ? `${(amt / 1000).toLocaleString()}k ${currentCurrency.symbol}`
                      : `${currentCurrency.symbol}${amt.toLocaleString()}`;
                  return (
                    <button
                      key={amt}
                      type="button"
                      onClick={() => setCashTendered(amt)}
                      className={`px-2 py-1 rounded-lg font-bold text-[11px] cursor-pointer transition-all ${
                        isSelected
                          ? "bg-emerald-600 text-white shadow-2xs"
                          : "bg-gray-100 hover:bg-emerald-100 hover:text-emerald-800 text-gray-700"
                      }`}
                    >
                      {label}
                    </button>
                  );
                })}
                <button
                  type="button"
                  onClick={() => setCashTendered(getConvertedVal(grandTotal))}
                  className={`px-2 py-1 rounded-lg font-bold text-[11px] cursor-pointer transition-all ${
                    cashTendered === getConvertedVal(grandTotal)
                      ? "bg-emerald-600 text-white shadow-2xs"
                      : "bg-gray-100 hover:bg-emerald-100 hover:text-emerald-800 text-gray-700"
                  }`}
                >
                  Exact
                </button>
              </div>

              {/* Calculated Change Due Breakdown in Active Currency + USD */}
              {typeof cashTendered === "number" && cashTendered > 0 && (
                <div className="px-3 py-2 rounded-xl bg-slate-900 text-white text-[11px] flex items-center justify-between shadow-xs">
                  <div className="space-y-0.5">
                    <span className="text-slate-400 block text-[10px]">
                      Tendered ({currentCurrency.code}):
                    </span>
                    <span className="font-bold text-amber-400 font-mono">
                      {currentCurrency.noDecimals || currentCurrency.code === "KHR"
                        ? `${currentCurrency.symbol}${cashTendered.toLocaleString()}`
                        : `${currentCurrency.symbol}${cashTendered.toFixed(2)}`}
                    </span>
                  </div>
                  <div className="text-right space-y-0.5">
                    <span className="text-slate-400 block text-[10px]">
                      Change Due:
                    </span>
                    <span className="font-black text-emerald-400 font-mono">
                      {cashTendered >= getConvertedVal(grandTotal)
                        ? currentCurrency.noDecimals || currentCurrency.code === "KHR"
                          ? `${currentCurrency.symbol}${(cashTendered - getConvertedVal(grandTotal)).toLocaleString()}`
                          : `${currentCurrency.symbol}${(cashTendered - getConvertedVal(grandTotal)).toFixed(2)}`
                        : "Insufficient"}
                    </span>
                    {selectedCurrency !== "USD" && cashTendered >= getConvertedVal(grandTotal) && (
                      <span className="text-[9px] text-slate-400 block">
                        ≈ ${((cashTendered - getConvertedVal(grandTotal)) / currentCurrency.rateFromUSD).toFixed(2)} USD
                      </span>
                    )}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Complete Order Button with Multi-Currency Badge */}
          <button
            onClick={handleCompleteOrder}
            disabled={cart.length === 0}
            className="w-full py-3.5 rounded-2xl bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50 text-white text-xs font-black shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer active:scale-[0.98]"
          >
            <Printer className="w-4 h-4" />
            <span>
              {t("admin.charge_print", "Charge & Print Ticket")} ({formatMoney(grandTotal)}
              {selectedCurrency !== "USD" ? ` / $${grandTotal.toFixed(2)}` : ""})
            </span>
          </button>
        </div>
      </aside>

      {/* ══════════════════════════════════════════════════════════
          MODAL 1: ORDER INSPECTION MODAL (Items ↗)
      ══════════════════════════════════════════════════════════ */}
      {inspectingTicket && (
        <div
          onClick={(e) => {
            if (e.target === e.currentTarget) setInspectingTicket(null);
          }}
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 animate-fadeIn overscroll-contain overflow-y-auto"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md bg-white rounded-3xl p-6 border border-gray-100 shadow-2xl space-y-4 animate-modalPop overscroll-contain my-auto"
          >
            <div className="flex items-center justify-between pb-3 border-b border-gray-100">
              <div>
                <h3 className="text-sm font-black text-gray-900">
                  {inspectingTicket.orderNumber}
                </h3>
                <div className="text-[11px] text-gray-500">
                  {inspectingTicket.tableOrChannel} · {inspectingTicket.timeAgo}
                </div>
              </div>
              <button
                onClick={() => setInspectingTicket(null)}
                className="p-1 text-gray-400 hover:text-gray-700 rounded-lg cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-2 max-h-64 overflow-y-auto text-xs">
              {inspectingTicket.items.map((item, idx) => (
                <div
                  key={idx}
                  className="flex justify-between items-center p-2.5 bg-gray-50 rounded-xl"
                >
                  <div>
                    <div className="font-bold text-gray-900">{item.name}</div>
                    {item.size && (
                      <div className="text-[10px] text-gray-400">
                        Size: {item.size} · Ice: {item.ice}%
                      </div>
                    )}
                  </div>
                  <div className="font-bold text-emerald-800">
                    {item.qty}x ${item.price.toFixed(2)}
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-2 border-t border-gray-100 flex items-center justify-between text-xs">
              <span className="font-bold text-gray-600">Total Order Value:</span>
              <span className="text-base font-black text-emerald-600">
                ${inspectingTicket.total.toFixed(2)}
              </span>
            </div>

            <div className="flex items-center gap-2 pt-2">
              <button
                onClick={() => setInspectingTicket(null)}
                className="flex-1 py-2 rounded-xl bg-gray-100 hover:bg-gray-200 text-gray-700 text-xs font-bold transition-all cursor-pointer"
              >
                Close
              </button>
              <button
                onClick={() => {
                  handleMarkTicketDone(inspectingTicket.id);
                  setInspectingTicket(null);
                }}
                className="flex-1 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition-all cursor-pointer flex items-center justify-center gap-1.5"
              >
                <span>It&apos;s Done</span>
                <Zap className="w-3.5 h-3.5 fill-current" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ══════════════════════════════════════════════════════════
          MODAL 2: TABLE MANAGEMENT MODAL (Manage Table)
      ══════════════════════════════════════════════════════════ */}
      {isManageTableModalOpen && (
        <div
          onClick={(e) => {
            if (e.target === e.currentTarget) setIsManageTableModalOpen(false);
          }}
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 animate-fadeIn overscroll-contain overflow-y-auto"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg bg-white rounded-3xl p-6 border border-gray-100 shadow-2xl space-y-4 animate-modalPop overscroll-contain my-auto"
          >
            <div className="flex items-center justify-between pb-3 border-b border-gray-100">
              <div className="flex items-center gap-2">
                <Rocket className="w-5 h-5 text-emerald-600" />
                <h3 className="text-sm font-black text-gray-900">
                  Floor Table Layout &amp; Occupancy
                </h3>
              </div>
              <button
                onClick={() => setIsManageTableModalOpen(false)}
                className="p-1 text-gray-400 hover:text-gray-700 rounded-lg cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Table status legend */}
            <div className="flex items-center gap-4 text-xs">
              <div className="flex items-center gap-1.5">
                <span className="w-3 h-3 rounded-full bg-emerald-500" />
                <span>Available</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-3 h-3 rounded-full bg-emerald-700" />
                <span>Occupied</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-3 h-3 rounded-full bg-amber-500" />
                <span>Reserved</span>
              </div>
            </div>

            {/* 12 Tables Grid */}
            <div className="grid grid-cols-3 sm:grid-cols-4 gap-3 pt-2">
              {tablesList.map((t) => (
                <button
                  key={t.id}
                  onClick={() => {
                    setSelectedTable(t.id);
                    setIsManageTableModalOpen(false);
                    triggerToast(`Switched active order to ${t.id}`);
                  }}
                  className={`p-3 rounded-2xl border text-center transition-all cursor-pointer ${
                    t.status === "Occupied"
                      ? "bg-emerald-50 border-emerald-300 text-emerald-800"
                      : t.status === "Reserved"
                      ? "bg-amber-50 border-amber-200 text-amber-800"
                      : "bg-gray-50 border-gray-200 text-gray-700 hover:bg-emerald-50 hover:border-emerald-200"
                  }`}
                >
                  <div className="font-black text-xs">{t.id}</div>
                  <div className="text-[10px] font-semibold mt-1">
                    {t.status}
                  </div>
                  {t.order && (
                    <div className="text-[9px] text-emerald-700 font-mono mt-0.5">
                      {t.order}
                    </div>
                  )}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ══════════════════════════════════════════════════════════
          POINT OF SALE AFTER-ORDER TEMPLATE (THERMAL, INVOICE, KOT)
      ══════════════════════════════════════════════════════════ */}
      {receiptTicket && (
        <div
          onClick={(e) => {
            if (e.target === e.currentTarget) setReceiptTicket(null);
          }}
          className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-3 sm:p-5 animate-fadeIn overscroll-contain overflow-y-auto"
        >
          {/* Print CSS to isolate the receipt during physical printing */}
          <style jsx global>{`
            @media print {
              body * {
                visibility: hidden !important;
              }
              #printable-pos-receipt,
              #printable-pos-receipt * {
                visibility: visible !important;
              }
              #printable-pos-receipt {
                position: absolute !important;
                left: 0 !important;
                top: 0 !important;
                width: 100% !important;
                max-width: 80mm !important;
                margin: 0 auto !important;
                background: white !important;
                color: black !important;
                border: none !important;
                box-shadow: none !important;
                padding: 10px !important;
              }
            }
          `}</style>

          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg bg-white rounded-3xl p-5 sm:p-6 border border-gray-100 shadow-2xl space-y-4 animate-modalPop max-h-[92vh] overflow-y-auto overscroll-contain my-auto"
          >
            {/* Top Success Header */}
            <div className="flex items-start justify-between gap-3 pb-3 border-b border-gray-100">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0 ring-4 ring-emerald-50 shadow-inner">
                  <CheckCircle2 className="w-6 h-6 text-emerald-600" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="text-base font-black text-gray-900 tracking-tight">
                      Order Placed Successfully!
                    </h3>
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-800 border border-emerald-200">
                      PAID
                    </span>
                  </div>
                  <p className="text-xs text-gray-500 font-medium">
                    {receiptTicket.orderNumber} · {receiptTicket.tableOrChannel}
                  </p>
                </div>
              </div>

              <button
                onClick={() => setReceiptTicket(null)}
                className="text-gray-400 hover:text-gray-700 p-1.5 rounded-xl hover:bg-gray-100 transition-colors cursor-pointer"
                title="Close"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Template View Switcher Tabs in Emerald Green */}
            <div className="grid grid-cols-3 gap-1 bg-gray-100/90 p-1 rounded-2xl text-xs font-bold">
              <button
                type="button"
                onClick={() => setReceiptViewType("thermal")}
                className={`py-2 rounded-xl transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                  receiptViewType === "thermal"
                    ? "bg-white text-emerald-800 shadow-xs"
                    : "text-gray-500 hover:text-gray-800"
                }`}
              >
                <Receipt className="w-3.5 h-3.5 text-emerald-600" />
                <span>Thermal Slip</span>
              </button>

              <button
                type="button"
                onClick={() => setReceiptViewType("invoice")}
                className={`py-2 rounded-xl transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                  receiptViewType === "invoice"
                    ? "bg-white text-emerald-800 shadow-xs"
                    : "text-gray-500 hover:text-gray-800"
                }`}
              >
                <FileText className="w-3.5 h-3.5 text-emerald-600" />
                <span>Tax Invoice</span>
              </button>

              <button
                type="button"
                onClick={() => setReceiptViewType("kot")}
                className={`py-2 rounded-xl transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                  receiptViewType === "kot"
                    ? "bg-white text-emerald-800 shadow-xs"
                    : "text-gray-500 hover:text-gray-800"
                }`}
              >
                <ChefHat className="w-3.5 h-3.5 text-emerald-600" />
                <span>Kitchen Slip</span>
              </button>
            </div>

            {/* ═════════ VIEW 1: THERMAL SLIP (MATCHING TEMPLATE) ═════════ */}
            {receiptViewType === "thermal" && (
              <div className="bg-gradient-to-b from-[#a4abb4] via-[#949ba5] to-[#8a919b] p-5 sm:p-9 rounded-2xl flex justify-center shadow-inner">
                <div className="relative w-full max-w-[340px] drop-shadow-[0_20px_25px_rgba(0,0,0,0.28)]">
                  {/* Fine-grain Torn Paper Top Edge */}
                  <div className="w-full h-3 overflow-hidden text-white -mb-[1px]">
                    <svg className="w-full h-3" preserveAspectRatio="none" viewBox="0 0 400 12">
                      <path
                        d="M0,12 L3,2 L6,10 L9,3 L12,9 L15,1 L18,11 L21,3 L24,10 L27,2 L30,9 L33,3 L36,11 L39,2 L42,10 L45,3 L48,9 L51,2 L54,11 L57,3 L60,10 L63,2 L66,9 L69,3 L72,11 L75,2 L78,10 L81,3 L84,9 L87,2 L90,11 L93,3 L96,10 L99,2 L102,9 L105,3 L108,11 L111,2 L114,10 L117,3 L120,9 L123,2 L126,11 L129,3 L132,10 L135,2 L138,9 L141,3 L144,11 L147,2 L150,10 L153,3 L156,9 L159,2 L162,11 L165,3 L168,10 L171,2 L174,9 L177,3 L180,11 L183,2 L186,10 L189,3 L192,9 L195,2 L198,11 L201,3 L204,10 L207,2 L210,9 L213,3 L216,11 L219,2 L222,10 L225,3 L228,9 L231,2 L234,11 L237,3 L240,10 L243,2 L246,9 L249,3 L252,11 L255,2 L258,10 L261,3 L264,9 L267,2 L270,11 L273,3 L276,10 L279,2 L282,9 L285,3 L288,11 L291,2 L294,10 L297,3 L300,9 L303,2 L306,11 L309,3 L312,10 L315,2 L318,9 L321,3 L324,11 L327,2 L330,10 L333,3 L336,9 L339,2 L342,11 L345,3 L348,10 L351,2 L354,9 L357,3 L360,11 L363,2 L366,10 L369,3 L372,9 L375,2 L378,11 L381,3 L384,10 L387,2 L390,9 L393,3 L396,11 L400,2 L400,12 Z"
                        fill="currentColor"
                      />
                    </svg>
                  </div>

                  {/* Receipt Paper Body */}
                  <div
                    id="printable-pos-receipt"
                    className="bg-white px-8 py-6 font-receipt text-xs text-gray-800 space-y-2 select-text"
                  >
                    {/* Header */}
                    <div className="text-center space-y-0.5">
                      <h3 className="text-base sm:text-lg font-bold tracking-[0.16em] text-gray-900 uppercase">
                        CASH RECEIPT
                      </h3>
                      <div className="text-xs text-gray-700">
                        Adress: Preah Monivong Blvd, Phnom Penh
                      </div>
                      <div className="text-xs text-gray-700">
                        Tel: +855 12 888 999
                      </div>
                    </div>

                    {/* Dotted Divider 1 */}
                    <div className="border-b border-dashed border-gray-400 my-2.5" />

                    {/* Date / Time */}
                    <div className="flex justify-between items-center text-xs text-gray-800">
                      <span>Date: {formatTicketDate(receiptTicket.createdAt)}</span>
                      <span>{formatTicketTime(receiptTicket.createdAt)}</span>
                    </div>

                    {/* Dotted Divider 2 */}
                    <div className="border-b border-dashed border-gray-400 my-2.5" />

                    {/* Items List */}
                    <div className="space-y-1.5 text-xs text-gray-800">
                      {receiptTicket.items.map((item, i) => (
                        <div key={i} className="space-y-0.5">
                          <div className="flex justify-between items-start">
                            <span className="pr-2 leading-snug">
                              {item.qty > 1 && (
                                <strong className="text-gray-900">{item.qty}x </strong>
                              )}
                              {item.name}
                            </span>
                            <span className="tabular-nums font-medium text-gray-900 shrink-0">
                              {(item.qty * item.price).toFixed(2)}
                            </span>
                          </div>
                          {(item.size || item.ice) && (
                            <div className="text-[10px] text-gray-500 pl-2">
                              {item.size ? `Size: ${item.size}` : ""}{item.size && item.ice ? " · " : ""}{item.ice ? `Ice: ${item.ice}%` : ""}
                            </div>
                          )}
                        </div>
                      ))}
                    </div>

                    {/* Dotted Divider 3 */}
                    <div className="border-b border-dashed border-gray-400 my-2.5" />

                    {/* Totals Section */}
                    <div className="space-y-1 text-xs text-gray-800">
                      <div className="flex justify-between items-center text-lg sm:text-xl font-bold text-gray-900 pt-0.5 pb-1">
                        <span>Total</span>
                        <span className="tabular-nums">{receiptTicket.total.toFixed(2)}</span>
                      </div>
                      <div className="flex justify-between text-gray-700">
                        <span>Sub-total</span>
                        <span className="tabular-nums">
                          {(receiptTicket.subtotal || receiptTicket.total * 0.9).toFixed(2)}
                        </span>
                      </div>
                      <div className="flex justify-between text-gray-700">
                        <span>Sales Tax</span>
                        <span className="tabular-nums">
                          {(receiptTicket.tax || receiptTicket.total * 0.1).toFixed(2)}
                        </span>
                      </div>
                      <div className="flex justify-between text-gray-700">
                        <span>Balance</span>
                        <span className="tabular-nums font-semibold">
                          {receiptTicket.total.toFixed(2)}
                        </span>
                      </div>
                      <div className="space-y-0.5 pt-1 border-t border-dotted border-gray-300 text-[11px] text-gray-600">
                        <div className="flex justify-between">
                          <span>Currency:</span>
                          <span className="font-semibold text-gray-800">
                            {receiptTicket.currency || "USD"} ({POS_CURRENCIES[receiptTicket.currency || "USD"]?.name || "US Dollar"})
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span>Exchange Rate:</span>
                          <span className="font-mono text-[10px] text-gray-700">
                            1 USD = {POS_CURRENCIES[receiptTicket.currency || "USD"]?.rateDisplay || "$1.00 USD"}
                          </span>
                        </div>
                        {receiptTicket.currency && receiptTicket.currency !== "USD" && (
                          <div className="flex justify-between font-bold text-gray-900 pt-0.5">
                            <span>Amount in {receiptTicket.currency}:</span>
                            <span className="tabular-nums">
                              {(() => {
                                const curr = POS_CURRENCIES[receiptTicket.currency || "USD"] || POS_CURRENCIES.USD;
                                const amt = receiptTicket.convertedTotal || (receiptTicket.total * curr.rateFromUSD);
                                return curr.noDecimals || curr.code === "KHR"
                                  ? `${curr.symbol}${Math.round(amt).toLocaleString()}`
                                  : `${curr.symbol}${amt.toFixed(2)}`;
                              })()}
                            </span>
                          </div>
                        )}
                      </div>
                      {receiptTicket.cashTenderedCurrency !== undefined ? (
                        <div className="flex justify-between text-gray-600 text-[11px]">
                          <span>Paid ({receiptTicket.paymentMethod || "Cash"})</span>
                          <span className="tabular-nums font-semibold">
                            {(() => {
                              const curr = POS_CURRENCIES[receiptTicket.currency || "USD"] || POS_CURRENCIES.USD;
                              const amt = receiptTicket.cashTenderedCurrency;
                              return curr.noDecimals || curr.code === "KHR"
                                ? `${curr.symbol}${Math.round(amt).toLocaleString()}`
                                : `${receiptTicket.currencySymbol || curr.symbol}${amt.toFixed(2)}`;
                            })()}
                          </span>
                        </div>
                      ) : receiptTicket.cashTendered !== undefined ? (
                        <div className="flex justify-between text-gray-600 text-[11px]">
                          <span>Paid ({receiptTicket.paymentMethod || "Cash"})</span>
                          <span className="tabular-nums font-semibold">${receiptTicket.cashTendered.toFixed(2)}</span>
                        </div>
                      ) : null}
                      {receiptTicket.changeDueCurrency !== undefined && receiptTicket.changeDueCurrency > 0 ? (
                        <div className="flex justify-between text-emerald-700 text-[11px] font-bold">
                          <span>Change Due</span>
                          <span className="tabular-nums">
                            {(() => {
                              const curr = POS_CURRENCIES[receiptTicket.currency || "USD"] || POS_CURRENCIES.USD;
                              const amt = receiptTicket.changeDueCurrency;
                              return curr.noDecimals || curr.code === "KHR"
                                ? `${curr.symbol}${Math.round(amt).toLocaleString()}`
                                : `${receiptTicket.currencySymbol || curr.symbol}${amt.toFixed(2)}`;
                            })()}
                            {receiptTicket.currency !== "USD" && receiptTicket.changeDue !== undefined && (
                              <span className="text-[10px] text-gray-500 font-normal ml-1">
                                (${receiptTicket.changeDue.toFixed(2)} USD)
                              </span>
                            )}
                          </span>
                        </div>
                      ) : receiptTicket.changeDue !== undefined && receiptTicket.changeDue > 0 ? (
                        <div className="flex justify-between text-emerald-700 text-[11px] font-bold">
                          <span>Change</span>
                          <span className="tabular-nums">${receiptTicket.changeDue.toFixed(2)}</span>
                        </div>
                      ) : null}
                    </div>

                    {/* Thank You & Barcode */}
                    <div className="text-center pt-6 pb-2 space-y-3">
                      <div className="text-base sm:text-lg font-bold tracking-[0.25em] text-gray-900 uppercase">
                        THANK YOU
                      </div>

                      <div className="flex flex-col items-center justify-center space-y-1">
                        <div className="flex items-center justify-center gap-[1.5px] h-10 max-w-[210px] w-full px-2">
                          {[
                            3, 1, 2, 1, 4, 1, 2, 3, 1, 3, 2, 1, 4, 2, 1, 3, 1, 2,
                            4, 1, 3, 2, 1, 2, 3, 1, 4, 1, 2, 3, 2, 1, 3, 1, 4, 2,
                            1, 3, 2, 1, 4, 2, 1, 3, 2, 1, 2, 4, 1,
                          ].map((w, idx) => (
                            <div
                              key={idx}
                              className="h-full bg-gray-900"
                              style={{ width: `${w * 1.4}px` }}
                            />
                          ))}
                        </div>
                        <div className="text-[10px] text-gray-500 tracking-widest font-receipt">
                          *{receiptTicket.orderNumber.replace(/[^0-9]/g, "") || "34476"}*
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Fine-grain Torn Paper Bottom Edge */}
                  <div className="w-full h-3 overflow-hidden text-white -mt-[1px]">
                    <svg className="w-full h-3" preserveAspectRatio="none" viewBox="0 0 400 12">
                      <path
                        d="M0,0 L3,10 L6,2 L9,9 L12,3 L15,11 L18,1 L21,9 L24,2 L27,10 L30,3 L33,9 L36,1 L39,10 L42,2 L45,9 L48,3 L51,10 L54,1 L57,9 L60,2 L63,10 L66,3 L69,9 L72,1 L75,10 L78,2 L81,9 L84,3 L87,10 L90,1 L93,9 L96,2 L99,10 L102,3 L105,9 L108,1 L111,10 L114,2 L117,9 L120,3 L123,10 L126,1 L129,9 L132,2 L135,10 L138,3 L141,9 L144,1 L147,10 L150,2 L153,9 L156,3 L159,10 L162,1 L165,9 L168,2 L171,10 L174,3 L177,9 L180,1 L183,10 L186,2 L189,9 L192,3 L195,10 L198,1 L201,9 L204,2 L207,10 L210,3 L213,9 L216,1 L219,10 L222,2 L225,9 L228,3 L231,10 L234,1 L237,9 L240,2 L243,10 L246,3 L249,9 L252,1 L255,10 L258,2 L261,9 L264,3 L267,10 L270,1 L273,9 L276,2 L279,10 L282,3 L285,9 L288,1 L291,10 L294,2 L297,9 L300,3 L303,10 L306,1 L309,9 L312,2 L315,10 L318,3 L321,9 L324,1 L327,10 L330,2 L333,9 L336,3 L339,10 L342,1 L345,9 L348,2 L351,10 L354,3 L357,9 L360,1 L363,10 L366,2 L369,9 L372,3 L375,10 L378,1 L381,9 L384,2 L387,10 L390,3 L393,9 L396,1 L400,10 L400,0 Z"
                        fill="currentColor"
                      />
                    </svg>
                  </div>
                </div>
              </div>
            )}

            {/* ═════════ VIEW 2: OFFICIAL TAX INVOICE ═════════ */}
            {receiptViewType === "invoice" && (
              <div
                id="printable-pos-receipt"
                className="bg-white p-6 rounded-2xl border border-gray-200 text-xs text-gray-800 space-y-4 shadow-xs font-sans select-text"
              >
                {/* Header */}
                <div className="flex justify-between items-start pb-3 border-b-2 border-emerald-600">
                  <div>
                    <div className="flex items-center gap-1.5 mb-1">
                      <ChefHat className="w-4 h-4 text-emerald-600" />
                      <h4 className="text-sm font-black text-gray-900 uppercase tracking-tight">
                        TastyByte Culinary Group Ltd.
                      </h4>
                    </div>
                    <p className="text-[11px] text-gray-500 font-mono">
                      Tax Registration: K002-9988221 (VAT)
                    </p>
                    <p className="text-[11px] text-gray-500">
                      Preah Monivong Blvd, BKK1, Phnom Penh, Cambodia
                    </p>
                    <p className="text-[10px] text-gray-400">
                      TEL: +855 12 888 999 · Email: accounting@tastybyte.com
                    </p>
                  </div>
                  <div className="text-right">
                    <span className="text-[10px] uppercase font-black text-emerald-900 bg-emerald-100 px-2.5 py-1 rounded border border-emerald-300">
                      Official Tax Invoice
                    </span>
                    <div className="text-xs font-black text-gray-900 mt-2 font-mono">
                      INV-{receiptTicket.orderNumber.replace(/[^0-9]/g, "") || "9921"}
                    </div>
                    <div className="text-[10px] text-gray-400">
                      Date: {formatTicketDate(receiptTicket.createdAt)}
                    </div>
                  </div>
                </div>

                {/* Customer / Table info */}
                <div className="grid grid-cols-2 gap-3 p-3 bg-gray-50 rounded-xl text-[11px] border border-gray-100">
                  <div>
                    <span className="text-gray-400 block font-bold text-[10px] uppercase tracking-wider">
                      Billed Customer / Station:
                    </span>
                    <strong className="text-gray-900 text-xs">
                      {receiptTicket.tableOrChannel}
                    </strong>
                  </div>
                  <div>
                    <span className="text-gray-400 block font-bold text-[10px] uppercase tracking-wider">
                      Cashier &amp; Terminal:
                    </span>
                    <strong className="text-gray-900 text-xs">
                      {receiptTicket.cashierName || "Sarah Connor"} (POS Station #01)
                    </strong>
                  </div>
                </div>

                {/* Invoice Table */}
                <div className="border border-gray-200 rounded-xl overflow-hidden shadow-2xs">
                  <table className="w-full text-left text-[11px]">
                    <thead className="bg-gray-100 text-gray-700 font-bold border-b border-gray-200">
                      <tr>
                        <th className="py-2 px-3">Item Description</th>
                        <th className="py-2 px-2 text-center">Qty</th>
                        <th className="py-2 px-3 text-right">Unit Price ($)</th>
                        <th className="py-2 px-3 text-right">Total ($)</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100 font-mono">
                      {receiptTicket.items.map((item, idx) => (
                        <tr key={idx} className="hover:bg-gray-50/50">
                          <td className="py-2 px-3 font-medium text-gray-900 font-sans">
                            {item.name}
                            {(item.size || item.ice) && (
                              <span className="text-[10px] text-gray-400 block">
                                Modifier: {item.size || "M"}{" "}
                                {item.ice ? `· Ice: ${item.ice}%` : ""}
                              </span>
                            )}
                          </td>
                          <td className="py-2 px-2 text-center font-bold text-gray-900">
                            {item.qty}
                          </td>
                          <td className="py-2 px-3 text-right text-gray-600 tabular-nums">
                            ${item.price.toFixed(2)}
                          </td>
                          <td className="py-2 px-3 text-right font-black text-gray-900 tabular-nums">
                            ${(item.qty * item.price).toFixed(2)}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* Subtotals & Total */}
                <div className="flex justify-between items-end pt-2">
                  <div className="text-[10px] text-gray-400 space-y-1">
                    <p>Prices include 10% Cambodian Value-Added Tax (VAT).</p>
                    <p>Official tax receipt compliant with General Department of Taxation.</p>
                  </div>

                  <div className="w-56 space-y-1.5 text-xs font-mono">
                    <div className="flex justify-between text-gray-600">
                      <span>Subtotal (Net):</span>
                      <span className="font-bold tabular-nums">
                        $
                        {(
                          receiptTicket.subtotal || receiptTicket.total * 0.9
                        ).toFixed(2)}
                      </span>
                    </div>
                    <div className="flex justify-between text-gray-600">
                      <span>VAT (10%):</span>
                      <span className="font-bold tabular-nums">
                        $
                        {(
                          receiptTicket.tax || receiptTicket.total * 0.1
                        ).toFixed(2)}
                      </span>
                    </div>
                    <div className="flex justify-between font-black text-sm text-emerald-800 pt-1.5 border-t-2 border-emerald-600">
                      <span>Total ({receiptTicket.currency || "USD"}):</span>
                      <span className="tabular-nums">
                        {(() => {
                          const curr = POS_CURRENCIES[receiptTicket.currency || "USD"] || POS_CURRENCIES.USD;
                          const amt = receiptTicket.convertedTotal || (receiptTicket.total * curr.rateFromUSD);
                          return curr.noDecimals || curr.code === "KHR"
                            ? `${curr.symbol}${Math.round(amt).toLocaleString()}`
                            : `${curr.symbol}${amt.toFixed(2)}`;
                        })()}
                      </span>
                    </div>
                    {receiptTicket.currency && receiptTicket.currency !== "USD" && (
                      <div className="flex justify-between text-[11px] font-bold text-gray-500">
                        <span>Base Total (USD):</span>
                        <span className="tabular-nums">
                          ${receiptTicket.total.toFixed(2)}
                        </span>
                      </div>
                    )}
                    <div className="flex justify-between text-[10px] text-gray-400 font-mono">
                      <span>Exchange Rate:</span>
                      <span className="tabular-nums">
                        1 USD = {POS_CURRENCIES[receiptTicket.currency || "USD"]?.rateDisplay || "$1.00 USD"}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Signature Block */}
                <div className="pt-4 border-t border-gray-100 flex justify-between text-[10px] text-gray-400">
                  <div>
                    <div className="h-8 border-b border-gray-300 w-32 mb-1" />
                    <span>Customer Signature</span>
                  </div>
                  <div className="text-right">
                    <div className="h-8 border-b border-gray-300 w-32 mb-1 ml-auto" />
                    <span>Authorized Signature &amp; Stamp</span>
                  </div>
                </div>
              </div>
            )}

            {/* ═════════ VIEW 3: KITCHEN ORDER TICKET (KOT) ═════════ */}
            {receiptViewType === "kot" && (
              <div
                id="printable-pos-receipt"
                className="bg-amber-50/70 p-5 rounded-2xl border-2 border-dashed border-amber-300 font-receipt text-xs text-gray-900 space-y-3 select-text shadow-2xs"
              >
                <div className="flex justify-between items-start pb-2 border-b-2 border-dashed border-amber-400">
                  <div>
                    <span className="text-[10px] uppercase font-black text-amber-900 bg-amber-200/80 px-2 py-0.5 rounded tracking-wider">
                      ⚡ KITCHEN EXPEDITER SLIP
                    </span>
                    <h4 className="text-2xl font-black text-gray-900 mt-1 tracking-tight">
                      {receiptTicket.tableOrChannel}
                    </h4>
                  </div>
                  <div className="text-right">
                    <div className="font-black text-base text-gray-900">
                      {receiptTicket.orderNumber}
                    </div>
                    <div className="text-[10px] text-gray-600 font-medium">
                      {formatTicketTime(receiptTicket.createdAt)}
                    </div>
                  </div>
                </div>

                {/* Items Checklist for Kitchen Chefs */}
                <div className="space-y-2 py-1">
                  <div className="text-[10px] font-bold text-amber-900 uppercase tracking-wider">
                    Order Items Checklist:
                  </div>
                  {receiptTicket.items.map((item, idx) => (
                    <div
                      key={idx}
                      className="flex items-center gap-3 p-2.5 bg-white rounded-xl border border-amber-200 shadow-2xs"
                    >
                      <input
                        type="checkbox"
                        className="w-4 h-4 rounded text-emerald-600 cursor-pointer accent-emerald-600 shrink-0"
                      />
                      <div className="flex-1">
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-black text-emerald-700 bg-emerald-50 px-1.5 py-0.5 rounded">
                            {item.qty}x
                          </span>
                          <span className="text-xs font-bold text-gray-900">
                            {item.name}
                          </span>
                        </div>
                        {(item.size || item.ice) && (
                          <span className="text-[10px] text-amber-900 block font-semibold mt-0.5 pl-0.5">
                            Modifier: {item.size || "M"}{" "}
                            {item.ice ? `· Ice: ${item.ice}%` : ""}
                          </span>
                        )}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="text-[10px] text-amber-800 text-center pt-2 border-t border-dashed border-amber-300 font-bold">
                  Expedited via TastyByte Kitchen Display System (KDS Station)
                </div>
              </div>
            )}

            {/* Bottom Actions Bar in Emerald Green */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-2 border-t border-gray-100">
              <button
                type="button"
                onClick={() => handleCopyReceiptText(receiptTicket)}
                className="py-2.5 px-3 rounded-xl bg-gray-100 hover:bg-gray-200 text-gray-700 text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                title="Copy text summary"
              >
                {copiedReceipt ? (
                  <Check className="w-3.5 h-3.5 text-emerald-600" />
                ) : (
                  <Copy className="w-3.5 h-3.5 text-gray-500" />
                )}
                <span>{copiedReceipt ? "Copied!" : "Copy"}</span>
              </button>

              <button
                type="button"
                onClick={() => handleDownloadReceipt(receiptTicket)}
                className="py-2.5 px-3 rounded-xl bg-gray-100 hover:bg-gray-200 text-gray-700 text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                title="Download text slip"
              >
                <Download className="w-3.5 h-3.5 text-gray-500" />
                <span>Save</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  window.print();
                }}
                className="py-2.5 px-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer shadow-xs"
                title="Print slip with thermal printer"
              >
                <Printer className="w-3.5 h-3.5 text-white" />
                <span>Print Slip</span>
              </button>

              <button
                type="button"
                onClick={() => setReceiptTicket(null)}
                className="py-2.5 px-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer shadow-xs"
                title="Start next order"
              >
                <Plus className="w-3.5 h-3.5 text-emerald-400" />
                <span>Next Order</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ══════════════════════════════════════════════════════════
          MODAL 4: RECENT ORDERS MODAL
      ══════════════════════════════════════════════════════════ */}
      {isRecentOrdersModalOpen && (
        <div
          onClick={(e) => {
            if (e.target === e.currentTarget) setIsRecentOrdersModalOpen(false);
          }}
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 animate-fadeIn overscroll-contain overflow-y-auto"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md bg-white rounded-3xl p-6 border border-gray-100 shadow-2xl space-y-4 animate-modalPop max-h-[90vh] overflow-y-auto overscroll-contain my-auto"
          >
            <div className="flex items-center justify-between pb-3 border-b border-gray-100">
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-emerald-600" />
                <h4 className="text-xs font-bold text-gray-900">
                  Recent POS Shift Orders
                </h4>
              </div>
              <button
                onClick={() => setIsRecentOrdersModalOpen(false)}
                className="text-gray-400 hover:text-gray-700 p-1 rounded-lg cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-2 max-h-72 overflow-y-auto text-xs">
              {tickets.map((t) => (
                <div
                  key={t.id}
                  className="p-3 bg-gray-50 rounded-2xl flex items-center justify-between hover:bg-emerald-50/50 transition-colors"
                >
                  <div>
                    <div className="font-bold text-gray-900">
                      {t.orderNumber}
                    </div>
                    <div className="text-[10px] text-gray-400">
                      {t.tableOrChannel} · {t.itemsCount} Items
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="font-black text-emerald-700">
                      ${t.total.toFixed(2)}
                    </div>
                    <span className="text-[10px] text-emerald-600 font-bold">
                      {t.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            <button
              onClick={() => setIsRecentOrdersModalOpen(false)}
              className="w-full py-2.5 rounded-xl bg-gray-100 hover:bg-gray-200 text-gray-700 text-xs font-bold cursor-pointer"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
