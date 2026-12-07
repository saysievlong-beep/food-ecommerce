"use client";

import React, { useState, useEffect, useRef } from "react";
import {
  Bell,
  BellRing,
  CheckCheck,
  Trash2,
  Clock,
  Flame,
  AlertTriangle,
  ShoppingBag,
  Star,
  Volume2,
  VolumeX,
  ChevronRight,
  X,
  Sparkles,
  ExternalLink,
} from "lucide-react";
import { useOrders } from "../../context/OrderContext";

export type NotificationType = "order" | "kitchen" | "inventory" | "review";

export interface AdminNotification {
  id: string;
  type: NotificationType;
  title: string;
  message: string;
  time: string;
  timestamp: number;
  unread: boolean;
  orderId?: string;
  customerName?: string;
  priority?: "high" | "normal" | "low";
}

interface NotificationDropdownProps {
  onNavigateTab?: (tab: any) => void;
  onSelectOrder?: (order: any) => void;
}

// Pleasant modern POS chime using Web Audio API (zero audio file dependencies)
function playNotificationSound() {
  try {
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = "sine";
    osc.frequency.setValueAtTime(587.33, ctx.currentTime); // D5
    osc.frequency.exponentialRampToValueAtTime(880, ctx.currentTime + 0.12); // A5

    gain.gain.setValueAtTime(0.18, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.38);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start();
    osc.stop(ctx.currentTime + 0.38);
  } catch {
    // Ignore audio autoplay restrictions
  }
}

const DEFAULT_NOTIFICATIONS: AdminNotification[] = [
  {
    id: "notif-1",
    type: "order",
    title: "New Incoming Order #TB-9042",
    message: "Jessica Lee placed an order for 2 items ($38.50). Awaiting kitchen accept.",
    time: "2 mins ago",
    timestamp: Date.now() - 2 * 60 * 1000,
    unread: true,
    orderId: "TB-9042",
    customerName: "Jessica Lee",
    priority: "high",
  },
  {
    id: "notif-2",
    type: "kitchen",
    title: "Station A Backlog Alert",
    message: "Grill & Burgers has 12 active tickets. Average wait time is now 22 minutes.",
    time: "8 mins ago",
    timestamp: Date.now() - 8 * 60 * 1000,
    unread: true,
    priority: "high",
  },
  {
    id: "notif-3",
    type: "inventory",
    title: "Low Ingredient Stock",
    message: "Truffle Burrata Margherita stock is down to 4 portions. Restock recommended.",
    time: "24 mins ago",
    timestamp: Date.now() - 24 * 60 * 1000,
    unread: true,
    priority: "normal",
  },
  {
    id: "notif-4",
    type: "review",
    title: "5-Star Customer Review",
    message: "David Miller gave 5 stars: 'Best Truffle Burrata Margherita in town!'",
    time: "1 hour ago",
    timestamp: Date.now() - 60 * 60 * 1000,
    unread: false,
    priority: "low",
  },
  {
    id: "notif-5",
    type: "order",
    title: "Order #TB-8980 Delivered",
    message: "Courier Somnang marked order delivered to 142 Monivong Blvd.",
    time: "2 hours ago",
    timestamp: Date.now() - 120 * 60 * 1000,
    unread: false,
    orderId: "TB-8980",
    priority: "low",
  },
];

