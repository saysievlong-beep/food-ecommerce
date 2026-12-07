"use client";

import React, { useState, useMemo, useEffect } from "react";
import {
  Package,
  Plus,
  Search,
  Grid3X3,
  List,
  Sparkles,
  TrendingUp,
  AlertTriangle,
  CheckCircle2,
  XCircle,
  Edit2,
  Trash2,
  ArrowUpRight,
  Filter,
  DollarSign,
  Tag,
  Boxes,
  RefreshCw,
  Eye,
  SlidersHorizontal,
  BadgePercent,
  Percent,
  Flame,
  Zap,
} from "lucide-react";
import { AdminTab } from "./AdminSidebar";

export interface ProductSKU {
  id: string;
  sku: string;
  name: string;
  category: string;
  price: number;
  originalPrice?: number;
  cost: number;
  stock: number;
  lowStockThreshold: number;
  station: string;
  salesCount: number;
  rating: number;
  imageUrl: string;
  status: "In Stock" | "Low Stock" | "Out of Stock";
  barcode?: string;
  isDiscount: boolean;
  discountPercent?: number;
}

const INITIAL_PRODUCTS: ProductSKU[] = [
  {
    id: "prod-sku-4352",
    sku: "SKU-4352",
    name: "pizza",
    category: "Pizza",
    price: 15.0,
    cost: 4.5,
    stock: 30,
    lowStockThreshold: 10,
    station: "Station A (Oven)",
    salesCount: 0,
    rating: 4.9,
    imageUrl:
      "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=600&q=80",
    status: "In Stock",
    isDiscount: false,
  },
  {
    id: "prod-sku-6172",
    sku: "SKU-6172",
    name: "burgers",
    category: "Burgers",
    price: 17.65,
    cost: 4.41,
    stock: 30,
    lowStockThreshold: 10,
    station: "Station A (Oven)",
    salesCount: 0,
    rating: 4.8,
    imageUrl:
      "https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=600&q=80",
    status: "In Stock",
    isDiscount: false,
  },
  {
    id: "prod-1",
    sku: "SKU-PIZ-001",
    name: "Truffle Burrata Margherita",
    category: "Pizza",
    price: 21.75,
    originalPrice: 21.75,
    cost: 5.87,
    stock: 45,
    lowStockThreshold: 15,
    station: "Station A (Oven)",
    salesCount: 412,
    rating: 4.9,
    imageUrl:
      "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=600&q=80",
    status: "In Stock",
    isDiscount: false,
  },
  {
    id: "prod-2",
    sku: "SKU-PIZ-002",
    name: "Pepperoni Diavola Crisp",
    category: "Pizza",
    price: 34.02,
    originalPrice: 34.02,
    cost: 5.1,
    stock: 28,
    lowStockThreshold: 15,
    station: "Station A (Oven)",
    salesCount: 380,
    rating: 4.8,
    imageUrl:
      "https://images.unsplash.com/photo-1628840042765-356cda07504e?auto=format&fit=crop&w=600&q=80",
    status: "In Stock",
    isDiscount: false,
  },
  {
    id: "prod-3",
    sku: "SKU-BUR-001",
    name: "Truffle Wagyu Melt Burger",
    category: "Burgers",
    price: 18.35,
    originalPrice: 18.35,
    cost: 5.5,
    stock: 32,
    lowStockThreshold: 10,
    station: "Station B (Grill)",
    salesCount: 295,
    rating: 4.9,
    imageUrl:
      "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=600&q=80",
    status: "In Stock",
    isDiscount: false,
  },
  {
    id: "prod-4",
    sku: "SKU-BUR-002",
    name: "Smoked Bacon Cheddar Stack",
    category: "Burgers",
    price: 15.0,
    cost: 4.8,
    stock: 8,
    lowStockThreshold: 10,
    station: "Station B (Grill)",
    salesCount: 210,
    rating: 4.7,
    imageUrl:
      "https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=600&q=80",
    status: "Low Stock",
    isDiscount: false,
  },
  {
    id: "prod-5",
    sku: "SKU-SUS-001",
    name: "Dragon Truffle Roll",
    category: "Sushi",
    price: 26.25,
    originalPrice: 26.25,
    cost: 7.08,
    stock: 22,
    lowStockThreshold: 10,
    station: "Station C (Cold Bar)",
    salesCount: 340,
    rating: 4.9,
    imageUrl:
      "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=600&q=80",
    status: "In Stock",
    isDiscount: false,
  },
  {
    id: "prod-6",
    sku: "SKU-SUS-002",
    name: "Salmon Lover Omakase Box",
    category: "Sushi",
    price: 26.5,
    cost: 9.8,
    stock: 6,
    lowStockThreshold: 10,
    station: "Station C (Cold Bar)",
    salesCount: 280,
    rating: 4.9,
    imageUrl:
      "https://images.unsplash.com/photo-1617196034796-73dfa7b1fd56?auto=format&fit=crop&w=600&q=80",
    status: "Low Stock",
    isDiscount: false,
  },
  {
    id: "prod-7",
    sku: "SKU-SOU-001",
    name: "Creamy Wild Mushroom Bisque",
    category: "Soups",
    price: 9.5,
    cost: 2.8,
    stock: 35,
    lowStockThreshold: 10,
    station: "Station A (Oven)",
    salesCount: 195,
    rating: 4.8,
    imageUrl:
      "https://images.unsplash.com/photo-1547592166-23ac45744acd?auto=format&fit=crop&w=600&q=80",
    status: "In Stock",
    isDiscount: false,
  },
  {
    id: "prod-8",
    sku: "SKU-SOU-002",
    name: "Tom Yum Goong Tiger Prawn",
    category: "Soups",
    price: 12.5,
    cost: 3.9,
    stock: 26,
    lowStockThreshold: 10,
    station: "Station C (Cold Bar)",
    salesCount: 240,
    rating: 4.9,
    imageUrl:
      "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=600&q=80",
    status: "In Stock",
    isDiscount: false,
  },
  {
    id: "prod-9",
    sku: "SKU-SAL-001",
    name: "Quinoa Avocado Salmon Bowl",
    category: "Salads",
    price: 16.5,
    cost: 5.2,
    stock: 30,
    lowStockThreshold: 10,
    station: "Station C (Cold Bar)",
    salesCount: 310,
    rating: 4.9,
    imageUrl:
      "https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=600&q=80",
    status: "In Stock",
    isDiscount: false,
  },
  {
    id: "prod-10",
    sku: "SKU-VEG-001",
    name: "Grilled Oyster Mushroom Steak",
    category: "Vegan",
    price: 14.14,
    cost: 4.2,
    stock: 25,
    lowStockThreshold: 10,
    station: "Station B (Grill)",
    salesCount: 185,
    rating: 4.8,
    imageUrl:
      "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=600&q=80",
    status: "In Stock",
    isDiscount: false,
  },
  {
    id: "prod-11",
    sku: "SKU-DRK-001",
    name: "Artisan Cold Brew Matcha",
    category: "Drinks",
    price: 6.5,
    cost: 1.8,
    stock: 40,
    lowStockThreshold: 10,
    station: "Station C (Cold Bar)",
    salesCount: 450,
    rating: 4.9,
    imageUrl:
      "https://images.unsplash.com/photo-1517256064527-09c73fc73e38?auto=format&fit=crop&w=600&q=80",
    status: "In Stock",
    isDiscount: false,
  },
  {
    id: "prod-12",
    sku: "SKU-DES-001",
    name: "Valrhona Molten Lava Cake",
    category: "Desserts",
    price: 9.5,
    cost: 2.6,
    stock: 34,
    lowStockThreshold: 10,
    station: "Station A (Oven)",
    salesCount: 320,
    rating: 4.9,
    imageUrl:
      "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=600&q=80",
    status: "In Stock",
    isDiscount: false,
  },
];

