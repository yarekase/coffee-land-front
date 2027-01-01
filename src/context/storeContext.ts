import { createContext, useContext } from "react";
import type {
  CartItem,
  CheckoutDetails,
  CoffeeBean,
  CoffeeVariant,
  MemberProfileDetails,
  MemberUser,
  OrderRecord,
} from "../types/coffee";

export type AuthModalMode = "login" | "register" | null;
export type MemberModalTab = "profile" | "orders" | null;

// 列出 Store 對外提供的資料與函式；改變這裡時要同步更新 StoreProvider。
export interface StoreContextValue {
  // 使用者相關狀態與操作
  currentUser: MemberUser | null;
  // 使用者登入、註冊、登出功能
  login: (email: string, password: string) => { ok: boolean; message: string };
  register: (
    name: string,
    email: string,
    password: string,
  ) => { ok: boolean; message: string };
  demoLogin: () => void;
  logout: () => void;
  updateMemberProfile: (
    profile: MemberProfileDetails,
  ) => { ok: boolean; message: string };

  cartItems: CartItem[];
  cartCount: number;
  addToCart: (
    coffee: CoffeeBean,
    variant: CoffeeVariant,
    unitPrice?: number,
    qty?: number,
  ) => void;
  updateQuantity: (variantId: string, quantity: number) => void;
  removeFromCart: (variantId: string) => void;
  clearCart: () => void;

  orders: OrderRecord[];
  placeOrder: (
    variantIds: string[],
    checkoutDetails: CheckoutDetails,
  ) => { ok: boolean; message: string };

  authModalMode: AuthModalMode;
  openAuthModal: (mode: "login" | "register") => void;
  closeAuthModal: () => void;

  memberModalTab: MemberModalTab;
  openMemberModal: (tab: "profile" | "orders") => void;
  closeMemberModal: () => void;

  toastMessage: string | null;
}

export const StoreContext = createContext<StoreContextValue | null>(null);

// 元件用這個 hook 取得 Store；忘記包在 StoreProvider 時會明確報錯。
export function useStore(): StoreContextValue {
  const ctx = useContext(StoreContext);
  if (!ctx) {
    throw new Error("useStore 必須在 StoreProvider 內使用");
  }
  return ctx;
}
