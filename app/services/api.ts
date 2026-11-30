// =============================================================================
// TastyByte Frontend ↔ Backend API Client Service
// =============================================================================

import { StoreInfo, DEFAULT_STORE_INFO } from '../types/store';

const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5001/api';

export interface BackendHealthResponse {
  status: 'online' | 'offline';
  server: string;
  version: string;
  timestamp: string;
  uptimeSeconds: number;
  database: string;
  entities: {
    store: number;
    categories: number;
    foodItems: number;
    couponTiers: number;
    orders: number;
    users: number;
  };
}

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  message?: string;
  count?: number;
  error?: string;
}

/**
 * 1. Healthcheck / Ping Backend Server
 */
export async function checkBackendHealth(): Promise<{
  online: boolean;
  latencyMs: number;
  data?: BackendHealthResponse;
  error?: string;
}> {
  const startTime = performance.now();
  try {
    const res = await fetch(`${API_BASE_URL}/health`, {
      method: 'GET',
      headers: { 'Content-Type': 'application/json' },
      cache: 'no-store',
    });
    const latencyMs = Math.round(performance.now() - startTime);

    if (!res.ok) {
      return { online: false, latencyMs, error: `HTTP ${res.status}: ${res.statusText}` };
    }

    const data: BackendHealthResponse = await res.json();
    return { online: true, latencyMs, data };
  } catch (err: any) {
    const latencyMs = Math.round(performance.now() - startTime);
    return { online: false, latencyMs, error: err?.message || 'Backend unreachable' };
  }
}

/**
 * 2. Fetch Store Information from Backend
 */
export async function fetchStoreInfo(): Promise<StoreInfo> {
  try {
    const res = await fetch(`${API_BASE_URL}/store`, {
      method: 'GET',
      headers: { 'Content-Type': 'application/json' },
      cache: 'no-store',
    });
    if (res.ok) {
      const json: ApiResponse<StoreInfo> = await res.json();
      if (json.success && json.data) {
        return json.data;
      }
    }
  } catch (err) {
    console.warn('[API Client] Backend offline, falling back to local store info.', err);
  }
  return DEFAULT_STORE_INFO;
}

/**
 * 3. Fetch Categories from Backend
 */
export async function fetchCategories(): Promise<any[]> {
  try {
    const res = await fetch(`${API_BASE_URL}/categories`, {
      method: 'GET',
      headers: { 'Content-Type': 'application/json' },
      cache: 'no-store',
    });
    if (res.ok) {
      const json = await res.json();
      if (json.success && json.data) return json.data;
    }
  } catch (err) {
    console.warn('[API Client] Could not fetch categories from backend.', err);
  }
  return [];
}

/**
 * 4. Fetch Food Menu Items from Backend
 */
export async function fetchFoods(params?: { category?: string; search?: string; tag?: string }): Promise<any[]> {
  try {
    const query = new URLSearchParams();
    if (params?.category && params.category !== 'all') query.set('category', params.category);
    if (params?.search) query.set('search', params.search);
    if (params?.tag) query.set('tag', params.tag);

    const qs = query.toString() ? `?${query.toString()}` : '';
    const res = await fetch(`${API_BASE_URL}/foods${qs}`, {
      method: 'GET',
      headers: { 'Content-Type': 'application/json' },
      cache: 'no-store',
    });
    if (res.ok) {
      const json = await res.json();
      if (json.success && json.data) return json.data;
    }
  } catch (err) {
    console.warn('[API Client] Could not fetch foods from backend.', err);
  }
  return [];
}

/**
 * 5. Fetch Coupon Reward Tiers from Backend
 */
export async function fetchCouponTiers(): Promise<any[]> {
  try {
    const res = await fetch(`${API_BASE_URL}/coupons/tiers`, {
      method: 'GET',
      headers: { 'Content-Type': 'application/json' },
      cache: 'no-store',
    });
    if (res.ok) {
      const json = await res.json();
      if (json.success && json.data) return json.data;
    }
  } catch (err) {
    console.warn('[API Client] Could not fetch coupon tiers from backend.', err);
  }
  return [];
}

/**
 * 6. Redeem Coupon with Points
 */
export async function redeemCouponTier(tierId: string): Promise<{ success: boolean; message: string; voucher?: any; newBalance?: number }> {
  try {
    const res = await fetch(`${API_BASE_URL}/coupons/redeem`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ tierId }),
    });
    return await res.json();
  } catch (err: any) {
    return { success: false, message: err?.message || 'Network error connecting to backend.' };
  }
}

/**
 * 7. Fetch Orders
 */
export async function fetchOrders(): Promise<any[]> {
  try {
    const res = await fetch(`${API_BASE_URL}/orders`, {
      method: 'GET',
      headers: { 'Content-Type': 'application/json' },
      cache: 'no-store',
    });
    if (res.ok) {
      const json = await res.json();
      if (json.success && json.data) return json.data;
    }
  } catch (err) {
    console.warn('[API Client] Could not fetch orders from backend.', err);
  }
  return [];
}

/**
 * 8. Place Order to Backend
 */
export async function submitOrder(orderData: any): Promise<{ success: boolean; message: string; order?: any }> {
  try {
    const res = await fetch(`${API_BASE_URL}/orders`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(orderData),
    });
    return await res.json();
  } catch (err: any) {
    return { success: false, message: err?.message || 'Network error submitting order.' };
  }
}

/**
 * 9. Submit Contact Inquiry
 */
export async function submitContactInquiry(inquiryData: { name: string; email: string; phone?: string; subject?: string; message: string }): Promise<{ success: boolean; message: string }> {
  try {
    const res = await fetch(`${API_BASE_URL}/contact`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(inquiryData),
    });
    return await res.json();
  } catch (err: any) {
    return { success: false, message: err?.message || 'Network error submitting contact inquiry.' };
  }
}