const CATEGORIES = [
  "All",
  "Pizza",
  "Burgers",
  "Sushi",
  "Soups",
  "Salads",
  "Vegan",
  "Drinks",
  "Desserts",
];

interface ProductTabProps {
  searchFilter?: string;
  onNavigateTab?: (tab: AdminTab) => void;
}

export default function ProductTab({
  searchFilter = "",
  onNavigateTab,
}: ProductTabProps) {
  const [products, setProducts] = useState<ProductSKU[]>(() => {
    if (typeof window !== "undefined") {
      try {
        const stored = localStorage.getItem("tastybyte_admin_products_v1");
        if (stored) {
          const parsed = JSON.parse(stored);
          if (Array.isArray(parsed) && parsed.length > 0) return parsed;
        }
      } catch {
        // ignore
      }
    }
    return INITIAL_PRODUCTS;
  });

  const [localSearch, setLocalSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [stockStatusFilter, setStockStatusFilter] = useState<string>("All");
  const [discountFilter, setDiscountFilter] = useState<"All" | "Discounted" | "Regular">("All");
  const [viewMode, setViewMode] = useState<"grid" | "table">("grid");
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<ProductSKU | null>(null);

  useEffect(() => {
    if (!isModalOpen) return;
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
  }, [isModalOpen]);

  // Form State
  const [formSku, setFormSku] = useState("");
  const [formName, setFormName] = useState("");
  const [formCategory, setFormCategory] = useState("Pizza");
  const [formPrice, setFormPrice] = useState("");
  const [formOriginalPrice, setFormOriginalPrice] = useState("");
  const [formIsDiscount, setFormIsDiscount] = useState(false);
  const [formDiscountPercent, setFormDiscountPercent] = useState("15");
  const [formCost, setFormCost] = useState("");
  const [formStock, setFormStock] = useState("");
  const [formStation, setFormStation] = useState("Station A (Oven)");
  const [formImage, setFormImage] = useState("");

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  const persistProducts = (data: ProductSKU[]) => {
    setProducts(data);
    try {
      localStorage.setItem("tastybyte_admin_products_v1", JSON.stringify(data));
    } catch {
      // ignore
    }
  };

  const activeSearch = searchFilter || localSearch;

  const filteredProducts = useMemo(() => {
    return products.filter((prod) => {
      const matchSearch =
        !activeSearch ||
        prod.name.toLowerCase().includes(activeSearch.toLowerCase()) ||
        prod.sku.toLowerCase().includes(activeSearch.toLowerCase()) ||
        prod.category.toLowerCase().includes(activeSearch.toLowerCase()) ||
        prod.station.toLowerCase().includes(activeSearch.toLowerCase());

      const matchCat =
        selectedCategory === "All" || prod.category === selectedCategory;

      const matchStock =
        stockStatusFilter === "All" ||
        (stockStatusFilter === "In Stock" && prod.stock > prod.lowStockThreshold) ||
        (stockStatusFilter === "Low Stock" && prod.stock > 0 && prod.stock <= prod.lowStockThreshold) ||
        (stockStatusFilter === "Out of Stock" && prod.stock === 0);

      const matchDiscount =
        discountFilter === "All" ||
        (discountFilter === "Discounted" && prod.isDiscount) ||
        (discountFilter === "Regular" && !prod.isDiscount);

      return matchSearch && matchCat && matchStock && matchDiscount;
    });
  }, [products, activeSearch, selectedCategory, stockStatusFilter, discountFilter]);

  // Aggregate Stats
  const totalProducts = products.length;
  const totalStockUnits = products.reduce((acc, p) => acc + p.stock, 0);
  const totalInventoryValue = products.reduce((acc, p) => acc + p.stock * p.price, 0);
  const lowStockCount = products.filter((p) => p.stock > 0 && p.stock <= p.lowStockThreshold).length;
  const outOfStockCount = products.filter((p) => p.stock === 0).length;
  const discountProductsCount = products.filter((p) => p.isDiscount).length;

  const handleOpenAddModal = () => {
    setEditingProduct(null);
    setFormSku(`SKU-${Math.floor(1000 + Math.random() * 9000)}`);
    setFormName("");
    setFormCategory("Pizza");
    setFormPrice("15.00");
    setFormOriginalPrice("");
    setFormIsDiscount(false);
    setFormDiscountPercent("15");
    setFormCost("4.50");
    setFormStock("30");
    setFormStation("Station A (Oven)");
    setFormImage("");
    setIsModalOpen(true);
  };

  const handleOpenEditModal = (prod: ProductSKU) => {
    setEditingProduct(prod);
    setFormSku(prod.sku);
    setFormName(prod.name);
    setFormCategory(prod.category);
    setFormPrice(prod.price.toString());
    setFormOriginalPrice(prod.originalPrice ? prod.originalPrice.toString() : "");
    setFormIsDiscount(Boolean(prod.isDiscount));
    setFormDiscountPercent(prod.discountPercent ? prod.discountPercent.toString() : "15");
    setFormCost(prod.cost.toString());
    setFormStock(prod.stock.toString());
    setFormStation(prod.station);
    setFormImage(prod.imageUrl);
    setIsModalOpen(true);
  };

  const handleSaveProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formName.trim()) return;

    const price = parseFloat(formPrice) || 0;
    const cost = parseFloat(formCost) || 0;
    const stock = parseInt(formStock, 10) || 0;
    const isDiscount = Boolean(formIsDiscount);
    const discountPercent = isDiscount ? parseFloat(formDiscountPercent) || 15 : undefined;

    let originalPrice = parseFloat(formOriginalPrice) || undefined;
    if (isDiscount && !originalPrice && discountPercent && discountPercent > 0) {
      originalPrice = Math.round((price / (1 - discountPercent / 100)) * 100) / 100;
    }

    const threshold = 10;
    let status: "In Stock" | "Low Stock" | "Out of Stock" = "In Stock";
    if (stock === 0) status = "Out of Stock";
    else if (stock <= threshold) status = "Low Stock";

    if (editingProduct) {
      const updated = products.map((p) =>
        p.id === editingProduct.id
          ? {
              ...p,
              sku: formSku,
              name: formName.trim(),
              category: formCategory,
              price,
              originalPrice,
              isDiscount,
              discountPercent,
              cost,
              stock,
              station: formStation,
              imageUrl: formImage.trim() || p.imageUrl,
              status,
            }
          : p
      );
      persistProducts(updated);
      showToast(`Updated stock item "${formName.trim()}"`);
    } else {
      const newProduct: ProductSKU = {
        id: `prod-${Date.now()}`,
        sku: formSku || `SKU-${Date.now()}`,
        name: formName.trim(),
        category: formCategory,
        price,
        originalPrice,
        isDiscount,
        discountPercent,
        cost,
        stock,
        lowStockThreshold: threshold,
        station: formStation,
        salesCount: 0,
        rating: 5.0,
        imageUrl:
          formImage.trim() ||
          "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=600&q=80",
        status,
      };
      persistProducts([newProduct, ...products]);
      showToast(`Added stock item "${formName.trim()}"`);
    }

    setIsModalOpen(false);
  };

  const handleToggleDiscount = (prodId: string) => {
    const updated = products.map((p) => {
      if (p.id === prodId) {
        const nextIsDiscount = !p.isDiscount;
        const discountPct = p.discountPercent || 15;
        let newPrice = p.price;
        let origPrice = p.originalPrice;

        if (nextIsDiscount) {
          // Turn discount ON: save current price as original if missing, compute discounted
          origPrice = p.originalPrice || p.price;
          newPrice = Math.round(origPrice * (1 - discountPct / 100) * 100) / 100;
        } else {
          // Turn discount OFF: revert to original price
          newPrice = p.originalPrice || p.price;
        }

        return {
          ...p,
          isDiscount: nextIsDiscount,
          price: newPrice,
          originalPrice: origPrice,
          discountPercent: discountPct,
        };
      }
      return p;
    });

    persistProducts(updated);
    const target = updated.find((p) => p.id === prodId);
    showToast(
      target?.isDiscount
        ? `🔥 Discount activated for "${target.name}" (${target.discountPercent}% OFF)`
        : `Discount removed for "${target?.name}"`
    );
  };

  const handleQuickRestock = (prodId: string, addQty: number) => {
    const updated = products.map((p) => {
      if (p.id === prodId) {
        const nextStock = p.stock + addQty;
        let nextStatus: "In Stock" | "Low Stock" | "Out of Stock" = "In Stock";
        if (nextStock === 0) nextStatus = "Out of Stock";
        else if (nextStock <= p.lowStockThreshold) nextStatus = "Low Stock";

        return { ...p, stock: nextStock, status: nextStatus };
      }
      return p;
    });
    persistProducts(updated);
    showToast(`Restocked +${addQty} units`);
  };

  const handleDeleteProduct = (prodId: string, name: string) => {
    if (confirm(`Are you sure you want to delete stock item "${name}"?`)) {
      const updated = products.filter((p) => p.id !== prodId);
      persistProducts(updated);
      showToast(`Deleted stock item "${name}"`);
    }
  };

  return (
    <div className="space-y-6">
      {/* Toast Alert */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 flex items-center gap-2 px-4 py-3 bg-slate-900 text-white rounded-xl shadow-2xl border border-emerald-500/30 animate-in fade-in slide-in-from-bottom-3 duration-200">
          <CheckCircle2 className="w-5 h-5 text-emerald-400" />
          <span className="text-sm font-semibold">{toastMessage}</span>
        </div>
      )}

      {/* Executive Inventory Header Box */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl p-5 border border-slate-200/80 dark:border-slate-800 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
              <Boxes className="w-5 h-5" />
            </div>
            <h1 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white tracking-tight flex items-center gap-2">
              <span>Inventory &amp; Stock Management</span>
              <Sparkles className="w-4 h-4 text-emerald-600" />
            </h1>
            <span className="px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border border-emerald-500/20">
              Live Stock Tracking
            </span>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Monitor SKU codes, track ingredient stock levels, resolve low-stock thresholds, and trigger batch restocks (+10/+25).
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            onClick={handleOpenAddModal}
            className="px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition-all shadow-xs flex items-center gap-2 cursor-pointer active:scale-95"
          >
            <Plus className="w-4 h-4" />
            <span>Add Stock Item</span>
          </button>
        </div>
      </div>

      {/* KPI Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Card 1: Total SKUs */}
        <div className="bg-white dark:bg-slate-900 rounded-2xl p-4 border border-slate-100 dark:border-slate-800 shadow-xs flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
            <Boxes className="w-6 h-6" />
          </div>
          <div>
            <div className="text-xs font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider">
              Total Inventory SKUs
            </div>
            <div className="text-2xl font-black text-slate-900 dark:text-white">
              {totalProducts} SKUs
            </div>
            <div className="text-[11px] text-emerald-600 dark:text-emerald-400 font-medium">
              Tracked across stations
            </div>
          </div>
        </div>

        {/* Card 2: Promotional Discounts (Condition Highlight) */}
        <div className="bg-white dark:bg-slate-900 rounded-2xl p-4 border border-slate-100 dark:border-slate-800 shadow-xs flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-rose-50 dark:bg-rose-950/40 text-rose-600 dark:text-rose-400 flex items-center justify-center">
            <BadgePercent className="w-6 h-6" />
          </div>
          <div>
            <div className="text-xs font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider">
              Discount Condition
            </div>
            <div className="text-2xl font-black text-slate-900 dark:text-white flex items-center gap-2">
              <span>{discountProductsCount}</span>
              <span className="text-xs font-bold text-rose-600 bg-rose-50 dark:bg-rose-950/50 px-2 py-0.5 rounded-full border border-rose-200 dark:border-rose-800">
                Active Promos
              </span>
            </div>
            <div className="text-[11px] text-rose-600 dark:text-rose-400 font-medium flex items-center gap-1">
              <Flame className="w-3 h-3" /> Up to 25% price markdown
            </div>
          </div>
        </div>

        {/* Card 3: In-Stock Inventory Value */}
        <div className="bg-white dark:bg-slate-900 rounded-2xl p-4 border border-slate-100 dark:border-slate-800 shadow-xs flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-cyan-50 dark:bg-cyan-950/40 text-cyan-600 dark:text-cyan-400 flex items-center justify-center">
            <DollarSign className="w-6 h-6" />
          </div>
          <div>
            <div className="text-xs font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider">
              Inventory Value
            </div>
            <div className="text-2xl font-black text-slate-900 dark:text-white">
              ${totalInventoryValue.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </div>
            <div className="text-[11px] text-cyan-600 dark:text-cyan-400 font-medium flex items-center gap-1">
              <TrendingUp className="w-3 h-3" /> {totalStockUnits.toLocaleString()} units live
            </div>
          </div>
        </div>

        {/* Card 4: Low Stock Alerts */}
        <div className="bg-white dark:bg-slate-900 rounded-2xl p-4 border border-slate-100 dark:border-slate-800 shadow-xs flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-amber-50 dark:bg-amber-950/40 text-amber-600 dark:text-amber-400 flex items-center justify-center">
            <AlertTriangle className="w-6 h-6" />
          </div>
          <div>
            <div className="text-xs font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider">
              Stock Alerts
            </div>
            <div className="text-2xl font-black text-slate-900 dark:text-white flex items-center gap-2">
              <span>{lowStockCount + outOfStockCount}</span>
              {outOfStockCount > 0 && (
                <span className="text-xs font-bold text-rose-500 bg-rose-50 dark:bg-rose-950/50 px-2 py-0.5 rounded-full">
                  {outOfStockCount} zero stock
                </span>
              )}
            </div>
            <div className="text-[11px] text-amber-600 dark:text-amber-400 font-medium">
              {lowStockCount} items need restock
            </div>
          </div>
        </div>
      </div>

      {/* Category Pills Navigation */}
      <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all cursor-pointer ${
              selectedCategory === cat
                ? "bg-emerald-600 text-white shadow-sm shadow-emerald-950/20"
                : "bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400 border border-slate-100 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Search, Filter Bar & Controls */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl p-4 border border-slate-100 dark:border-slate-800 shadow-xs flex flex-col md:flex-row items-center justify-between gap-4">
        {/* Search */}
        <div className="relative w-full md:w-72">
          <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder="Search SKU, name, station..."
            value={localSearch}
            onChange={(e) => setLocalSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2 text-xs rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-100 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all"
          />
        </div>

        {/* Filters and Actions */}
        <div className="flex flex-wrap items-center gap-2.5 w-full md:w-auto justify-between md:justify-end">
          {/* Discount condition filter pill */}
          <div className="flex items-center gap-1 bg-slate-100 dark:bg-slate-800 p-1 rounded-xl text-xs font-medium">
            <button
              onClick={() => setDiscountFilter("All")}
              className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
                discountFilter === "All"
                  ? "bg-white dark:bg-slate-700 text-slate-900 dark:text-white font-bold shadow-xs"
                  : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
              }`}
            >
              All Pricing
            </button>
            <button
              onClick={() => setDiscountFilter("Discounted")}
              className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer flex items-center gap-1.5 ${
                discountFilter === "Discounted"
                  ? "bg-gradient-to-r from-rose-500 to-orange-500 text-white font-bold shadow-xs"
                  : "text-rose-600 dark:text-rose-400 hover:text-rose-700 font-semibold"
              }`}
            >
              <BadgePercent className="w-3.5 h-3.5" />
              <span>Discount ({discountProductsCount})</span>
            </button>
            <button
              onClick={() => setDiscountFilter("Regular")}
              className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
                discountFilter === "Regular"
                  ? "bg-white dark:bg-slate-700 text-slate-900 dark:text-white font-bold shadow-xs"
                  : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
              }`}
            >
              Regular Price
            </button>
          </div>

          {/* Stock status filter */}
          <div className="flex items-center gap-1 bg-slate-100 dark:bg-slate-800 p-1 rounded-xl text-xs font-medium">
            {["All", "In Stock", "Low Stock", "Out of Stock"].map((st) => (
              <button
                key={st}
                onClick={() => setStockStatusFilter(st)}
                className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
                  stockStatusFilter === st
                    ? "bg-white dark:bg-slate-700 text-emerald-600 dark:text-emerald-400 font-bold shadow-xs"
                    : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
                }`}
              >
                {st}
              </button>
            ))}
          </div>

          {/* View toggle */}
          <div className="flex items-center gap-1 bg-slate-100 dark:bg-slate-800 p-1 rounded-xl text-xs">
            <button
              onClick={() => setViewMode("grid")}
              className={`p-1.5 rounded-lg transition-all cursor-pointer ${
                viewMode === "grid"
                  ? "bg-white dark:bg-slate-700 text-emerald-600 dark:text-emerald-400 shadow-xs"
                  : "text-slate-500 hover:text-slate-900 dark:hover:text-white"
              }`}
              title="Grid View"
            >
              <Grid3X3 className="w-4 h-4" />
            </button>
            <button
              onClick={() => setViewMode("table")}
              className={`p-1.5 rounded-lg transition-all cursor-pointer ${
                viewMode === "table"
                  ? "bg-white dark:bg-slate-700 text-emerald-600 dark:text-emerald-400 shadow-xs"
                  : "text-slate-500 hover:text-slate-900 dark:hover:text-white"
              }`}
              title="Table View"
            >
              <List className="w-4 h-4" />
            </button>
          </div>

          {/* Add Stock Item Button */}
          <button
            onClick={handleOpenAddModal}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 text-white font-bold text-xs shadow-md shadow-emerald-950/20 hover:scale-102 active:scale-98 transition-all cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>Add Stock Item</span>
          </button>
        </div>
      </div>

      {/* Product List: Grid View */}
      {viewMode === "grid" ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {filteredProducts.map((prod) => {
            const margin = Math.round(((prod.price - prod.cost) / prod.price) * 100);
            return (
              <div
                key={prod.id}
                className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-xs hover:shadow-md transition-all duration-200 overflow-hidden group flex flex-col justify-between"
              >
                {/* Header Image */}
                <div className="relative h-40 overflow-hidden bg-slate-100 dark:bg-slate-800">
                  <img
                    src={prod.imageUrl}
                    alt={prod.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent" />

                  {/* SKU & Discount Condition Badges */}
                  <div className="absolute top-2.5 left-2.5 flex items-center gap-1.5">
                    <span className="px-2 py-0.5 rounded-md bg-slate-900/80 backdrop-blur-xs text-white text-[10px] font-mono font-bold">
                      {prod.sku}
                    </span>
                    {prod.isDiscount && (
                      <span className="px-2 py-0.5 rounded-md bg-gradient-to-r from-rose-500 to-orange-500 text-white text-[10px] font-black tracking-wide shadow-sm flex items-center gap-1 animate-pulse">
                        <Flame className="w-3 h-3" />
                        {prod.discountPercent || 15}% OFF
                      </span>
                    )}
                  </div>

                  <div className="absolute top-2.5 right-2.5">
                    <span
                      className={`px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider ${
                        prod.status === "In Stock"
                          ? "bg-emerald-500 text-white shadow-xs"
                          : prod.status === "Low Stock"
                          ? "bg-amber-500 text-white shadow-xs"
                          : "bg-rose-500 text-white shadow-xs"
                      }`}
                    >
                      {prod.status}
                    </span>
                  </div>

                  {/* Price overlay */}
                  <div className="absolute bottom-2.5 left-3 flex items-center justify-between w-[calc(100%-24px)]">
                    <div className="text-white">
                      <div className="flex items-baseline gap-1.5">
                        <span className="text-xl font-black text-white">
                          ${prod.price.toFixed(2)}
                        </span>
                        {prod.isDiscount && prod.originalPrice && (
                          <span className="text-xs line-through text-slate-300/90 font-medium">
                            ${prod.originalPrice.toFixed(2)}
                          </span>
                        )}
                      </div>
                      <span className="text-[11px] text-emerald-300 font-semibold">
                        {margin}% margin
                      </span>
                    </div>
                    <span className="px-2 py-0.5 rounded-md bg-white/20 backdrop-blur-xs text-white text-[10px] font-bold">
                      {prod.category}
                    </span>
                  </div>
                </div>

                {/* Body Content */}
                <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
                  <div>
                    <h3 className="font-black text-sm text-slate-900 dark:text-white leading-snug">
                      {prod.name}
                    </h3>
                    <div className="text-[11px] text-slate-400 mt-0.5 flex items-center gap-2">
                      <span>{prod.station}</span>
                      <span>•</span>
                      <span>{prod.salesCount} sold</span>
                    </div>
                  </div>

                  {/* Stock Bar */}
                  <div className="space-y-1">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-slate-500 font-medium">Stock Level:</span>
                      <span
                        className={`font-black ${
                          prod.stock === 0
                            ? "text-rose-600"
                            : prod.stock <= prod.lowStockThreshold
                            ? "text-amber-600"
                            : "text-emerald-600"
                        }`}
                      >
                        {prod.stock} units
                      </span>
                    </div>
                    <div className="w-full h-1.5 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full transition-all duration-300 ${
                          prod.stock === 0
                            ? "w-0 bg-rose-500"
                            : prod.stock <= prod.lowStockThreshold
                            ? "w-1/4 bg-amber-500"
                            : "w-3/4 bg-emerald-500"
                        }`}
                      />
                    </div>
                  </div>

                  {/* Restock & Actions */}
                  <div className="pt-2 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
                    <div className="flex items-center gap-1">
                      <button
                        onClick={() => handleQuickRestock(prod.id, 10)}
                        className="px-2 py-1 rounded-lg text-[10px] font-bold bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400 hover:bg-emerald-100 dark:hover:bg-emerald-900 transition-colors cursor-pointer"
                        title="Quick Restock +10"
                      >
                        +10
                      </button>
                      <button
                        onClick={() => handleQuickRestock(prod.id, 25)}
                        className="px-2 py-1 rounded-lg text-[10px] font-bold bg-teal-50 dark:bg-teal-950/40 text-teal-600 dark:text-teal-400 hover:bg-teal-100 dark:hover:bg-teal-900 transition-colors cursor-pointer"
                        title="Quick Restock +25"
                      >
                        +25
                      </button>
                    </div>

                    <div className="flex items-center gap-1">
                      {/* Quick Discount Toggle Button */}
                      <button
                        onClick={() => handleToggleDiscount(prod.id)}
                        className={`p-1.5 rounded-lg transition-colors cursor-pointer ${
                          prod.isDiscount
                            ? "text-rose-600 bg-rose-50 dark:bg-rose-950/40 hover:bg-rose-100 border border-rose-200 dark:border-rose-900"
                            : "text-slate-400 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/30"
                        }`}
                        title={
                          prod.isDiscount
                            ? `Discount condition active: ${prod.discountPercent || 15}% OFF (Click to turn off)`
                            : "Apply discount condition (Click to activate 15% OFF)"
                        }
                      >
                        <BadgePercent className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => handleOpenEditModal(prod)}
                        className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
                        title="Edit Product"
                      >
                        <Edit2 className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => handleDeleteProduct(prod.id, prod.name)}
                        className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/30 transition-colors cursor-pointer"
                        title="Delete Product"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        /* Table View */
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-xs overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs text-slate-600 dark:text-slate-300">
              <thead className="bg-slate-50 dark:bg-slate-800/60 text-slate-400 dark:text-slate-400 text-[11px] font-bold uppercase tracking-wider border-b border-slate-100 dark:border-slate-800">
                <tr>
                  <th className="px-4 py-3.5">SKU / Item</th>
                  <th className="px-4 py-3.5">Category</th>
                  <th className="px-4 py-3.5">Price & Discount</th>
                  <th className="px-4 py-3.5">Station</th>
                  <th className="px-4 py-3.5">Cost / Margin</th>
                  <th className="px-4 py-3.5">Stock Units</th>
                  <th className="px-4 py-3.5">Status</th>
                  <th className="px-4 py-3.5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800 font-medium">
                {filteredProducts.map((prod) => {
                  const margin = Math.round(((prod.price - prod.cost) / prod.price) * 100);
                  return (
                    <tr
                      key={prod.id}
                      className="hover:bg-slate-50/80 dark:hover:bg-slate-800/40 transition-colors"
                    >
                      <td className="px-4 py-3.5">
                        <div className="flex items-center gap-3">
                          <img
                            src={prod.imageUrl}
                            alt={prod.name}
                            className="w-10 h-10 rounded-xl object-cover shrink-0"
                          />
                          <div>
                            <div className="font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                              <span>{prod.name}</span>
                              {prod.isDiscount && (
                                <span className="px-1.5 py-0.2 rounded-full bg-rose-500 text-white text-[9px] font-black uppercase tracking-wider">
                                  {prod.discountPercent || 15}% OFF
                                </span>
                              )}
                            </div>
                            <div className="text-[11px] font-mono text-slate-400">
                              {prod.sku}
                            </div>
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-3.5">
                        <span className="px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-[11px] font-semibold">
                          {prod.category}
                        </span>
                      </td>
                      <td className="px-4 py-3.5">
                        <div className="flex items-baseline gap-1.5">
                          <span className="font-black text-slate-900 dark:text-white">
                            ${prod.price.toFixed(2)}
                          </span>
                          {prod.isDiscount && prod.originalPrice && (
                            <span className="text-[11px] line-through text-slate-400">
                              ${prod.originalPrice.toFixed(2)}
                            </span>
                          )}
                        </div>
                        {prod.isDiscount ? (
                          <div className="text-[10px] text-rose-600 dark:text-rose-400 font-bold flex items-center gap-1">
                            <Flame className="w-2.5 h-2.5" />
                            Discount Active
                          </div>
                        ) : (
                          <div className="text-[10px] text-slate-400">Standard Price</div>
                        )}
                      </td>
                      <td className="px-4 py-3.5 text-slate-500">{prod.station}</td>
                      <td className="px-4 py-3.5">
                        <span className="text-slate-400">${prod.cost.toFixed(2)}</span>
                        <span className="ml-1.5 text-emerald-600 font-bold">({margin}%)</span>
                      </td>
                      <td className="px-4 py-3.5 font-bold">
                        <span
                          className={
                            prod.stock === 0
                              ? "text-rose-600 font-black"
                              : prod.stock <= prod.lowStockThreshold
                              ? "text-amber-600 font-bold"
                              : "text-slate-800 dark:text-slate-100"
                          }
                        >
                          {prod.stock} units
                        </span>
                      </td>
                      <td className="px-4 py-3.5">
                        <span
                          className={`px-2 py-0.5 rounded-full text-[10px] font-black uppercase ${
                            prod.status === "In Stock"
                              ? "bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 border border-emerald-200 dark:border-emerald-800"
                              : prod.status === "Low Stock"
                              ? "bg-amber-50 dark:bg-amber-950/40 text-amber-600 border border-amber-200 dark:border-amber-800"
                              : "bg-rose-50 dark:bg-rose-950/40 text-rose-600 border border-rose-200 dark:border-rose-800"
                          }`}
                        >
                          {prod.status}
                        </span>
                      </td>
                      <td className="px-4 py-3.5 text-right">
                        <div className="flex items-center justify-end gap-1">
                          <button
                            onClick={() => handleToggleDiscount(prod.id)}
                            className={`p-1.5 rounded-lg transition-colors cursor-pointer ${
                              prod.isDiscount
                                ? "text-rose-600 bg-rose-50 dark:bg-rose-950/40 hover:bg-rose-100"
                                : "text-slate-400 hover:text-rose-600 hover:bg-rose-50"
                            }`}
                            title={prod.isDiscount ? "Remove Discount" : "Apply Discount"}
                          >
                            <BadgePercent className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => handleQuickRestock(prod.id, 10)}
                            className="px-2 py-1 rounded-lg text-[10px] font-bold bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 hover:bg-emerald-100 cursor-pointer"
                            title="Restock +10"
                          >
                            +10
                          </button>
                          <button
                            onClick={() => handleOpenEditModal(prod)}
                            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
                            title="Edit"
                          >
                            <Edit2 className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => handleDeleteProduct(prod.id, prod.name)}
                            className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/30 transition-colors cursor-pointer"
                            title="Delete"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Add / Edit Product Modal */}
      {isModalOpen && (
        <div
          onClick={(e) => {
            if (e.target === e.currentTarget) setIsModalOpen(false);
          }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-xs overscroll-contain overflow-y-auto"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-2xl max-w-lg w-full overflow-hidden animate-in fade-in zoom-in-95 duration-200 overscroll-contain my-auto"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100 dark:border-slate-800">
              <div className="flex items-center gap-2">
                <div className="w-9 h-9 rounded-xl bg-emerald-50 dark:bg-emerald-950 text-emerald-600 flex items-center justify-center">
                  <Boxes className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-slate-900 dark:text-white">
                    {editingProduct ? "Edit Inventory Item" : "Add New Stock SKU"}
                  </h3>
                  <p className="text-xs text-slate-400">
                    SKU specifications, stock levels, reorder thresholds & pricing
                  </p>
                </div>
              </div>
              <button
                onClick={() => setIsModalOpen(false)}
                className="text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
              >
                <XCircle className="w-5 h-5" />
              </button>
            </div>

            {/* Form */}
            <form onSubmit={handleSaveProduct} className="p-6 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    SKU Code *
                  </label>
                  <input
                    type="text"
                    required
                    value={formSku}
                    onChange={(e) => setFormSku(e.target.value)}
                    className="w-full px-3.5 py-2 text-xs rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-100 font-mono focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Category *
                  </label>
                  <select
                    value={formCategory}
                    onChange={(e) => setFormCategory(e.target.value)}
                    className="w-full px-3.5 py-2 text-xs rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500"
                  >
                    {CATEGORIES.filter((c) => c !== "All").map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Item / Stock Name *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Artisanal Burrata Pizza"
                  value={formName}
                  onChange={(e) => setFormName(e.target.value)}
                  className="w-full px-3.5 py-2 text-xs rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500"
                />
              </div>

              {/* Pricing & Stock Grid */}
              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Sale Price ($) *
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    required
                    value={formPrice}
                    onChange={(e) => setFormPrice(e.target.value)}
                    className="w-full px-3.5 py-2 text-xs rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Cost Price ($)
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    value={formCost}
                    onChange={(e) => setFormCost(e.target.value)}
                    className="w-full px-3.5 py-2 text-xs rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Stock Units *
                  </label>
                  <input
                    type="number"
                    required
                    value={formStock}
                    onChange={(e) => setFormStock(e.target.value)}
                    className="w-full px-3.5 py-2 text-xs rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500"
                  />
                </div>
              </div>

              {/* ══════ PROMOTIONAL DISCOUNT CONDITION ══════ */}
              <div className="p-3.5 rounded-xl bg-gradient-to-r from-rose-500/10 via-orange-500/10 to-amber-500/10 border border-rose-200 dark:border-rose-900/40 space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <BadgePercent className="w-4 h-4 text-rose-500" />
                    <div>
                      <span className="text-xs font-bold text-slate-800 dark:text-slate-100 block">
                        Promotional Discount Condition (isDiscount)
                      </span>
                      <span className="text-[10px] text-slate-500 block">
                        Mark this product as on sale and highlight discount badge
                      </span>
                    </div>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={formIsDiscount}
                      onChange={(e) => setFormIsDiscount(e.target.checked)}
                      className="sr-only peer"
                    />
                    <div className="w-9 h-5 bg-slate-300 dark:bg-slate-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-rose-500"></div>
                  </label>
                </div>

                {formIsDiscount && (
                  <div className="pt-2 border-t border-rose-200/60 dark:border-rose-900/40 grid grid-cols-2 gap-3 animate-in fade-in duration-150">
                    <div>
                      <label className="block text-[11px] font-semibold text-slate-700 dark:text-slate-300 mb-1">
                        Discount Percentage (%)
                      </label>
                      <div className="relative">
                        <input
                          type="number"
                          min="1"
                          max="95"
                          placeholder="15"
                          value={formDiscountPercent}
                          onChange={(e) => setFormDiscountPercent(e.target.value)}
                          className="w-full px-3 py-1.5 text-xs rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-rose-500/20 focus:border-rose-500"
                        />
                        <Percent className="w-3.5 h-3.5 absolute right-3 top-1/2 -translate-y-1/2 text-slate-400" />
                      </div>
                    </div>

                    <div>
                      <label className="block text-[11px] font-semibold text-slate-700 dark:text-slate-300 mb-1">
                        Original List Price ($)
                      </label>
                      <input
                        type="number"
                        step="0.01"
                        placeholder="e.g. 22.00 (optional)"
                        value={formOriginalPrice}
                        onChange={(e) => setFormOriginalPrice(e.target.value)}
                        className="w-full px-3 py-1.5 text-xs rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-rose-500/20 focus:border-rose-500"
                      />
                    </div>
                  </div>
                )}
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Kitchen Station
                  </label>
                  <input
                    type="text"
                    value={formStation}
                    onChange={(e) => setFormStation(e.target.value)}
                    className="w-full px-3.5 py-2 text-xs rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Item Image URL
                  </label>
                  <input
                    type="url"
                    placeholder="https://..."
                    value={formImage}
                    onChange={(e) => setFormImage(e.target.value)}
                    className="w-full px-3.5 py-2 text-xs rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500"
                  />
                </div>
              </div>

              {/* Actions */}
              <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-100 dark:border-slate-800">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 text-xs font-semibold text-slate-600 dark:text-slate-400 hover:text-slate-800 dark:hover:text-white rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 text-xs font-bold text-white bg-gradient-to-r from-emerald-600 to-teal-600 rounded-xl shadow-md shadow-emerald-950/20 hover:scale-102 active:scale-98 transition-all cursor-pointer"
                >
                  {editingProduct ? "Update Stock Item" : "Save Stock Item"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
