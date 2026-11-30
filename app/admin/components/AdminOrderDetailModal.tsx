"use client";

import React from "react";
import {
  X,
  Package,
  Clock,
  MapPin,
  Phone,
  User,
  CreditCard,
  Truck,
  CheckCircle2,
  Printer,
  ChevronRight,
  ChefHat,
  ArrowRight,
} from "lucide-react";
import { Order } from "../../context/OrderContext";

interface AdminOrderDetailModalProps {
  order: Order | null;
  isOpen: boolean;
  onClose: () => void;
  onUpdateStatus: (orderId: string, newStatus: Order["status"]) => void;
}

export default function AdminOrderDetailModal({
  order,
  isOpen,
  onClose,
  onUpdateStatus,
}: AdminOrderDetailModalProps) {
  React.useEffect(() => {
    if (!isOpen || !order) return;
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
  }, [isOpen, order]);

  if (!isOpen || !order) return null;

  const statusColors: Record<Order["status"], { bg: string; text: string; border: string }> = {
    "Order Confirmed": {
      bg: "bg-blue-50",
      text: "text-blue-700",
      border: "border-blue-200",
    },
    "Preparing in Kitchen": {
      bg: "bg-amber-50",
      text: "text-amber-700",
      border: "border-amber-200",
    },
    "Out for Delivery": {
      bg: "bg-purple-50",
      text: "text-purple-700",
      border: "border-purple-200",
    },
    Delivered: {
      bg: "bg-emerald-50",
      text: "text-emerald-700",
      border: "border-emerald-200",
    },
    Cancelled: {
      bg: "bg-rose-50",
      text: "text-rose-700",
      border: "border-rose-200",
    },
  };

  const currentStatusStyle =
    statusColors[order.status] || {
      bg: "bg-slate-100",
      text: "text-slate-700",
      border: "border-slate-200",
    };

  const getNextStatus = (current: Order["status"]): Order["status"] | null => {
    switch (current) {
      case "Order Confirmed":
        return "Preparing in Kitchen";
      case "Preparing in Kitchen":
        return "Out for Delivery";
      case "Out for Delivery":
        return "Delivered";
      default:
        return null;
    }
  };

  const nextStatus = getNextStatus(order.status);

  return (
    <div
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-xs animate-fadeIn overflow-y-auto overscroll-contain"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-2xl bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden my-auto animate-modalPop overscroll-contain"
      >
        {/* Modal Top Bar */}
        <div className="px-6 py-4.5 bg-slate-900 text-white flex items-center justify-between border-b border-slate-800">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 flex items-center justify-center">
              <Package className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-base font-extrabold text-white">
                  Order #{order.orderNumber}
                </h2>
                <span
                  className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full border ${currentStatusStyle.bg} ${currentStatusStyle.text} ${currentStatusStyle.border}`}
                >
                  {order.status}
                </span>
              </div>
              <p className="text-xs text-slate-400">Placed on {order.createdAt}</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 space-y-5 max-h-[75vh] overflow-y-auto">
          {/* Quick Status Control Bar */}
          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
            <div>
              <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block">
                Manage Live Ticket Status
              </span>
              <p className="text-xs text-slate-700 font-semibold mt-0.5">
                Current: <strong className="text-slate-900">{order.status}</strong>
              </p>
            </div>

            <div className="flex items-center gap-2 w-full sm:w-auto">
              {nextStatus && (
                <button
                  onClick={() => onUpdateStatus(order.id, nextStatus)}
                  className="flex-1 sm:flex-initial px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition-all flex items-center justify-center gap-1.5 shadow-sm"
                >
                  <span>Advance to {nextStatus}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              )}

              <select
                value={order.status}
                onChange={(e) =>
                  onUpdateStatus(order.id, e.target.value as Order["status"])
                }
                className="px-3 py-2 rounded-xl border border-slate-300 bg-white text-xs font-semibold text-slate-700 outline-none focus:border-emerald-500"
              >
                <option value="Order Confirmed">Order Confirmed</option>
                <option value="Preparing in Kitchen">Preparing in Kitchen</option>
                <option value="Out for Delivery">Out for Delivery</option>
                <option value="Delivered">Delivered</option>
                <option value="Cancelled">Cancelled</option>
              </select>
            </div>
          </div>

          {/* Customer & Delivery Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Customer Contact */}
            <div className="p-4 rounded-2xl bg-white border border-slate-200/90 shadow-2xs space-y-2">
              <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
                <User className="w-3.5 h-3.5 text-emerald-600" />
                <span>Customer Details</span>
              </span>
              <div className="text-xs font-bold text-slate-900">
                {order.customer.name}
              </div>
              <div className="text-xs text-slate-600 flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-slate-400" />
                <span>{order.customer.phone || "No phone provided"}</span>
              </div>
              <div className="text-xs text-slate-600 flex items-start gap-2">
                <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0 mt-0.5" />
                <span>{order.customer.address}</span>
              </div>
              {order.customer.notes && (
                <div className="text-[11px] text-amber-700 bg-amber-50 p-2 rounded-lg border border-amber-200 font-medium">
                  Note: {order.customer.notes}
                </div>
              )}
            </div>

            {/* Courier / Delivery Info */}
            <div className="p-4 rounded-2xl bg-white border border-slate-200/90 shadow-2xs space-y-2">
              <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
                <Truck className="w-3.5 h-3.5 text-purple-600" />
                <span>Fulfillment &amp; Courier</span>
              </span>
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-slate-900">
                  {order.deliveryPartner || "In-House Express"}
                </span>
                <span className="text-[10px] bg-emerald-100 text-emerald-800 font-bold px-2 py-0.5 rounded-full">
                  Assigned
                </span>
              </div>
              <div className="text-xs text-slate-600">
                Driver:{" "}
                <strong className="text-slate-800">
                  {order.driver?.name || "Bunreth Chan"}
                </strong>{" "}
                ({order.driver?.phone || "+855 12 998 877"})
              </div>
              <div className="text-xs text-slate-600 flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-slate-400" />
                <span>ETA: {order.estimatedDeliveryTime || "25-35 mins"}</span>
              </div>
              <div className="text-xs text-slate-600 flex items-center gap-1.5">
                <CreditCard className="w-3.5 h-3.5 text-slate-400" />
                <span>
                  Payment: <strong>{order.bill.paymentStatus}</strong> (
                  {order.bill.paymentMethod})
                </span>
              </div>
            </div>
          </div>

          {/* Ordered Dishes List */}
          <div>
            <span className="text-xs font-bold text-slate-700 uppercase tracking-wider block mb-2">
              Ordered Items ({order.items.length})
            </span>
            <div className="divide-y divide-slate-100 border border-slate-200 rounded-2xl overflow-hidden bg-white">
              {order.items.map((item, i) => (
                <div key={i} className="p-3 sm:px-4 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-xl bg-slate-100 overflow-hidden shrink-0 border border-slate-200">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={
                          item.imageUrl ||
                          "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=400&q=80"
                        }
                        alt={item.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div>
                      <h3 className="text-xs font-bold text-slate-900">{item.name}</h3>
                      <div className="text-[11px] text-slate-500 flex items-center gap-2 mt-0.5">
                        <span className="bg-slate-100 px-1.5 py-0.2 rounded-sm text-slate-700 font-semibold">
                          {item.category}
                        </span>
                        <span>
                          ${item.price.toFixed(2)} × {item.quantity}
                        </span>
                      </div>
                      {item.notes && (
                        <p className="text-[10px] text-amber-600 italic">
                          Special: {item.notes}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="text-xs font-extrabold text-slate-900">
                    ${(item.price * item.quantity).toFixed(2)}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Bill Summary */}
          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/90 space-y-1.5 text-xs">
            <div className="flex justify-between text-slate-500">
              <span>Subtotal</span>
              <span>${order.bill.subtotal.toFixed(2)}</span>
            </div>
            {order.bill.discountAmount > 0 && (
              <div className="flex justify-between text-emerald-600 font-medium">
                <span>Discount Promo</span>
                <span>-${order.bill.discountAmount.toFixed(2)}</span>
              </div>
            )}
            <div className="flex justify-between text-slate-500">
              <span>Delivery Fee</span>
              <span>
                {order.bill.deliveryFee === 0
                  ? "FREE"
                  : `$${order.bill.deliveryFee.toFixed(2)}`}
              </span>
            </div>
            <div className="flex justify-between text-slate-500">
              <span>Tax (Included)</span>
              <span>${order.bill.tax.toFixed(2)}</span>
            </div>
            <div className="pt-2 border-t border-slate-200 flex justify-between text-sm font-extrabold text-slate-900">
              <span>Total Bill</span>
              <span className="text-emerald-700 text-base">
                ${order.bill.total.toFixed(2)}
              </span>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-4 bg-slate-50 border-t border-slate-200 flex flex-wrap items-center justify-between gap-2.5">
          <button
            onClick={() => window.print()}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-slate-300 text-xs font-semibold text-slate-700 hover:bg-slate-100 active:scale-95 transition-all cursor-pointer touch-manipulation"
          >
            <Printer className="w-3.5 h-3.5" />
            <span>Print Ticket</span>
          </button>

          <div className="flex items-center gap-2">
            {nextStatus && (
              <button
                onClick={() => {
                  onUpdateStatus(order.id, nextStatus);
                  onClose();
                }}
                className="px-4 py-2 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 active:scale-95 text-white text-xs font-bold shadow-sm shadow-emerald-950/20 transition-all flex items-center gap-1.5 cursor-pointer touch-manipulation"
              >
                <span>Advance to {nextStatus}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            )}

            <button
              onClick={onClose}
              className="px-5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 active:scale-95 text-white text-xs font-bold transition-all cursor-pointer touch-manipulation"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
