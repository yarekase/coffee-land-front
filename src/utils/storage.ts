import type { MemberUser } from "../types/coffee";

export const STORAGE_KEYS = {
  users: "bg_coffee_users",
  currentUser: "bg_coffee_current_user",
  cart: "bg_coffee_cart",
  orders: "bg_coffee_orders",
} as const;

export const DEFAULT_DEMO_USER: MemberUser = {
  id: "demo-member-01",
  name: "咖啡旅人",
  email: "demo@blackgold.tw",
  password: "password123",
};

export function readJson<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}
