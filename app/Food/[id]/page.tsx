"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import TopBar from "../../components/topbar";
import Navbar from "../../components/navbar";
import Footer from "../../components/Footer";
import {
  ArrowLeft,
  Clock,
  Flame,
  Heart,
  ShoppingBag,
  Star,
  Plus,
  Minus,
  Check,
  Sparkles,
  ChevronRight,
  ShieldCheck,
  UtensilsCrossed,
  Leaf,
} from "lucide-react";
import {
  FoodMenuItem,
  getFoodById,
  getRelatedFoods,
  FOOD_ITEMS,
} from "../foodData";
import { useOrders, calculateItemRewardPoints } from "../../context/OrderContext";
import { useAuth } from "../../context/AuthContext";
import { useLanguage } from "../../context/LanguageContext";

export default function FoodDetailPage() {
  const params = useParams();
  const router = useRouter();
  const id = String(params?.id || "");

  const { addToCart } = useOrders();
  const { requireAuth } = useAuth();
  const { t, getFoodTranslation, getCategoryLabel, translateBadge, isKhmer } = useLanguage();

  const [food, setFood] = useState<FoodMenuItem | null>(null);
  const [relatedFoods, setRelatedFoods] = useState<FoodMenuItem[]>([]);
  const [quantity, setQuantity] = useState(1);
  const [isLiked, setIsLiked] = useState(false);
  const [isAdded, setIsAdded] = useState(false);
  const [loading, setLoading] = useState(true);

  // Load food data and related foods whenever `id` changes
  useEffect(() => {
    setLoading(true);
    setQuantity(1);

    // 1. Try finding in centralized food items catalog
    let foundFood: FoodMenuItem | undefined = getFoodById(id);

    // 2. Fallback to sessionStorage if not found in catalog (e.g. customized dynamic dish)
    if (!foundFood && typeof window !== "undefined") {
      try {
        const stored = sessionStorage.getItem("selectedFood");
        if (stored) {
          const parsed = JSON.parse(stored);
          if (String(parsed.id).toLowerCase() === String(id).toLowerCase()) {
            foundFood = parsed;
          }
        }
      } catch (err) {
        console.error("Error reading food from sessionStorage:", err);
      }
    }

    if (foundFood) {
      setFood(foundFood);
      // Save to sessionStorage for consistency
      try {
        sessionStorage.setItem("selectedFood", JSON.stringify(foundFood));
      } catch { }

      // Get related dishes belonging to the same category
      const related = getRelatedFoods(foundFood, 4);
      setRelatedFoods(related);
    } else {
      setFood(null);
      setRelatedFoods([]);
    }

    setLoading(false);
    // Scroll smoothly to top on navigation to new food detail
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [id]);

  // Current dish translated labels
  const translated = food
    ? getFoodTranslation(food.name, food.description, food.category, food.tag)
    : { name: "", description: "", category: "", tag: "" };
  const displayName = translated.name || food?.name || "";
  const displayDesc = translated.description || food?.description || "";
  const displayCategory = translated.category || (food ? getCategoryLabel(food.category) : "");
  const displayTag = translated.tag || (food?.tag ? translateBadge(food.tag) : "");

  const handleAddToCart = () => {
    if (!food) return;

    requireAuth(() => {
      setIsAdded(true);
      const pointsEarned = calculateItemRewardPoints(food) * quantity;

      addToCart({
        id: food.id,
        name: food.name,
        category: food.category,
        categoryId: food.categoryId,
        price: food.price,
        imageUrl: food.imageUrl,
        quantity: quantity,
        rewardPoints: pointsEarned,
      });

      setTimeout(() => setIsAdded(false), 2000);
    }, isKhmer ? `សូមចូលគណនីដើម្បីដាក់ ${displayName} ចូលកន្ត្រក។` : `Please log in to add ${food.name} to cart.`);
  };

  const handleRelatedClick = (item: FoodMenuItem) => {
    try {
      sessionStorage.setItem("selectedFood", JSON.stringify(item));
    } catch { }
    router.push(`/Food/${item.id}`);
  };

  // Loading state
  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 flex flex-col justify-between">
        <div>
          <TopBar />
          <Navbar />
          <div className="flex min-h-[60vh] items-center justify-center">
            <div className="text-center">
              <div className="mx-auto h-12 w-12 animate-spin rounded-full border-4 border-gray-200 border-t-emerald-600" />
              <p className="mt-4 text-sm font-medium text-gray-500">
                {isKhmer ? "កំពុងទាញយកព័ត៌មានមុខម្ហូប..." : "Loading food details..."}
              </p>
            </div>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  // Food not found state
  if (!food) {
    return (
      <div className="min-h-screen bg-slate-50 flex flex-col justify-between">
        <div>
          <TopBar />
          <Navbar />
          <div className="flex min-h-[60vh] items-center justify-center px-6">
            <div className="text-center max-w-md bg-white p-8 rounded-3xl border border-gray-200 shadow-sm">
              <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center">
                <UtensilsCrossed size={32} />
              </div>
              <h1 className="text-2xl font-bold text-gray-900">
                {isKhmer ? "រកមិនឃើញមុខម្ហូបទេ" : "No Food Found"}
              </h1>
              <p className="mt-2 text-sm text-gray-500">
                {isKhmer
                  ? "មុខម្ហូបដែលលោកអ្នកកំពុងស្វែងរក ប្រហែលជាត្រូវបានផ្លាស់ប្តូរ ឬមិនទាន់មានក្នុងបញ្ជីមុខម្ហូបនៅឡើយទេ។"
                  : "Food you are looking for may have been changed or not yet available in the menu."}
              </p>
              <Link
                href="/Food"
                className="mt-6 inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-6 py-3 text-sm font-bold text-white transition hover:bg-emerald-700 shadow-md shadow-emerald-600/20"
              >
                <ArrowLeft size={18} />
                {t("foodDetail.backToMenu", isKhmer ? "ត្រឡប់ទៅម៉ឺនុយ" : "Back to Menu")}
              </Link>
            </div>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  const totalPrice = (food.price * quantity).toFixed(2);
  const rewardPoints = calculateItemRewardPoints(food) * quantity;

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col justify-between">
      <div>
        <TopBar />
        <Navbar />

        {/* Breadcrumb Header */}
        <div className="border-b border-gray-200/80 bg-white">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-3.5 flex items-center justify-between">
            <div className="flex items-center gap-2 text-xs sm:text-sm text-gray-500 flex-wrap">
              <Link href="/" className="hover:text-emerald-600 transition">
                {t("nav.home", "Home")}
              </Link>
              <ChevronRight size={14} className="text-gray-400" />
              <Link href="/Food" className="hover:text-emerald-600 transition">
                {t("nav.food", "Food Menu")}
              </Link>
              <ChevronRight size={14} className="text-gray-400" />
              <span className="text-emerald-700 font-semibold">{displayCategory}</span>
              <ChevronRight size={14} className="text-gray-400 hidden sm:inline" />
              <span className="text-gray-900 font-medium truncate max-w-[200px] hidden sm:inline">
                {displayName}
              </span>
            </div>

            <Link
              href="/Food"
              className="inline-flex items-center gap-1.5 rounded-xl border border-gray-200 bg-white px-3 py-1.5 text-xs font-semibold text-gray-700 shadow-2xs hover:bg-emerald-50 hover:text-emerald-700 hover:border-emerald-300 transition"
            >
              <ArrowLeft size={14} />
              <span>{t("foodDetail.backToMenu", isKhmer ? "ត្រឡប់ទៅម៉ឺនុយ" : "Back to Menu")}</span>
            </Link>
          </div>
        </div>

        {/* =========================
            FOOD DETAIL SECTION
        ========================= */}
        <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
          <div className="grid gap-10 lg:grid-cols-2 lg:gap-12 items-start">
            {/* Left: Food Image Showcase */}
            <div className="relative overflow-hidden rounded-3xl bg-white p-2.5 sm:p-4 border border-gray-200 shadow-md">
              <div className="relative h-[360px] sm:h-[480px] w-full overflow-hidden rounded-2xl bg-gray-100">
                <img
                  src={food.imageUrl}
                  alt={displayName}
                  className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                />

                {/* Ambient Bottom Gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent pointer-events-none" />

                {/* Top Badges */}
                <div className="absolute top-4 left-4 right-4 flex items-center justify-between pointer-events-none">
                  <div className="flex items-center gap-2 flex-wrap">
                    {displayTag && (
                      <span className="rounded-full bg-emerald-600 px-3.5 py-1 text-xs font-bold text-white shadow-md">
                        {displayTag}
                      </span>
                    )}
                    {food.isNew && (
                      <span className="rounded-full bg-amber-500 px-3 py-1 text-xs font-black text-white shadow-md">
                        {isKhmer ? "ថ្មី" : "NEW"}
                      </span>
                    )}
                    <span className="rounded-full bg-black/60 backdrop-blur-md px-3 py-1 text-xs font-medium text-white border border-white/10">
                      {displayCategory}
                    </span>
                  </div>
                </div>

                {/* Bottom Image Info */}
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-xs font-medium text-white pointer-events-none">
                  <span className="backdrop-blur-md bg-black/40 px-3 py-1 rounded-xl flex items-center gap-1.5">
                    <Star size={13} className="fill-amber-400 text-amber-400" />
                    <span>
                      {food.rating} ({food.reviews} {isKhmer ? "ការវាយតម្លៃពិត" : "verified reviews"})
                    </span>
                  </span>
                  {food.prepTime && (
                    <span className="backdrop-blur-md bg-black/40 px-3 py-1 rounded-xl flex items-center gap-1.5">
                      <Clock size={13} className="text-amber-300" />
                      {isKhmer ? food.prepTime.replace("min", "នាទី") : food.prepTime}
                    </span>
                  )}
                </div>
              </div>
            </div>

            {/* Right: Food Details & Purchase Actions */}
            <div className="flex flex-col justify-start">
              {/* Category & Badge */}
              <div className="flex items-center gap-2 mb-2">
                <span className="text-xs font-extrabold uppercase tracking-widest text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-lg">
                  {displayCategory}
                </span>
                <span className="text-xs text-gray-400">•</span>
                <span className="text-xs font-medium text-gray-500 flex items-center gap-1">
                  <ShieldCheck size={14} className="text-emerald-600" />{" "}
                  {isKhmer ? "ចុងភៅបានផ្ទៀងផ្ទាត់" : "Chef Verified"}
                </span>
              </div>

              {/* Dish Title */}
              <h1 className="text-3xl font-black text-gray-900 sm:text-4xl tracking-tight leading-tight">
                {displayName}
              </h1>

              {/* Rating & Reviews Bar */}
              <div className="mt-3 flex items-center gap-3">
                <div className="flex items-center gap-1.5 bg-amber-50 px-3 py-1 rounded-full border border-amber-200">
                  <Star size={16} className="fill-amber-400 text-amber-400" />
                  <span className="font-bold text-gray-900 text-sm">{food.rating}</span>
                </div>
                <span className="text-sm text-gray-500">
                  ({food.reviews} {isKhmer ? "ការវាយតម្លៃពីអតិថិជន" : "customer reviews"})
                </span>
                <span className="text-gray-300">•</span>
                <span className="text-xs font-semibold text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200">
                  {isKhmer ? "មានក្នុងស្តុក & ស្រស់ៗ" : "In Stock & Fresh"}
                </span>
              </div>

              {/* Description */}
              <p className="mt-5 text-sm sm:text-base leading-relaxed text-gray-600 border-t border-gray-100 pt-4">
                {displayDesc}
              </p>

              {/* Key Features & Nutritious Specs */}
              <div className="mt-6 grid grid-cols-2 sm:grid-cols-3 gap-3">
                {food.prepTime && (
                  <div className="rounded-2xl border border-gray-200 bg-white p-3.5 shadow-2xs">
                    <Clock size={20} className="text-emerald-600 mb-1" />
                    <p className="text-[11px] text-gray-400 uppercase font-medium">
                      {t("foodDetail.prepTime", isKhmer ? "រយៈពេលចម្អិន" : "Prep Time")}
                    </p>
                    <p className="font-bold text-gray-900 text-sm">
                      {isKhmer ? food.prepTime.replace("min", "នាទី") : food.prepTime}
                    </p>
                  </div>
                )}

                {food.calories !== undefined && (
                  <div className="rounded-2xl border border-gray-200 bg-white p-3.5 shadow-2xs">
                    <Flame size={20} className="text-orange-500 mb-1" />
                    <p className="text-[11px] text-gray-400 uppercase font-medium">
                      {t("foodDetail.calories", isKhmer ? "កាឡូរី" : "Calories")}
                    </p>
                    <p className="font-bold text-gray-900 text-sm">
                      {food.calories} {isKhmer ? "កាឡូរី" : "kcal"}
                    </p>
                  </div>
                )}

                {food.isVegetarian && (
                  <div className="rounded-2xl border border-gray-200 bg-white p-3.5 shadow-2xs">
                    <Leaf size={20} className="text-emerald-600 mb-1" />
                    <p className="text-[11px] text-gray-400 uppercase font-medium">
                      {isKhmer ? "របបអាហារ" : "Dietary"}
                    </p>
                    <p className="font-bold text-emerald-600 text-sm">
                      {isKhmer ? "បួស ១០០%" : "100% Vegetarian"}
                    </p>
                  </div>
                )}
              </div>

              {/* Price, Quantity & Add to Cart Action Area */}
              <div className="mt-7 rounded-2xl bg-gradient-to-br from-emerald-50/70 via-white to-teal-50/40 p-3.5 sm:p-5 border border-emerald-100/90 shadow-sm">
                {/* Top Info Bar: Reward Points & Wishlist */}
                <div className="flex items-center justify-between gap-2 mb-3.5">
                  {rewardPoints > 0 ? (
                    <div className="inline-flex items-center gap-1.5 bg-amber-100/90 border border-amber-300 text-amber-900 px-2.5 py-1 rounded-xl text-xs font-bold shadow-2xs">
                      <Sparkles size={13} className="text-amber-600" />
                      <span>
                        {isKhmer
                          ? `ទទួលបាន +${rewardPoints} ពិន្ទុរង្វាន់`
                          : `Earns +${rewardPoints} Reward Pts`}
                      </span>
                    </div>
                  ) : (
                    <span className="text-[11px] font-semibold text-gray-400 uppercase tracking-wider">
                      {isKhmer ? "ការផ្តល់ជូនពិសេស" : "Special Offer"}
                    </span>
                  )}

                  {/* Wishlist Heart */}
                  <button
                    type="button"
                    onClick={() => setIsLiked(!isLiked)}
                    className={`flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-xl border transition active:scale-90 ${
                      isLiked
                        ? "border-rose-200 bg-rose-50 text-rose-500 shadow-2xs"
                        : "border-gray-200 bg-white text-gray-500 hover:border-rose-200 hover:bg-rose-50 hover:text-rose-500 shadow-2xs"
                    }`}
                    aria-label="Save to wishlist"
                    title={isLiked ? "Remove from wishlist" : "Add to wishlist"}
                  >
                    <Heart size={18} className={isLiked ? "fill-rose-500" : ""} />
                  </button>
                </div>

                {/* Responsive Row with Price, Quantity, and Add to Cart */}
                <div className="flex items-center gap-2 sm:gap-3">
                  {/* 1. តម្លៃ (Price): Defined specific width */}
                  <div className="w-[85px] sm:w-[120px] shrink-0">
                    <span className="text-[10px] sm:text-xs font-bold text-gray-400 uppercase tracking-wider block leading-none mb-1">
                      {quantity > 1 ? (isKhmer ? "សរុប" : "Total") : (isKhmer ? "តម្លៃ" : "Price")}
                    </span>
                    <div className="flex items-baseline gap-1">
                      <span className="text-xl sm:text-2xl font-black text-emerald-700 font-mono tracking-tight leading-none">
                        ${totalPrice}
                      </span>
                    </div>
                    {food.originalPrice && food.originalPrice > food.price && (
                      <span className="text-[11px] text-gray-400 line-through font-mono block leading-none mt-1">
                        ${(food.originalPrice * quantity).toFixed(2)}
                      </span>
                    )}
                  </div>

                  {/* 2. ចំនួន (Quantity): Defined specific width */}
                  <div className="w-[100px] sm:w-[125px] shrink-0 flex items-center justify-between rounded-xl border border-gray-200 bg-white p-1 shadow-2xs">
                    <button
                      type="button"
                      onClick={() => setQuantity((prev) => Math.max(1, prev - 1))}
                      disabled={quantity <= 1}
                      className="flex h-9 w-8 sm:h-10 sm:w-9 items-center justify-center rounded-lg text-gray-600 hover:bg-gray-100 active:scale-90 transition disabled:opacity-30 disabled:pointer-events-none cursor-pointer"
                      aria-label="Decrease quantity"
                    >
                      <Minus size={14} />
                    </button>
                    <span className="w-6 sm:w-8 text-center text-sm sm:text-base font-bold text-gray-900 font-mono select-none">
                      {quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() => setQuantity((prev) => prev + 1)}
                      className="flex h-9 w-8 sm:h-10 sm:w-9 items-center justify-center rounded-lg text-gray-600 hover:bg-gray-100 active:scale-90 transition cursor-pointer"
                      aria-label="Increase quantity"
                    >
                      <Plus size={14} />
                    </button>
                  </div>

                  {/* 3. Add to Cart: Defined flexible width */}
                  <button
                    type="button"
                    onClick={handleAddToCart}
                    className={`flex flex-1 items-center justify-center gap-1.5 sm:gap-2 h-11 sm:h-12 rounded-xl px-2 sm:px-4 font-bold text-white shadow-md transition-all active:scale-95 min-w-[110px] cursor-pointer ${
                      isAdded
                        ? "bg-emerald-700 shadow-emerald-700/20"
                        : "bg-emerald-600 hover:bg-emerald-700 shadow-emerald-600/20"
                    }`}
                  >
                    {isAdded ? (
                      <>
                        <Check size={18} className="stroke-[3] shrink-0" />
                        <span className="text-xs sm:text-sm font-bold truncate">
                          {isKhmer ? "បានបញ្ចូល!" : "Added!"}
                        </span>
                      </>
                    ) : (
                      <>
                        <ShoppingBag size={18} className="shrink-0" />
                        <span className="text-xs sm:text-sm font-bold truncate">
                          {t("foodDetail.addToCart", isKhmer ? "ដាក់ចូលកន្ត្រក" : "Add to Cart")}
                        </span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ========================================================
            RELATED FOODS / SIMILAR DISHES SECTION
          ======================================================== */}
        <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pb-20 pt-4">
          <div className="border-t border-gray-200/80 pt-10">
            <div className="mb-8 flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 tracking-tight">
                  {t("foodDetail.relatedDishes", isKhmer ? "មុខម្ហូបដែលអ្នកអាចនឹងចូលចិត្ត" : "You May Also Like")}
                </h2>
                <p className="mt-1 text-xs sm:text-sm text-gray-500 max-w-xl">
                  {isKhmer ? (
                    <>មុខម្ហូបឈ្ងុយឆ្ងាញ់ជាច្រើនទៀតក្នុងប្រភេទពាក់ព័ន្ធនឹង <strong>{displayName}</strong></>
                  ) : (
                    <>More delicious food in the category related to <strong>{food.name}</strong></>
                  )}
                </p>
              </div>

              <Link
                href={`/Food?category=${food.categoryId}`}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-700 bg-emerald-50 hover:bg-emerald-100 px-4 py-2 rounded-xl transition self-start md:self-auto"
              >
                <span>
                  {isKhmer ? `មើលទាំងអស់ ${displayCategory}` : `View All ${displayCategory}`}
                </span>
                <ChevronRight size={14} />
              </Link>
            </div>

            {relatedFoods.length === 0 ? (
              <div className="rounded-3xl border border-gray-200 bg-white p-12 text-center text-gray-500 shadow-2xs">
                <UtensilsCrossed size={36} className="mx-auto text-gray-300 mb-3" />
                <p className="font-semibold text-gray-700">
                  {isKhmer ? "មិនមានមុខម្ហូបបន្ថែមក្នុងប្រភេទនេះទេ" : "No more food available in this category"}
                </p>
                <p className="text-xs text-gray-400 mt-1">
                  {isKhmer
                    ? "សូមចូលទៅកាន់បញ្ជីមុខម្ហូបពេញលេញដើម្បីជ្រើសរើសបន្ថែម"
                    : "Please check out the full menu to choose more"}
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {relatedFoods.map((item) => {
                  const itemTrans = getFoodTranslation(item.name, item.description, item.category, item.tag);
                  const itemDisplayName = itemTrans.name || item.name;
                  const itemDisplayDesc = itemTrans.description || item.description;
                  const itemDisplayCategory = itemTrans.category || getCategoryLabel(item.category);
                  const itemDisplayTag = itemTrans.tag || (item.tag ? translateBadge(item.tag) : "");

                  return (
                    <div
                      key={item.id}
                      onClick={() => handleRelatedClick(item)}
                      className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-2xs transition-all duration-300 hover:-translate-y-1.5 hover:border-emerald-300 hover:shadow-xl cursor-pointer"
                    >
                      {/* Media Picture */}
                      <div className="relative h-48 w-full overflow-hidden bg-gray-100">
                        <img
                          src={item.imageUrl}
                          alt={itemDisplayName}
                          loading="lazy"
                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-108"
                        />

                        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent pointer-events-none" />

                        {/* Top Badges */}
                        <div className="absolute top-3 left-3 right-3 flex items-center justify-between pointer-events-none">
                          <span className="rounded-full bg-emerald-600/90 backdrop-blur-md px-2.5 py-0.5 text-[11px] font-semibold text-white shadow-2xs">
                            {itemDisplayCategory}
                          </span>
                          {itemDisplayTag && (
                            <span className="rounded-full bg-black/60 backdrop-blur-md px-2 py-0.5 text-[10px] font-bold text-white">
                              {itemDisplayTag}
                            </span>
                          )}
                        </div>

                        {/* Bottom Info */}
                        {item.prepTime && (
                          <div className="absolute bottom-2.5 left-3 text-[11px] text-white/95 font-medium pointer-events-none">
                            <span className="backdrop-blur-sm bg-black/40 px-2 py-0.5 rounded-md flex items-center gap-1">
                              <Clock size={11} className="text-amber-300" />
                              {isKhmer ? item.prepTime.replace("min", "នាទី") : item.prepTime}
                            </span>
                          </div>
                        )}
                      </div>

                      {/* Content */}
                      <div className="flex flex-1 flex-col justify-between p-4">
                        <div>
                          {/* Rating */}
                          <div className="flex items-center gap-1 text-xs text-amber-500 mb-1">
                            <Star size={13} className="fill-amber-400 text-amber-400" />
                            <span className="font-bold text-gray-800">{item.rating.toFixed(1)}</span>
                            <span className="text-gray-400 font-normal">({item.reviews})</span>
                          </div>

                          {/* Title */}
                          <h3 className="font-bold text-gray-900 text-sm leading-snug group-hover:text-emerald-700 transition-colors line-clamp-1">
                            {itemDisplayName}
                          </h3>

                          {/* Description */}
                          <p className="mt-1 text-xs text-gray-500 line-clamp-2 leading-relaxed">
                            {itemDisplayDesc}
                          </p>
                        </div>

                        {/* Footer: Price & View Action */}
                        <div className="mt-4 pt-3 border-t border-gray-100 flex items-center justify-between gap-2">
                          <span className="text-base font-black text-emerald-700 font-mono">
                            ${item.price.toFixed(2)}
                          </span>

                          <span className="rounded-xl bg-emerald-50 px-3 py-1.5 text-xs font-bold text-emerald-700 group-hover:bg-emerald-600 group-hover:text-white transition shadow-2xs">
                            {isKhmer ? "មើលម្ហូប →" : "View Dish →"}
                          </span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </section>
      </div>

      <Footer />
    </div>
  );
}
