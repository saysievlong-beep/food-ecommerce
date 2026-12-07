"use client";

import React from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  ShoppingBag,
  ArrowRight,
  Sparkles,
  Check,
  Receipt,
  X,
  Plus,
  Minus,
  Trash2,
  ChevronRight,
  Truck,
} from "lucide-react";
import { useOrders } from "../context/OrderContext";
import { useAuth } from "../context/AuthContext";
import { useLanguage } from "../context/LanguageContext";

export default function FloatingOrderButton() {
  const pathname = usePathname();
  const router = useRouter();
  const { t, isKhmer, getFoodTranslation } = useLanguage();
  const { isVip } = useAuth();
  const {
    cartItems,
    totalCartCount,
    totalCartSubtotal,
    lastAddedItemName,
    activeOrders,
    setSelectedOrder,
    updateCartQuantity,
    removeFromCart,
    clearCart,
    isCartDrawerOpen,
    setIsCartDrawerOpen,
  } = useOrders();

  const isDrawerOpen = isCartDrawerOpen;
  const setIsDrawerOpen = setIsCartDrawerOpen;

  const isOrdersPage = pathname?.toLowerCase() === "/orders";
  const isAuthPage =
    pathname?.toLowerCase().startsWith("/login") ||
    pathname?.toLowerCase().startsWith("/signin");

  const freeDeliveryThreshold = 35;
  const isFreeDelivery = isVip || totalCartSubtotal >= freeDeliveryThreshold;
  const progressToFreeDelivery = isVip
    ? 100
    : Math.min(100, (totalCartSubtotal / freeDeliveryThreshold) * 100);
  const neededForFree = isVip ? 0 : Math.max(0, freeDeliveryThreshold - totalCartSubtotal);

  return (
    <>
      {/* Dynamic "Just Added" Toast Notification */}
      {!isOrdersPage && !isAuthPage && lastAddedItemName && (
        <aside
          aria-label="Item added notification"
          className="fixed top-20 right-4 sm:right-6 z-50 flex items-center gap-2 bg-emerald-950/95 backdrop-blur-md text-white text-xs font-semibold px-4 py-2.5 rounded-2xl shadow-xl border border-emerald-500/40 animate-slideUp pointer-events-none"
        >
          <div className="w-5 h-5 rounded-full bg-emerald-500 flex items-center justify-center text-white">
            <Check size={12} />
          </div>
          <span>
            {t('cart.justAdded', 'Added to order!')} <strong>{lastAddedItemName}</strong>
          </span>
        </aside>
      )}

      {/* QUICK ORDER SLIDE-OVER RIGHT ASIDE DRAWER */}
      {isDrawerOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          {/* Backdrop */}
          <div
            className="fixed inset-0 bg-slate-950/60 backdrop-blur-xs transition-opacity"
            onClick={() => setIsDrawerOpen(false)}
          />

          {/* Right Aside Panel */}
          <aside
            aria-label="Added Cart Menu"
            className="relative w-full max-w-md bg-white h-full shadow-2xl z-10 flex flex-col justify-between overflow-hidden border-l border-gray-200 animate-slideInRight"
          >
            {/* Drawer Header */}
            <div className="bg-gradient-to-r from-emerald-900 via-emerald-800 to-teal-900 text-white p-5 border-b border-emerald-700/50 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-amber-400 text-gray-950 flex items-center justify-center font-black shadow-md">
                  <ShoppingBag size={20} />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h2 className="text-base font-black text-white">{t('cart.yourOrder', 'Your Order Menu')}</h2>
                    <span className="bg-emerald-700/80 text-emerald-200 text-[10px] font-extrabold px-2 py-0.5 rounded-full">
                      {totalCartCount} {totalCartCount === 1 ? t('cart.dish', 'dish') : t('cart.dishes', 'dishes')}
                    </span>
                  </div>
                  <p className="text-[11px] text-emerald-200/90 mt-0.5">
                    {t('cart.orderMenu', 'Live selection & instant payment review')}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setIsDrawerOpen(false)}
                className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
                aria-label="Close drawer"
              >
                <X size={16} />
              </button>
            </div>

            {/* Drawer Body - Scrollable Items */}
            <div className="flex-1 overflow-y-auto p-5 space-y-4">
              {/* Free Delivery Bar */}
              <div className="p-3 bg-emerald-50 rounded-2xl border border-emerald-200 text-xs">
                {isFreeDelivery ? (
                  <div className="flex items-center gap-2 text-emerald-800 font-bold">
                    <Sparkles size={15} className="text-emerald-600 shrink-0" />
                    <span>
                      {isKhmer
                        ? '🎉 អស្ចារ្យ! អ្នកទទួលបានការដឹកជញ្ជូនឥតគិតថ្លៃហើយ!'
                        : '🎉 Awesome! You unlocked FREE Delivery on this order!'}
                    </span>
                  </div>
                ) : (
                  <div>
                    <div className="flex justify-between items-center gap-2 text-gray-700 mb-1.5 font-medium text-[11px]">
                      <span>
                        {isKhmer ? (
                          <>
                            ស្ទើរតែដល់ហើយ! ថែមត្រឹម{' '}
                            <strong className="text-emerald-700 font-extrabold">
                              ${neededForFree.toFixed(2)}
                            </strong>{' '}
                            ទៀត ដើម្បីដឹកជញ្ជូនឥតគិតថ្លៃ 🚀
                          </>
                        ) : (
                          <>
                            Almost there! Add just{' '}
                            <strong className="text-emerald-700 font-extrabold">
                              ${neededForFree.toFixed(2)}
                            </strong>{' '}
                            for FREE delivery 🚀
                          </>
                        )}
                      </span>
                      <span className="text-emerald-700 font-extrabold shrink-0">
                        {Math.round(progressToFreeDelivery)}%
                      </span>
                    </div>
                    <div className="h-1.5 w-full bg-emerald-200/60 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-emerald-600 rounded-full transition-all duration-300"
                        style={{ width: `${progressToFreeDelivery}%` }}
                      />
                    </div>
                  </div>
                )}
              </div>

              {/* Items List */}
              {cartItems.length === 0 ? (
                <div className="py-12 text-center text-gray-400 space-y-3">
                  <ShoppingBag size={40} className="mx-auto text-gray-300" />
                  <p className="text-sm font-semibold text-gray-600">{t('cart.emptyCartTitle', 'Your order is empty')}</p>
                  <p className="text-xs text-gray-400">{t('cart.emptyCartDesc', 'Browse delicious food dishes and add them to your order!')}</p>
                  <Link
                    href="/Food"
                    onClick={() => setIsDrawerOpen(false)}
                    className="inline-flex items-center gap-1.5 mt-2 px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-xl shadow-xs transition-colors"
                  >
                    <span>{t('cart.browseDishesBtn', 'Browse Food Menu')}</span>
                    <ArrowRight size={13} />
                  </Link>
                </div>
              ) : (
                <div className="divide-y divide-gray-100">
                  {cartItems.map((item) => {
                    const trans = getFoodTranslation(item.name, '', item.category);
                    return (
                    <div key={item.id} className="py-3 flex items-center justify-between gap-3 group">
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="relative h-13 w-13 rounded-xl overflow-hidden bg-gray-100 shrink-0 border border-gray-200">
                          <img
                            src={item.imageUrl}
                            alt={trans.name}
                            className="h-full w-full object-cover group-hover:scale-105 transition-transform"
                          />
                        </div>
                        <div className="min-w-0">
                          <h4 className="text-xs font-bold text-gray-900 truncate">
                            {trans.name}
                          </h4>
                          <span className="text-[10px] text-emerald-700 font-semibold bg-emerald-50 px-1.5 py-0.2 rounded">
                            {trans.category}
                          </span>
                          <div className="text-xs font-black text-emerald-800 mt-1">
                            ${(item.price * item.quantity).toFixed(2)}
                            <span className="text-[10px] font-normal text-gray-400 ml-1">
                              (${item.price.toFixed(2)} {isKhmer ? 'ក្នុង១មុខ' : 'ea'})
                            </span>
                          </div>
                        </div>
                      </div>

                      {/* Quantity Controls & Remove */}
                      <div className="flex items-center gap-1.5 shrink-0">
                        <div className="flex items-center gap-1.5 bg-gray-50 border border-gray-200 rounded-xl p-1">
                          <button
                            type="button"
                            onClick={() => updateCartQuantity(item.id, item.quantity - 1)}
                            className="h-6 w-6 rounded-lg bg-white shadow-2xs flex items-center justify-center text-gray-600 hover:text-rose-600 hover:bg-rose-50 transition-colors cursor-pointer"
                          >
                            {item.quantity === 1 ? <Trash2 size={12} /> : <Minus size={12} />}
                          </button>
                          <span className="w-5 text-center text-xs font-bold text-gray-900">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => updateCartQuantity(item.id, item.quantity + 1)}
                            className="h-6 w-6 rounded-lg bg-white shadow-2xs flex items-center justify-center text-gray-600 hover:text-emerald-700 hover:bg-emerald-50 transition-colors cursor-pointer"
                          >
                            <Plus size={12} />
                          </button>
                        </div>
                        <button
                          type="button"
                          onClick={() => removeFromCart(item.id)}
                          className="p-1.5 rounded-lg text-gray-400 hover:text-rose-600 hover:bg-rose-50 transition-colors cursor-pointer"
                          aria-label="Remove item"
                          title={isKhmer ? 'លុបចេញ' : 'Remove item'}
                        >
                          <Trash2 size={13} />
                        </button>
                      </div>
                    </div>
                  );
                  })}
                </div>
              )}

              {/* Active Orders Tracker Preview if Any */}
              {activeOrders.length > 0 && (
                <button
                  type="button"
                  onClick={() => {
                    setIsDrawerOpen(false);
                    const orderToTrack = activeOrders[0];
                    if (orderToTrack) {
                      setSelectedOrder(orderToTrack);
                      router.push(`/Orders?tab=detail&id=${orderToTrack.orderNumber || orderToTrack.id}`);
                    } else {
                      router.push("/Orders");
                    }
                  }}
                  className="mt-4 p-3 bg-amber-50 hover:bg-amber-100/90 border border-amber-200/80 rounded-2xl flex items-center justify-between text-xs transition-all cursor-pointer group shadow-2xs w-full text-left"
                >
                  <div className="flex items-center gap-2.5 text-amber-900 font-bold">
                    <Truck size={15} className="text-amber-700 shrink-0" />
                    <span>{t('common.activeOrder', 'Active Order in Progress')}</span>
                  </div>
                  <span className="text-xs font-bold text-amber-800 flex items-center gap-0.5 group-hover:translate-x-0.5 transition-transform">
                    <span>{t('common.track', 'Track')}</span>
                    <ChevronRight size={13} />
                  </span>
                </button>
              )}
            </div>

            {/* Drawer Footer - Price & Proceed Button */}
            {cartItems.length > 0 && (
              <div className="p-5 bg-gray-50 border-t border-gray-200 space-y-3">
                <div className="space-y-1.5 text-xs text-gray-600">
                  <div className="flex justify-between">
                    <span>{t('cart.subtotal', 'Subtotal')}</span>
                    <span className="font-bold text-gray-900 font-mono">${totalCartSubtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>{t('cart.deliveryFee', 'Est. Delivery')}</span>
                    <span className="font-bold text-emerald-700 font-mono">
                      {isFreeDelivery ? t('cart.free', 'FREE') : "$3.99"}
                    </span>
                  </div>
                </div>

                <div className="pt-2 border-t border-gray-200 flex items-baseline justify-between">
                  <span className="text-xs font-bold text-gray-900 uppercase">{t('cart.total', 'Estimated Total')}</span>
                  <span className="text-xl font-black text-emerald-800 font-mono">
                    ${(totalCartSubtotal + (isFreeDelivery ? 0 : 3.99)).toFixed(2)}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setIsDrawerOpen(false);
                    router.push("/Orders");
                  }}
                  className="w-full py-3.5 bg-gradient-to-r from-emerald-600 to-teal-700 hover:from-emerald-700 hover:to-teal-800 text-white rounded-2xl text-xs font-black flex items-center justify-center gap-2 shadow-lg shadow-emerald-900/20 active:scale-98 transition-all cursor-pointer"
                >
                  <span>{t('cart.checkout', 'Review Order & Payment Bill')}</span>
                  <ArrowRight size={15} />
                </button>

                <div className="flex items-center justify-between text-[11px] text-gray-500 pt-1">
                  <button
                    type="button"
                    onClick={clearCart}
                    className="text-gray-400 hover:text-rose-600 transition-colors cursor-pointer"
                  >
                    {t('cart.clearCart', 'Clear Order')}
                  </button>
                  <Link
                    href="/Food"
                    onClick={() => setIsDrawerOpen(false)}
                    className="text-emerald-700 font-semibold hover:underline"
                  >
                    + {t('cart.browseDishesBtn', 'Add More Dishes')}
                  </Link>
                </div>
              </div>
            )}
          </aside>
        </div>
      )}
    </>
  );
}
