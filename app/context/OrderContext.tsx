"use client";

import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  ReactNode,
  useCallback,
  useMemo,
} from "react";
import { useAuth } from "./AuthContext";

export type OrderItem = {
  id: string;
  name: string;
  category: string;
  price: number;
  quantity: number;
  imageUrl: string;
  notes?: string;
  rewardPoints?: number;
  categoryId?: string;
};

/**
 * Reward points rule:
 * $10 spent = 2 points ($5 = 1 pt).
 * E.g., $10 = 2 pts, $20 = 4 pts, $50 = 10 pts, $100 = 20 pts.
 */
export function calculateRewardPoints(amount: number): number {
  if (!amount || amount <= 0) return 0;
  return Math.floor(amount / 5);
}

export function calculateItemRewardPoints(item: {
  price?: number;
  category?: string;
  categoryId?: string;
  name?: string;
}): number {
  const price = typeof item?.price === "number" ? item.price : 0;
  return calculateRewardPoints(price);
}

export function isDoublePointItem(_item?: {
  category?: string;
  categoryId?: string;
  name?: string;
  price?: number;
}): boolean {
  return false;
}

export type BillDetails = {
  subtotal: number;
  discountPercent: number;
  discountAmount: number;
  promoApplied?: string;
  deliveryFee: number;
  tax: number;
  total: number;
  paymentMethod: string;
  paymentStatus: "Paid" | "Pending" | "Cash on Delivery";
  transactionId: string;
};

export type OrderTimelineStep = {
  title: string;
  time: string;
  completed: boolean;
  current?: boolean;
  description: string;
};

export type Order = {
  id: string;
  orderNumber: string;
  createdAt: string;
  status:
    | "Order Confirmed"
    | "Preparing in Kitchen"
    | "Out for Delivery"
    | "Delivered"
    | "Cancelled";
  items: OrderItem[];
  deliveryPartner?: string;
  deliveryCompanyImage?: string;
  earnedPoints?: number;
  bill: BillDetails;
  customer: {
    name: string;
    email?: string;
    phone: string;
    address: string;
    notes?: string;
  };
  estimatedDeliveryTime: string;
  driver?: {
    name: string;
    phone: string;
    vehicle: string;
    rating: number;
  };
  timeline?: OrderTimelineStep[];
};

interface OrderContextType {
  // Cart / Pending Order Items
  cartItems: OrderItem[];
  totalCartCount: number;
  totalCartSubtotal: number;
  addToCart: (item: Omit<OrderItem, "quantity"> & { quantity?: number; notes?: string; categoryId?: string; rewardPoints?: number }) => boolean | void;
  updateCartQuantity: (id: string, newQty: number) => void;
  updateItemNotes: (id: string, notes: string) => void;
  removeFromCart: (id: string) => void;
  clearCart: () => void;
  lastAddedItemName: string | null;
  isCartDrawerOpen: boolean;
  setIsCartDrawerOpen: (open: boolean) => void;
  openCartDrawer: () => void;
  closeCartDrawer: () => void;

  // Placed Orders & Bills History (Scoped to current user)
  orders: Order[];
  activeOrders: Order[];
  totalOrderPayment: number;
  selectedOrder: Order | null;
  setSelectedOrder: (order: Order | null) => void;
  getOrderById: (id: string) => Order | undefined;
  placeOrder: (
    items: OrderItem[],
    bill: Omit<BillDetails, "transactionId" | "paymentStatus"> & {
      paymentMethod?: string;
      paymentStatus?: "Paid" | "Pending" | "Cash on Delivery";
    },
    customerInfo?: Partial<Order["customer"]>,
    deliveryDetails?: {
      deliveryPartner?: string;
      deliveryCompanyImage?: string;
      estimatedDeliveryTime?: string;
    }
  ) => Order;
  cancelOrder: (orderId: string) => void;
  updateOrderStatus: (orderId: string, newStatus: Order["status"]) => void;
  reorderOrder: (orderId: string) => void;
  clearAllOrders: () => void;
}

const OrderContext = createContext<OrderContextType | undefined>(undefined);

const ORDERS_STORAGE_KEY = "tastybyte_orders_v2";
const CART_STORAGE_KEY = "tastybyte_cart_v1";