export default function NotificationDropdown({
  onNavigateTab,
  onSelectOrder,
}: NotificationDropdownProps) {
  const { orders } = useOrders();
  const [isOpen, setIsOpen] = useState(false);
  const [filter, setFilter] = useState<"all" | "order" | "kitchen_inventory">("all");
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [mounted, setMounted] = useState(false);
  const [notifications, setNotifications] = useState<AdminNotification[]>(DEFAULT_NOTIFICATIONS);

  useEffect(() => {
    setMounted(true);
    try {
      const saved = localStorage.getItem("tastybyte_admin_notifs_v1");
      if (saved) {
        setNotifications(JSON.parse(saved));
      }
    } catch {
      // ignore
    }
  }, []);

  // Floating Toast notification for newly arriving alerts
  const [incomingToast, setIncomingToast] = useState<AdminNotification | null>(null);

  const containerRef = useRef<HTMLDivElement>(null);

  // Save notifications to localStorage
  useEffect(() => {
    if (!mounted) return;
    try {
      localStorage.setItem("tastybyte_admin_notifs_v1", JSON.stringify(notifications));
    } catch {
      // ignore
    }
  }, [notifications, mounted]);

  // Click outside to close dropdown
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isOpen]);

  // Escape key to close
  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape" && isOpen) {
        setIsOpen(false);
      }
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  // Auto-dismiss floating toast after 5 seconds
  useEffect(() => {
    if (incomingToast) {
      const timer = setTimeout(() => {
        setIncomingToast(null);
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [incomingToast]);

  const unreadCount = notifications.filter((n) => n.unread).length;

  const markAllAsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, unread: false })));
  };

  const markAsRead = (id: string) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, unread: false } : n))
    );
  };

  const deleteNotification = (id: string, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    setNotifications((prev) => prev.filter((n) => n.id !== id));
  };

  const clearAll = () => {
    setNotifications([]);
  };

  // Simulate a live incoming order for interactive demo
  const handleSimulateIncomingOrder = () => {
    const randomNum = Math.floor(1000 + Math.random() * 9000);
    const mockNames = ["Alex Rivera", "Sokha Seng", "Emily Chen", "Marcus Vance"];
    const randomName = mockNames[Math.floor(Math.random() * mockNames.length)];
    const randomPrice = (22 + Math.random() * 30).toFixed(2);

    const newNotif: AdminNotification = {
      id: `notif-${Date.now()}`,
      type: "order",
      title: `⚡ Live Order #TB-${randomNum}`,
      message: `${randomName} placed a new order ($${randomPrice}). Kitchen dispatch required.`,
      time: "Just now",
      timestamp: Date.now(),
      unread: true,
      orderId: `TB-${randomNum}`,
      customerName: randomName,
      priority: "high",
    };

    setNotifications((prev) => [newNotif, ...prev]);
    setIncomingToast(newNotif);

    if (soundEnabled) {
      playNotificationSound();
    }
  };

  // Handle clicking on a notification item
  const handleNotificationClick = (notif: AdminNotification) => {
    markAsRead(notif.id);

    if (notif.type === "order") {
      if (onSelectOrder && orders.length > 0) {
        // If an order matches or inspect latest order
        const matched = orders.find((o) => o.orderNumber === notif.orderId || o.id === notif.orderId);
        onSelectOrder(matched || orders[0]);
      } else if (onNavigateTab) {
        onNavigateTab("orders");
      }
    } else if (notif.type === "kitchen") {
      if (onNavigateTab) onNavigateTab("station");
    } else if (notif.type === "inventory") {
      if (onNavigateTab) onNavigateTab("dishes");
    }

    setIsOpen(false);
  };

  const filteredNotifications = notifications.filter((n) => {
    if (filter === "order") return n.type === "order";
    if (filter === "kitchen_inventory") return n.type === "kitchen" || n.type === "inventory";
    return true;
  });

  const getIconForType = (type: NotificationType) => {
    switch (type) {
      case "order":
        return <ShoppingBag className="w-4 h-4 text-emerald-600" />;
      case "kitchen":
        return <Flame className="w-4 h-4 text-amber-500 fill-amber-500/20" />;
      case "inventory":
        return <AlertTriangle className="w-4 h-4 text-rose-500" />;
      case "review":
        return <Star className="w-4 h-4 text-purple-600 fill-purple-600/20" />;
      default:
        return <Bell className="w-4 h-4 text-gray-500" />;
    }
  };

  const getBadgeBgForType = (type: NotificationType) => {
    switch (type) {
      case "order":
        return "bg-emerald-50 border-emerald-200";
      case "kitchen":
        return "bg-amber-50 border-amber-200";
      case "inventory":
        return "bg-rose-50 border-rose-200";
      case "review":
        return "bg-purple-50 border-purple-200";
      default:
        return "bg-gray-50 border-gray-200";
    }
  };

  return (
    <div className="relative" ref={containerRef}>
      {/* Notification Bell Trigger Button */}
      <button
        onClick={() => {
          setIsOpen(!isOpen);
          if (incomingToast) setIncomingToast(null);
        }}
        className={`relative p-2 rounded-xl border transition-all cursor-pointer flex items-center justify-center ${
          isOpen
            ? "bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 border-emerald-200 dark:border-emerald-700 ring-2 ring-emerald-500/20 shadow-xs"
            : "text-gray-500 dark:text-slate-300 hover:text-gray-800 dark:hover:text-white border-gray-200/80 dark:border-slate-700 hover:bg-gray-100/80 dark:hover:bg-slate-800 bg-white dark:bg-slate-800"
        }`}
        title="Admin Notifications & Alerts"
        aria-label="Notifications"
      >
        {unreadCount > 0 ? (
          <BellRing className="w-4 h-4 text-emerald-600 animate-[wiggle_1s_ease-in-out_infinite]" />
        ) : (
          <Bell className="w-4 h-4" />
        )}

        {/* Unread Counter Badge */}
        {unreadCount > 0 && (
          <span className="absolute -top-1 -right-1 flex h-4 min-w-4 px-1 items-center justify-center rounded-full bg-emerald-600 text-[10px] font-black text-white shadow-xs">
            {unreadCount > 9 ? "9+" : unreadCount}
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60 pointer-events-none" />
          </span>
        )}
      </button>

      {/* Floating Toast Popup for Real-Time Alerts */}
      {incomingToast && !isOpen && (
        <div className="fixed top-20 right-4 sm:right-8 z-50 max-w-sm w-full bg-white rounded-2xl shadow-2xl border border-emerald-200 p-4 animate-modalPop flex items-start gap-3">
          <div className="w-9 h-9 rounded-xl bg-emerald-100 flex items-center justify-center text-emerald-700 shrink-0">
            <Sparkles className="w-5 h-5 animate-pulse" />
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-gray-900 truncate">
                {incomingToast.title}
              </span>
              <span className="text-[10px] text-emerald-600 font-bold bg-emerald-50 px-1.5 py-0.5 rounded-full">
                Live Alert
              </span>
            </div>
            <p className="text-[11px] text-gray-600 mt-0.5 line-clamp-2">
              {incomingToast.message}
            </p>
            <div className="mt-2 flex items-center gap-2">
              <button
                onClick={() => {
                  handleNotificationClick(incomingToast);
                  setIncomingToast(null);
                }}
                className="text-[11px] font-bold text-white bg-emerald-600 hover:bg-emerald-700 px-3 py-1 rounded-lg transition-colors inline-flex items-center gap-1 cursor-pointer"
              >
                <span>View Order</span>
                <ChevronRight className="w-3 h-3" />
              </button>
              <button
                onClick={() => setIncomingToast(null)}
                className="text-[11px] text-gray-400 hover:text-gray-600 px-2 py-1 rounded-lg transition-colors cursor-pointer"
              >
                Dismiss
              </button>
            </div>
          </div>
          <button
            onClick={() => setIncomingToast(null)}
            className="text-gray-400 hover:text-gray-600 p-1"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* Dropdown Popover */}
      {isOpen && (
        <div className="absolute right-0 sm:-right-4 mt-2.5 w-[330px] sm:w-[410px] bg-white rounded-2xl shadow-2xl border border-gray-100 z-50 flex flex-col max-h-[85vh] animate-modalPop overflow-hidden">
          {/* Header */}
          <div className="p-4 border-b border-gray-100 bg-gradient-to-b from-gray-50/80 to-white">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-xl bg-emerald-100/80 text-emerald-700 flex items-center justify-center">
                  <Bell className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-gray-900 leading-none">
                    Notifications
                  </h3>
                  <p className="text-[11px] text-gray-500 mt-0.5">
                    Live restaurant &amp; order updates
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-1">
                {/* Sound alert toggle */}
                <button
                  onClick={() => {
                    const next = !soundEnabled;
                    setSoundEnabled(next);
                    if (next) playNotificationSound();
                  }}
                  className={`p-1.5 rounded-lg text-xs transition-colors cursor-pointer ${
                    soundEnabled
                      ? "text-emerald-700 bg-emerald-50 hover:bg-emerald-100"
                      : "text-gray-400 hover:text-gray-600 hover:bg-gray-100"
                  }`}
                  title={soundEnabled ? "Mute alert chimes" : "Enable alert chimes"}
                >
                  {soundEnabled ? (
                    <Volume2 className="w-3.5 h-3.5" />
                  ) : (
                    <VolumeX className="w-3.5 h-3.5" />
                  )}
                </button>

                {/* Mark all as read */}
                {unreadCount > 0 && (
                  <button
                    onClick={markAllAsRead}
                    className="flex items-center gap-1 px-2 py-1 text-[11px] font-bold text-emerald-700 hover:bg-emerald-50 rounded-lg transition-colors cursor-pointer"
                    title="Mark all notifications as read"
                  >
                    <CheckCheck className="w-3.5 h-3.5" />
                    <span>Read all</span>
                  </button>
                )}

                <button
                  onClick={() => setIsOpen(false)}
                  className="p-1 text-gray-400 hover:text-gray-700 rounded-lg transition-colors ml-1 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Quick Filter Tabs */}
            <div className="flex items-center gap-1.5 mt-3 pt-2 border-t border-gray-100 text-[11px] font-semibold text-gray-500">
              <button
                onClick={() => setFilter("all")}
                className={`px-2.5 py-1 rounded-lg transition-all cursor-pointer ${
                  filter === "all"
                    ? "bg-emerald-600 text-white font-bold shadow-xs"
                    : "hover:bg-gray-100 text-gray-600"
                }`}
              >
                All ({notifications.length})
              </button>
              <button
                onClick={() => setFilter("order")}
                className={`px-2.5 py-1 rounded-lg transition-all cursor-pointer ${
                  filter === "order"
                    ? "bg-emerald-600 text-white font-bold shadow-xs"
                    : "hover:bg-gray-100 text-gray-600"
                }`}
              >
                Orders ({notifications.filter((n) => n.type === "order").length})
              </button>
              <button
                onClick={() => setFilter("kitchen_inventory")}
                className={`px-2.5 py-1 rounded-lg transition-all cursor-pointer ${
                  filter === "kitchen_inventory"
                    ? "bg-emerald-600 text-white font-bold shadow-xs"
                    : "hover:bg-gray-100 text-gray-600"
                }`}
              >
                Kitchen &amp; Stock
              </button>
            </div>
          </div>

          {/* Notification List Scroll Area */}
          <div className="overflow-y-auto divide-y divide-gray-50 max-h-[360px] p-2 space-y-1">
            {filteredNotifications.length === 0 ? (
              <div className="py-10 text-center px-4">
                <div className="w-12 h-12 rounded-full bg-gray-100 text-gray-400 flex items-center justify-center mx-auto mb-2">
                  <CheckCheck className="w-6 h-6 text-gray-300" />
                </div>
                <div className="text-xs font-bold text-gray-700">All caught up!</div>
                <p className="text-[11px] text-gray-400 mt-0.5">
                  No notifications matching this filter.
                </p>
              </div>
            ) : (
              filteredNotifications.map((notif) => (
                <div
                  key={notif.id}
                  onClick={() => handleNotificationClick(notif)}
                  className={`group relative p-3 rounded-xl transition-all cursor-pointer flex items-start gap-3 ${
                    notif.unread
                      ? "bg-emerald-50/40 hover:bg-emerald-50/80 border border-emerald-100/80"
                      : "hover:bg-gray-50/90 border border-transparent"
                  }`}
                >
                  {/* Category Icon */}
                  <div
                    className={`w-8 h-8 rounded-xl border flex items-center justify-center shrink-0 mt-0.5 ${getBadgeBgForType(
                      notif.type
                    )}`}
                  >
                    {getIconForType(notif.type)}
                  </div>

                  {/* Body */}
                  <div className="flex-1 min-w-0 pr-4">
                    <div className="flex items-center justify-between gap-1">
                      <h4
                        className={`text-xs truncate ${
                          notif.unread
                            ? "font-black text-gray-900"
                            : "font-semibold text-gray-700"
                        }`}
                      >
                        {notif.title}
                      </h4>
                    </div>

                    <p className="text-[11px] text-gray-500 mt-0.5 leading-snug line-clamp-2">
                      {notif.message}
                    </p>

                    <div className="flex items-center justify-between mt-2 pt-1">
                      <span className="text-[10px] text-gray-400 flex items-center gap-1 font-medium">
                        <Clock className="w-2.5 h-2.5" />
                        {notif.time}
                      </span>

                      {/* Action Pill */}
                      <span className="text-[10px] font-bold text-emerald-700 bg-emerald-100/70 group-hover:bg-emerald-600 group-hover:text-white px-2 py-0.5 rounded-md transition-all inline-flex items-center gap-0.5">
                        {notif.type === "order" && "View Order"}
                        {notif.type === "kitchen" && "Kitchen Stations"}
                        {notif.type === "inventory" && "Open Inventory"}
                        {notif.type === "review" && "Read"}
                        <ChevronRight className="w-2.5 h-2.5" />
                      </span>
                    </div>
                  </div>

                  {/* Unread indicator dot */}
                  {notif.unread && (
                    <span className="absolute top-3 right-3 w-2 h-2 rounded-full bg-emerald-500 ring-2 ring-emerald-200" />
                  )}

                  {/* Dismiss delete button */}
                  <button
                    onClick={(e) => deleteNotification(notif.id, e)}
                    className="opacity-0 group-hover:opacity-100 absolute bottom-3 right-3 p-1 text-gray-400 hover:text-rose-600 transition-opacity rounded-md"
                    title="Dismiss"
                  >
                    <Trash2 className="w-3 h-3" />
                  </button>
                </div>
              ))
            )}
          </div>

          {/* Footer Controls: Live Simulator & Clear */}
          <div className="p-3 bg-gray-50 border-t border-gray-100 flex items-center justify-between gap-2 text-xs">
            <button
              onClick={handleSimulateIncomingOrder}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white hover:bg-emerald-50 text-emerald-700 font-bold border border-emerald-200 shadow-2xs hover:border-emerald-300 transition-all cursor-pointer text-[11px]"
              title="Test real-time order arrival alert"
            >
              <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
              <span>+ Simulate Incoming Order</span>
            </button>

            {notifications.length > 0 && (
              <button
                onClick={clearAll}
                className="text-gray-400 hover:text-gray-600 text-[11px] font-semibold transition-colors cursor-pointer"
              >
                Clear all
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
