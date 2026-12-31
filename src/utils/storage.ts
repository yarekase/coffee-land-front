import type { MemberUser } from "../types/coffee";

// 集中管理 localStorage 的 key，避免不同檔案不小心使用不同名稱。
export const STORAGE_KEYS = {
  users: "bg_coffee_users",
  currentUser: "bg_coffee_current_user",
  cart: "bg_coffee_cart",
  orders: "bg_coffee_orders",
} as const;

// 一鍵體驗登入使用的示範會員；僅供前端展示，不是正式帳號系統。
export const DEFAULT_DEMO_USER: MemberUser = {
  id: "demo-member-01",
  name: "咖啡旅人",
  email: "demo@blackgold.tw",
  password: "password123",
};

// 讀取並解析 JSON；資料不存在或格式錯誤時回傳呼叫端提供的預設值。
export function readJson<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}