const INITIAL_DEMO_ORDERS: Order[] = [
  {
    id: "TB-35089",
    orderNumber: "TB-35089",
    createdAt: "2026-11-13T15:02:00.000Z",
    status: "Preparing in Kitchen",
    deliveryPartner: "GrabExpress",
    deliveryCompanyImage: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTM0FSVsPuFpIM89c949TBNHJQAJrkyiy8VeefTq7xEnw&s=10",
    earnedPoints: 4,
    items: [
      {
        id: "dish-qfb",
        name: "Quattro Formaggi Bianca",
        category: "Pizza",
        price: 19.0,
        quantity: 1,
        notes: "M, 50% ice",
        imageUrl: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=600&q=80",
      },
    ],
    bill: {
      subtotal: 19.0,
      discountPercent: 0,
      discountAmount: 0,
      deliveryFee: 0.0,
      tax: 1.9,
      total: 20.9,
      paymentMethod: "Cash",
      paymentStatus: "Paid",
      transactionId: "TXN-35089",
    },
    customer: {
      name: "Dine-in (Table 4)",
      phone: "+855 12 000 000",
      address: "Table 4 (Dine-in)",
    },
    estimatedDeliveryTime: "Table 4",
  },
  {
    id: "TB-10047",
    orderNumber: "TB-10047",
    createdAt: "2026-11-13T14:49:00.000Z",
    status: "Preparing in Kitchen",
    deliveryPartner: "GrabExpress",
    deliveryCompanyImage: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTM0FSVsPuFpIM89c949TBNHJQAJrkyiy8VeefTq7xEnw&s=10",
    earnedPoints: 4,
    items: [
      {
        id: "dish-tbm",
        name: "Truffle Burrata Margherita",
        category: "Pizza",
        price: 18.5,
        quantity: 1,
        notes: "M, 50% ice",
        imageUrl: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=600&q=80",
      },
    ],
    bill: {
      subtotal: 18.5,
      discountPercent: 0,
      discountAmount: 0,
      deliveryFee: 0.0,
      tax: 1.85,
      total: 20.35,
      paymentMethod: "Cash",
      paymentStatus: "Paid",
      transactionId: "TXN-10047",
    },
    customer: {
      name: "Dine-in (Table 4)",
      phone: "+855 12 000 000",
      address: "Table 4 (Dine-in)",
    },
    estimatedDeliveryTime: "Table 4",
  },
  {
    id: "TB-91063",
    orderNumber: "TB-91063",
    createdAt: "2026-11-13T14:22:00.000Z",
    status: "Preparing in Kitchen",
    deliveryPartner: "GrabExpress",
    deliveryCompanyImage: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTM0FSVsPuFpIM89c949TBNHJQAJrkyiy8VeefTq7xEnw&s=10",
    earnedPoints: 4,
    items: [
      {
        id: "dish-san",
        name: "Salmon Aburi Nigiri Set (8pcs)",
        category: "Sushi",
        price: 19.5,
        quantity: 1,
        notes: "M, 50% ice",
        imageUrl: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=600&q=80",
      },
    ],
    bill: {
      subtotal: 19.5,
      discountPercent: 0,
      discountAmount: 0,
      deliveryFee: 0.0,
      tax: 1.95,
      total: 21.45,
      paymentMethod: "Cash",
      paymentStatus: "Paid",
      transactionId: "TXN-91063",
    },
    customer: {
      name: "Dine-in (Table 4)",
      phone: "+855 12 000 000",
      address: "Table 4 (Dine-in)",
    },
    estimatedDeliveryTime: "Table 4",
  },
  {
    id: "TB-66575",
    orderNumber: "TB-66575",
    createdAt: "2026-11-11T15:55:00.000Z",
    status: "Preparing in Kitchen",
    deliveryPartner: "Foodpanda",
    deliveryCompanyImage: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcShbQX-3iw27RRT8715x-g9uo9085B71IudZQc-oIuADYdQJ9Zixyk71FY&s=10",
    earnedPoints: 4,
    items: [
      {
        id: "dish-tbm-2",
        name: "Truffle Burrata Margherita",
        category: "Pizza",
        price: 18.5,
        quantity: 1,
        imageUrl: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=600&q=80",
      },
    ],
    bill: {
      subtotal: 18.5,
      discountPercent: 0,
      discountAmount: 0,
      deliveryFee: 0.0,
      tax: 1.48,
      total: 19.98,
      paymentMethod: "Credit Card (Visa •••• 4242)",
      paymentStatus: "Paid",
      transactionId: "TXN-66575",
    },
    customer: {
      name: "Elena Rostova (Storefront Shopper)",
      phone: "+855 (012) 889-421",
      address: "Street 240, Daun Penh, Phnom Penh",
    },
    estimatedDeliveryTime: "15 mins",
  },
  {
    id: "TB-15890",
    orderNumber: "TB-15890",
    createdAt: "2026-11-11T14:07:00.000Z",
    status: "Preparing in Kitchen",
    deliveryPartner: "GrabExpress",
    deliveryCompanyImage: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTM0FSVsPuFpIM89c949TBNHJQAJrkyiy8VeefTq7xEnw&s=10",
    earnedPoints: 4,
    items: [
      {
        id: "dish-san-2",
        name: "Salmon Aburi Nigiri Set (8pcs)",
        category: "Sushi",
        price: 19.5,
        quantity: 1,
        notes: "M, 50% ice",
        imageUrl: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=600&q=80",
      },
    ],
    bill: {
      subtotal: 19.5,
      discountPercent: 0,
      discountAmount: 0,
      deliveryFee: 0.0,
      tax: 1.95,
      total: 21.45,
      paymentMethod: "Cash",
      paymentStatus: "Paid",
      transactionId: "TXN-15890",
    },
    customer: {
      name: "Dine-in (Table 4)",
      phone: "+855 12 000 000",
      address: "Table 4 (Dine-in)",
    },
    estimatedDeliveryTime: "Table 4",
  },
  {
    id: "TB-27874",
    orderNumber: "TB-27874",
    createdAt: "2026-11-10T16:42:00.000Z",
    status: "Preparing in Kitchen",
    deliveryPartner: "GrabExpress",
    deliveryCompanyImage: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTM0FSVsPuFpIM89c949TBNHJQAJrkyiy8VeefTq7xEnw&s=10",
    earnedPoints: 7,
    items: [
      {
        id: "dish-bsb",
        name: "Double Smoked Bacon Smashburger",
        category: "Burgers",
        price: 34.5,
        quantity: 1,
        notes: "M, 50% ice",
        imageUrl: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=600&q=80",
      },
    ],
    bill: {
      subtotal: 34.5,
      discountPercent: 0,
      discountAmount: 0,
      deliveryFee: 0.0,
      tax: 3.45,
      total: 37.95,
      paymentMethod: "ABA Mobile (KHQR)",
      paymentStatus: "Paid",
      transactionId: "TXN-27874",
    },
    customer: {
      name: "Dine-in (Table 4)",
      phone: "+855 12 000 000",
      address: "Table 4 (Dine-in)",
    },
    estimatedDeliveryTime: "Table 4",
  },
  {
    id: "TB-44120",
    orderNumber: "TB-44120",
    createdAt: "2026-11-13T13:30:00.000Z",
    status: "Preparing in Kitchen",
    deliveryPartner: "GrabExpress",
    deliveryCompanyImage: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTM0FSVsPuFpIM89c949TBNHJQAJrkyiy8VeefTq7xEnw&s=10",
    earnedPoints: 3,
    items: [
      {
        id: "dish-pdc",
        name: "Pepperoni Diavola Crisp",
        category: "Pizza",
        price: 17.0,
        quantity: 1,
        imageUrl: "https://images.unsplash.com/photo-1628840042765-356cda07504e?auto=format&fit=crop&w=600&q=80",
      },
    ],
    bill: {
      subtotal: 17.0,
      discountPercent: 0,
      discountAmount: 0,
      deliveryFee: 0.0,
      tax: 1.7,
      total: 18.7,
      paymentMethod: "Cash",
      paymentStatus: "Paid",
      transactionId: "TXN-44120",
    },
    customer: {
      name: "Dine-in (Table 2)",
      phone: "+855 12 000 000",
      address: "Table 2 (Dine-in)",
    },
    estimatedDeliveryTime: "Table 2",
  },
  {
    id: "TB-55319",
    orderNumber: "TB-55319",
    createdAt: "2026-11-13T13:15:00.000Z",
    status: "Preparing in Kitchen",
    deliveryPartner: "Foodpanda",
    deliveryCompanyImage: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcShbQX-3iw27RRT8715x-g9uo9085B71IudZQc-oIuADYdQJ9Zixyk71FY&s=10",
    earnedPoints: 3,
    items: [
      {
        id: "dish-scw",
        name: "Smoked Chipotle Wagyu Burger",
        category: "Burgers",
        price: 16.5,
        quantity: 1,
        imageUrl: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=600&q=80",
      },
    ],
    bill: {
      subtotal: 16.5,
      discountPercent: 0,
      discountAmount: 0,
      deliveryFee: 0.0,
      tax: 1.0,
      total: 17.5,
      paymentMethod: "ABA Pay (KHQR)",
      paymentStatus: "Paid",
      transactionId: "TXN-55319",
    },
    customer: {
      name: "Michael Scott",
      phone: "+855 10 998 877",
      address: "Dunder Mifflin HQ, Phnom Penh",
    },
    estimatedDeliveryTime: "20 mins",
  },
  {
    id: "TB-67201",
    orderNumber: "TB-67201",
    createdAt: "2026-11-13T12:55:00.000Z",
    status: "Preparing in Kitchen",
    deliveryPartner: "GrabExpress",
    deliveryCompanyImage: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTM0FSVsPuFpIM89c949TBNHJQAJrkyiy8VeefTq7xEnw&s=10",
    earnedPoints: 2,
    items: [
      {
        id: "dish-tyg",
        name: "Tom Yum Goong Deluxe (Tiger Prawns)",
        category: "Soups",
        price: 12.5,
        quantity: 1,
        imageUrl: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=600&q=80",
      },
    ],
    bill: {
      subtotal: 12.5,
      discountPercent: 0,
      discountAmount: 0,
      deliveryFee: 0.0,
      tax: 1.25,
      total: 13.75,
      paymentMethod: "Cash",
      paymentStatus: "Paid",
      transactionId: "TXN-67201",
    },
    customer: {
      name: "Dine-in (Table 1)",
      phone: "+855 12 000 000",
      address: "Table 1 (Dine-in)",
    },
    estimatedDeliveryTime: "Table 1",
  },
  {
    id: "TB-71822",
    orderNumber: "TB-71822",
    createdAt: "2026-11-13T12:40:00.000Z",
    status: "Preparing in Kitchen",
    deliveryPartner: "GrabExpress",
    deliveryCompanyImage: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTM0FSVsPuFpIM89c949TBNHJQAJrkyiy8VeefTq7xEnw&s=10",
    earnedPoints: 3,
    items: [
      {
        id: "dish-drd",
        name: "Dragon Roll Deluxe (Unagi & Avocado)",
        category: "Sushi",
        price: 18.0,
        quantity: 1,
        imageUrl: "https://images.unsplash.com/photo-1617196034796-73dfa7b1fd56?auto=format&fit=crop&w=600&q=80",
      },
    ],
    bill: {
      subtotal: 18.0,
      discountPercent: 0,
      discountAmount: 0,
      deliveryFee: 0.0,
      tax: 1.8,
      total: 19.8,
      paymentMethod: "Credit Card (Visa •••• 4242)",
      paymentStatus: "Paid",
      transactionId: "TXN-71822",
    },
    customer: {
      name: "Sarah Connor",
      phone: "+855 92 110 220",
      address: "Cyberdyne Systems HQ",
    },
    estimatedDeliveryTime: "18 mins",
  },
  {
    id: "TB-82933",
    orderNumber: "TB-82933",
    createdAt: "2026-11-13T12:30:00.000Z",
    status: "Preparing in Kitchen",
    deliveryPartner: "GrabExpress",
    deliveryCompanyImage: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTM0FSVsPuFpIM89c949TBNHJQAJrkyiy8VeefTq7xEnw&s=10",
    earnedPoints: 3,
    items: [
      {
        id: "dish-twm",
        name: "Truffle Wagyu Melt Burger",
        category: "Burgers",
        price: 16.5,
        quantity: 1,
        imageUrl: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=600&q=80",
      },
    ],
    bill: {
      subtotal: 16.5,
      discountPercent: 0,
      discountAmount: 0,
      deliveryFee: 0.0,
      tax: 1.65,
      total: 18.15,
      paymentMethod: "Cash",
      paymentStatus: "Paid",
      transactionId: "TXN-82933",
    },
    customer: {
      name: "Dine-in (Table 5)",
      phone: "+855 12 000 000",
      address: "Table 5 (Dine-in)",
    },
    estimatedDeliveryTime: "Table 5",
  },
  {
    id: "TB-93104",
    orderNumber: "TB-93104",
    createdAt: "2026-11-13T12:15:00.000Z",
    status: "Preparing in Kitchen",
    deliveryPartner: "Foodpanda",
    deliveryCompanyImage: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcShbQX-3iw27RRT8715x-g9uo9085B71IudZQc-oIuADYdQJ9Zixyk71FY&s=10",
    earnedPoints: 2,
    items: [
      {
        id: "dish-cwm",
        name: "Creamy Wild Mushroom Bisque",
        category: "Soups",
        price: 9.5,
        quantity: 1,
        imageUrl: "https://images.unsplash.com/photo-1547592166-23ac45744acd?auto=format&fit=crop&w=600&q=80",
      },
    ],
    bill: {
      subtotal: 9.5,
      discountPercent: 0,
      discountAmount: 0,
      deliveryFee: 0.0,
      tax: 0.95,
      total: 10.45,
      paymentMethod: "Wing Bank KHQR",
      paymentStatus: "Paid",
      transactionId: "TXN-93104",
    },
    customer: {
      name: "David Kim",
      phone: "+855 77 443 322",
      address: "Seoul Tower Residence",
    },
    estimatedDeliveryTime: "22 mins",
  },
  {
    id: "TB-11235",
    orderNumber: "TB-11235",
    createdAt: "2026-11-13T12:00:00.000Z",
    status: "Preparing in Kitchen",
    deliveryPartner: "GrabExpress",
    deliveryCompanyImage: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTM0FSVsPuFpIM89c949TBNHJQAJrkyiy8VeefTq7xEnw&s=10",
    earnedPoints: 3,
    items: [
      {
        id: "dish-sbt",
        name: "Spicy Bluefin Tuna Crunch Roll",
        category: "Sushi",
        price: 16.5,
        quantity: 1,
        imageUrl: "https://images.unsplash.com/photo-1553621042-f6e147245754?auto=format&fit=crop&w=600&q=80",
      },
    ],
    bill: {
      subtotal: 16.5,
      discountPercent: 0,
      discountAmount: 0,
      deliveryFee: 0.0,
      tax: 1.65,
      total: 18.15,
      paymentMethod: "Cash",
      paymentStatus: "Paid",
      transactionId: "TXN-11235",
    },
    customer: {
      name: "Dine-in (Table 3)",
      phone: "+855 12 000 000",
      address: "Table 3 (Dine-in)",
    },
    estimatedDeliveryTime: "Table 3",
  },
  {
    id: "TB-22346",
    orderNumber: "TB-22346",
    createdAt: "2026-11-13T11:45:00.000Z",
    status: "Preparing in Kitchen",
    deliveryPartner: "GrabExpress",
    deliveryCompanyImage: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTM0FSVsPuFpIM89c949TBNHJQAJrkyiy8VeefTq7xEnw&s=10",
    earnedPoints: 2,
    items: [
      {
        id: "dish-sfo",
        name: "Slow-Simmered French Onion Soup",
        category: "Soups",
        price: 10.0,
        quantity: 1,
        imageUrl: "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=600&q=80",
      },
    ],
    bill: {
      subtotal: 10.0,
      discountPercent: 0,
      discountAmount: 0,
      deliveryFee: 0.0,
      tax: 1.0,
      total: 11.0,
      paymentMethod: "ACLEDA KHQR",
      paymentStatus: "Paid",
      transactionId: "TXN-22346",
    },
    customer: {
      name: "Kenji Sato",
      phone: "+855 88 331 445",
      address: "Tokyo Food Compound",
    },
    estimatedDeliveryTime: "15 mins",
  },
  {
    id: "TB-33457",
    orderNumber: "TB-33457",
    createdAt: "2026-11-13T11:30:00.000Z",
    status: "Preparing in Kitchen",
    deliveryPartner: "GrabExpress",
    deliveryCompanyImage: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTM0FSVsPuFpIM89c949TBNHJQAJrkyiy8VeefTq7xEnw&s=10",
    earnedPoints: 3,
    items: [
      {
        id: "dish-qas",
        name: "Quinoa Avocado Salmon Bowl",
        category: "Salads",
        price: 16.5,
        quantity: 1,
        imageUrl: "https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=600&q=80",
      },
    ],
    bill: {
      subtotal: 16.5,
      discountPercent: 0,
      discountAmount: 0,
      deliveryFee: 0.0,
      tax: 1.65,
      total: 18.15,
      paymentMethod: "Cash",
      paymentStatus: "Paid",
      transactionId: "TXN-33457",
    },
    customer: {
      name: "Dine-in (Table 6)",
      phone: "+855 12 000 000",
      address: "Table 6 (Dine-in)",
    },
    estimatedDeliveryTime: "Table 6",
  },
  {
    id: "TB-44568",
    orderNumber: "TB-44568",
    createdAt: "2026-11-13T11:15:00.000Z",
    status: "Preparing in Kitchen",
    deliveryPartner: "Foodpanda",
    deliveryCompanyImage: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcShbQX-3iw27RRT8715x-g9uo9085B71IudZQc-oIuADYdQJ9Zixyk71FY&s=10",
    earnedPoints: 2,
    items: [
      {
        id: "dish-ccc",
        name: "Classic Chicken Caesar Salad",
        category: "Salads",
        price: 13.5,
        quantity: 1,
        imageUrl: "https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=600&q=80",
      },
    ],
    bill: {
      subtotal: 13.5,
      discountPercent: 0,
      discountAmount: 0,
      deliveryFee: 0.0,
      tax: 1.35,
      total: 14.85,
      paymentMethod: "Credit Card (Visa •••• 4242)",
      paymentStatus: "Paid",
      transactionId: "TXN-44568",
    },
    customer: {
      name: "Linnea Berg",
      phone: "+855 81 556 877",
      address: "Nordic House, Phnom Penh",
    },
    estimatedDeliveryTime: "25 mins",
  },
  {
    id: "TB-55679",
    orderNumber: "TB-55679",
    createdAt: "2026-11-13T11:00:00.000Z",
    status: "Preparing in Kitchen",
    deliveryPartner: "GrabExpress",
    deliveryCompanyImage: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTM0FSVsPuFpIM89c949TBNHJQAJrkyiy8VeefTq7xEnw&s=10",
    earnedPoints: 3,
    items: [
      {
        id: "dish-gom",
        name: "Grilled Oyster Mushroom Steak",
        category: "Vegan",
        price: 14.14,
        quantity: 1,
        imageUrl: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=600&q=80",
      },
    ],
    bill: {
      subtotal: 14.14,
      discountPercent: 0,
      discountAmount: 0,
      deliveryFee: 0.0,
      tax: 1.41,
      total: 15.55,
      paymentMethod: "Cash",
      paymentStatus: "Paid",
      transactionId: "TXN-55679",
    },
    customer: {
      name: "Dine-in (Table 4)",
      phone: "+855 12 000 000",
      address: "Table 4 (Dine-in)",
    },
    estimatedDeliveryTime: "Table 4",
  },
  {
    id: "TB-66780",
    orderNumber: "TB-66780",
    createdAt: "2026-11-13T10:45:00.000Z",
    status: "Preparing in Kitchen",
    deliveryPartner: "GrabExpress",
    deliveryCompanyImage: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTM0FSVsPuFpIM89c949TBNHJQAJrkyiy8VeefTq7xEnw&s=10",
    earnedPoints: 1,
    items: [
      {
        id: "dish-cbm",
        name: "Artisan Cold Brew Matcha",
        category: "Drinks",
        price: 6.5,
        quantity: 1,
        imageUrl: "https://images.unsplash.com/photo-1517256064527-09c73fc73e38?auto=format&fit=crop&w=600&q=80",
      },
    ],
    bill: {
      subtotal: 6.5,
      discountPercent: 0,
      discountAmount: 0,
      deliveryFee: 0.0,
      tax: 0.65,
      total: 7.15,
      paymentMethod: "Cash",
      paymentStatus: "Paid",
      transactionId: "TXN-66780",
    },
    customer: {
      name: "Alex Ryder",
      phone: "+855 77 117 334",
      address: "Dispatch Bay 2",
    },
    estimatedDeliveryTime: "10 mins",
  },
  {
    id: "TB-77891",
    orderNumber: "TB-77891",
    createdAt: "2026-11-13T10:30:00.000Z",
    status: "Preparing in Kitchen",
    deliveryPartner: "GrabExpress",
    deliveryCompanyImage: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTM0FSVsPuFpIM89c949TBNHJQAJrkyiy8VeefTq7xEnw&s=10",
    earnedPoints: 2,
    items: [
      {
        id: "dish-vml",
        name: "Valrhona Molten Lava Cake",
        category: "Desserts",
        price: 9.5,
        quantity: 1,
        imageUrl: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=600&q=80",
      },
    ],
    bill: {
      subtotal: 9.5,
      discountPercent: 0,
      discountAmount: 0,
      deliveryFee: 0.0,
      tax: 0.95,
      total: 10.45,
      paymentMethod: "Cash",
      paymentStatus: "Paid",
      transactionId: "TXN-77891",
    },
    customer: {
      name: "Dine-in (Table 2)",
      phone: "+855 12 000 000",
      address: "Table 2 (Dine-in)",
    },
    estimatedDeliveryTime: "Table 2",
  },
];

export function OrderProvider({ children }: { children: ReactNode }) {
  const { user, isLoggedIn, isVip, requireAuth, addRewardPoints } = useAuth();
  const [allOrders, setAllOrders] = useState<Order[]>([]);
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [cartItems, setCartItems] = useState<OrderItem[]>([]);
  const [lastAddedItemName, setLastAddedItemName] = useState<string | null>(null);
  const [isCartDrawerOpen, setIsCartDrawerOpen] = useState(false);

  const openCartDrawer = useCallback(() => setIsCartDrawerOpen(true), []);
  const closeCartDrawer = useCallback(() => setIsCartDrawerOpen(false), []);

  // Load cart and orders from localStorage
  useEffect(() => {
    try {
      const storedOrders = localStorage.getItem(ORDERS_STORAGE_KEY);
      if (storedOrders) {
        const parsed = JSON.parse(storedOrders);
        if (Array.isArray(parsed)) {
          setAllOrders(parsed);
        } else {
          setAllOrders(INITIAL_DEMO_ORDERS);
        }
      } else {
        setAllOrders(INITIAL_DEMO_ORDERS);
        localStorage.setItem(
          ORDERS_STORAGE_KEY,
          JSON.stringify(INITIAL_DEMO_ORDERS)
        );
      }

      const storedCart = localStorage.getItem(CART_STORAGE_KEY);
      if (storedCart) {
        const parsedCart = JSON.parse(storedCart);
        if (Array.isArray(parsedCart)) {
          setCartItems(parsedCart);
        }
      }
    } catch (e) {
      console.error("Error loading orders/cart from localStorage", e);
      setAllOrders(INITIAL_DEMO_ORDERS);
    }
  }, []);

  const userEmail = user?.email?.toLowerCase().trim();

  // Orders scoped specifically for the logged-in user (0 for new users)
  const orders = useMemo(() => {
    if (!user || !userEmail) {
      return [];
    }
    return allOrders.filter(
      (o) => o.customer?.email?.toLowerCase().trim() === userEmail
    );
  }, [allOrders, user, userEmail]);

  // Total payment sum from orders placed by this user (starts at $0.00 for new user, counts with each payment)
  const totalOrderPayment = useMemo(() => {
    return orders.reduce((sum, o) => sum + (o.bill?.total || 0), 0);
  }, [orders]);

  const activeOrders = useMemo(() => {
    return orders.filter(
      (o) =>
        o.status === "Order Confirmed" ||
        o.status === "Preparing in Kitchen" ||
        o.status === "Out for Delivery"
    );
  }, [orders]);

  // Sync selectedOrder with the user's available orders
  useEffect(() => {
    if (orders.length > 0) {
      if (!selectedOrder || !orders.some((o) => o.id === selectedOrder.id)) {
        setSelectedOrder(orders[0]);
      }
    } else {
      setSelectedOrder(null);
    }
  }, [orders, selectedOrder]);

  // Save cart to localStorage
  const saveCart = useCallback((newCart: OrderItem[]) => {
    setCartItems(newCart);
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(newCart));
    } catch (e) {
      console.error("Error saving cart to localStorage", e);
    }
  }, []);

  // Add item to cart (requires user to sign in / log in first)
  const addToCart = useCallback(
    (item: Omit<OrderItem, "quantity"> & { quantity?: number; notes?: string; categoryId?: string; rewardPoints?: number }): boolean => {
      if (!isLoggedIn) {
        requireAuth(() => {
          addToCart(item);
        }, `Please sign in or log in to add ${item.name} to your cart.`);
        return false;
      }

      setCartItems((prev) => {
        const addQty = item.quantity || 1;
        const ptsPerItem =
          item.rewardPoints !== undefined
            ? item.rewardPoints
            : calculateItemRewardPoints({
                price: item.price,
                category: item.category,
                categoryId: item.categoryId,
                name: item.name,
              });

        const existing = prev.find((i) => i.id === item.id);
        let updated: OrderItem[];
        if (existing) {
          updated = prev.map((i) =>
            i.id === item.id
              ? {
                  ...i,
                  quantity: i.quantity + addQty,
                  notes: item.notes || i.notes,
                  rewardPoints: ptsPerItem,
                }
              : i
          );
        } else {
          updated = [
            ...prev,
            {
              id: item.id,
              name: item.name,
              category: item.category,
              price: item.price,
              quantity: addQty,
              imageUrl: item.imageUrl,
              notes: item.notes,
              rewardPoints: ptsPerItem,
              categoryId: item.categoryId,
            },
          ];
        }
        try {
          localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(updated));
        } catch (e) {
          console.error("Error saving cart", e);
        }
        return updated;
      });

      setLastAddedItemName(item.name);
      setTimeout(() => setLastAddedItemName(null), 3000);
      return true;
    },
    [isLoggedIn, requireAuth]
  );

  const updateCartQuantity = useCallback(
    (id: string, newQty: number) => {
      setCartItems((prev) => {
        let updated: OrderItem[];
        if (newQty <= 0) {
          updated = prev.filter((i) => i.id !== id);
        } else {
          updated = prev.map((i) =>
            i.id === id ? { ...i, quantity: newQty } : i
          );
        }
        try {
          localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(updated));
        } catch (e) {
          console.error("Error saving cart", e);
        }
        return updated;
      });
    },
    []
  );

  const removeFromCart = useCallback((id: string) => {
    setCartItems((prev) => {
      const updated = prev.filter((i) => i.id !== id);
      try {
        localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(updated));
      } catch (e) {
        console.error("Error saving cart", e);
      }
      return updated;
    });
  }, []);

  const clearCart = useCallback(() => {
    setCartItems([]);
    try {
      localStorage.removeItem(CART_STORAGE_KEY);
    } catch (e) {
      console.error("Error clearing cart", e);
    }
  }, []);

  const totalCartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const totalCartSubtotal = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  // Save orders to localStorage (keep up to 50 historical records across users)
  const saveOrders = useCallback((newOrders: Order[]) => {
    let finalOrders = newOrders;
    if (finalOrders.length > 50) {
      finalOrders = finalOrders.slice(0, 50);
    }
    setAllOrders(finalOrders);
    try {
      localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(finalOrders));
    } catch (e) {
      console.error("Error saving orders to localStorage", e);
    }
  }, []);

  const getOrderById = useCallback(
    (id: string) => {
      return allOrders.find(
        (o) =>
          o.id.toLowerCase() === id.toLowerCase() ||
          o.orderNumber.toLowerCase() === id.toLowerCase()
      );
    },
    [allOrders]
  );

  const placeOrder = useCallback(
    (
      items: OrderItem[],
      bill: Omit<BillDetails, "transactionId" | "paymentStatus"> & {
        paymentMethod?: string;
        paymentStatus?: "Paid" | "Pending" | "Cash on Delivery";
      },
      customerInfo?: Partial<Order["customer"]>,
      deliveryDetails?: {
        deliveryPartner?: string;
        deliveryCompanyImage?: string;
        estimatedDeliveryTime?: string;
      }
    ): Order => {
      const randomNum = Math.floor(10000 + Math.random() * 90000);
      const orderId = `TB-${randomNum}`;
      const now = new Date();
      const timeFormatted = now.toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      });

      const customerName = customerInfo?.name || user?.name || "Valued Customer";
      const customerEmail =
        customerInfo?.email || user?.email || "customer@example.com";
      const customerPhone = customerInfo?.phone || user?.phone || "+855 (012) 889-421";
      const customerAddress =
        customerInfo?.address || user?.address || "Street 240, Daun Penh, Phnom Penh, Cambodia";

      // Calculate reward points earned: $10 = 2 pts ($5 = 1 pt). VIP members get 2x Double Points!
      const totalEarnedPoints = calculateRewardPoints(bill.subtotal > 0 ? bill.subtotal : bill.total) * (isVip ? 2 : 1);

      const newOrder: Order = {
        id: orderId,
        orderNumber: orderId,
        createdAt: now.toISOString(),
        status: "Preparing in Kitchen",
        items: [...items],
        deliveryPartner: deliveryDetails?.deliveryPartner || "GrabExpress",
        deliveryCompanyImage: deliveryDetails?.deliveryCompanyImage,
        earnedPoints: totalEarnedPoints,
        bill: {
          subtotal: bill.subtotal,
          discountPercent: bill.discountPercent,
          discountAmount: bill.discountAmount,
          promoApplied: bill.promoApplied,
          deliveryFee: bill.deliveryFee,
          tax: bill.tax,
          total: bill.total,
          paymentMethod: bill.paymentMethod || "Credit Card (Visa •••• 4242)",
          paymentStatus: bill.paymentStatus || "Paid",
          transactionId: `TXN-${Math.floor(1000000000 + Math.random() * 9000000000)}`,
        },
        customer: {
          name: customerName,
          email: customerEmail,
          phone: customerPhone,
          address: customerAddress,
          notes: customerInfo?.notes || "Fresh and hot delivery requested.",
        },
        estimatedDeliveryTime: deliveryDetails?.estimatedDeliveryTime || "25-35 mins",
        driver: {
          name: "Vireak Bot",
          phone: "+855 (097) 771-409",
          vehicle: "Honda Click 125i (1BZ-8102)",
          rating: 4.95,
        },
        timeline: [
          {
            title: "Order Placed & Bill Paid",
            time: `Just now (${timeFormatted})`,
            completed: true,
            description: `Payment of $${bill.total.toFixed(2)} confirmed successfully • Earned +${totalEarnedPoints} pts`,
          },
          {
            title: "Kitchen Preparing Order",
            time: `Est. 10 mins`,
            completed: true,
            current: true,
            description: `Chef is currently cooking ${items.reduce((s, i) => s + i.quantity, 0)} menu item(s)`,
          },
          {
            title: "Driver Pickup & Dispatch",
            time: `Est. in 15 mins`,
            completed: false,
            description: `Assigned to delivery driver Vireak Bot`,
          },
          {
            title: "Arrived at Customer Door",
            time: `Est. in 25-35 mins`,
            completed: false,
            description: `Delivery to ${customerAddress}`,
          },
        ],
      };

      // Award points to user profile
      if (addRewardPoints && totalEarnedPoints > 0) {
        addRewardPoints(totalEarnedPoints, `Earned from Order #${orderId}`, orderId);
      }

      const updated = [newOrder, ...allOrders];
      saveOrders(updated);
      setSelectedOrder(newOrder);
      clearCart();
      return newOrder;
    },
    [addRewardPoints, allOrders, clearCart, saveOrders, user]
  );

  const cancelOrder = useCallback(
    (orderId: string) => {
      const updated = allOrders.map((o) =>
        o.id === orderId ? { ...o, status: "Cancelled" as const } : o
      );
      saveOrders(updated);
      if (selectedOrder?.id === orderId) {
        setSelectedOrder((prev) => (prev ? { ...prev, status: "Cancelled" } : null));
      }
    },
    [allOrders, saveOrders, selectedOrder]
  );

  const updateItemNotes = useCallback((id: string, notes: string) => {
    setCartItems((prev) => {
      const updated = prev.map((i) => (i.id === id ? { ...i, notes } : i));
      try {
        localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(updated));
      } catch (e) {
        console.error("Error saving cart item notes", e);
      }
      return updated;
    });
  }, []);

  const reorderOrder = useCallback(
    (orderId: string) => {
      const targetOrder = allOrders.find(
        (o) =>
          o.id.toLowerCase() === orderId.toLowerCase() ||
          o.orderNumber.toLowerCase() === orderId.toLowerCase()
      );
      if (!targetOrder || targetOrder.items.length === 0) return;

      setCartItems((prev) => {
        const merged = [...prev];
        targetOrder.items.forEach((item) => {
          const idx = merged.findIndex((i) => i.id === item.id);
          if (idx >= 0) {
            merged[idx] = { ...merged[idx], quantity: merged[idx].quantity + item.quantity };
          } else {
            merged.push({ ...item });
          }
        });
        try {
          localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(merged));
        } catch (e) {
          console.error("Error saving reordered items", e);
        }
        return merged;
      });

      setLastAddedItemName(`${targetOrder.items.length} dishes from Order #${targetOrder.orderNumber}`);
      setTimeout(() => setLastAddedItemName(null), 3000);
    },
    [allOrders]
  );

  const updateOrderStatus = useCallback((orderId: string, newStatus: Order["status"]) => {
    setAllOrders((prev) => {
      const updated = prev.map((o) => {
        if (o.id === orderId || o.orderNumber === orderId) {
          const updatedTimeline = (o.timeline || []).map((step) => {
            if (newStatus === "Delivered") {
              return { ...step, completed: true, current: step.title.includes("Delivered") };
            }
            if (newStatus === "Out for Delivery") {
              if (
                step.title.includes("Order Placed") ||
                step.title.includes("Kitchen") ||
                step.title.includes("Driver Pickup") ||
                step.title.includes("Out for Delivery")
              ) {
                return { ...step, completed: true, current: step.title.includes("Out for Delivery") || step.title.includes("Pickup") };
              }
              return { ...step, completed: false, current: false };
            }
            if (newStatus === "Preparing in Kitchen") {
              if (step.title.includes("Order Placed") || step.title.includes("Kitchen")) {
                return { ...step, completed: true, current: step.title.includes("Kitchen") };
              }
              return { ...step, completed: false, current: false };
            }
            return step;
          });

          return {
            ...o,
            status: newStatus,
            timeline: updatedTimeline,
            estimatedDeliveryTime: newStatus === "Delivered" ? "Delivered" : o.estimatedDeliveryTime,
          };
        }
        return o;
      });

      saveOrders(updated);
      return updated;
    });

    setSelectedOrder((prev) => {
      if (prev && (prev.id === orderId || prev.orderNumber === orderId)) {
        return { ...prev, status: newStatus };
      }
      return prev;
    });
  }, [saveOrders]);

  const clearAllOrders = useCallback(() => {
    if (!userEmail) {
      saveOrders([]);
      setSelectedOrder(null);
      return;
    }
    const remaining = allOrders.filter(
      (o) => o.customer?.email?.toLowerCase().trim() !== userEmail
    );
    saveOrders(remaining);
    setSelectedOrder(null);
  }, [allOrders, saveOrders, userEmail]);

  return (
    <OrderContext.Provider
      value={{
        cartItems,
        totalCartCount,
        totalCartSubtotal,
        addToCart,
        updateCartQuantity,
        updateItemNotes,
        removeFromCart,
        clearCart,
        lastAddedItemName,
        isCartDrawerOpen,
        setIsCartDrawerOpen,
        openCartDrawer,
        closeCartDrawer,
        orders,
        activeOrders,
        totalOrderPayment,
        selectedOrder,
        setSelectedOrder,
        getOrderById,
        placeOrder,
        cancelOrder,
        updateOrderStatus,
        reorderOrder,
        clearAllOrders,
      }}
    >
      {children}
    </OrderContext.Provider>
  );
}

export function useOrders() {
  const context = useContext(OrderContext);
  if (!context) {
    throw new Error("useOrders must be used within an OrderProvider");
  }
  return context;
}
