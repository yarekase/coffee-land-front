import { createContext, useContext } from "react";
import type { CartItem, CoffeeBean, MemberUser, OrderRecord } from "../types/coffee";

export type AuthModalMode = "login" | "register" | null;
export type MemberModalTab = "profile" | "orders" | null;

export interface StoreContextValue {
  currentUser: MemberUser | null;
  login: (email: string, password: string) => { ok: boolean; message: string };
  register: (name: string, email: string, password: string) => { ok: boolean; message: string };
  demoLogin: () => void;
  logout: () => void;

  cartItems: CartItem[];
  cartCount: number;
  cartTotal: number;
  addToCart: (coffee: CoffeeBean, qty?: number) => void;
  updateQuantity: (coffeeId: string, quantity: number) => void;
  removeFromCart: (coffeeId: string) => void;
  clearCart: () => void;

  orders: OrderRecord[];
  placeOrder: () => { ok: boolean; message: string };

  isCartOpen: boolean;
  openCart: () => void;
  closeCart: () => void;

  authModalMode: AuthModalMode;
  openAuthModal: (mode: "login" | "register") => void;
  closeAuthModal: () => void;

  memberModalTab: MemberModalTab;
  openMemberModal: (tab: "profile" | "orders") => void;
  closeMemberModal: () => void;

  toastMessage: string | null;
}

export const StoreContext = createContext<StoreContextValue | null>(null);

export function useStore(): StoreContextValue {
  const ctx = useContext(StoreContext);
  if (!ctx) {
    throw new Error("useStore 必須在 StoreProvider 內使用");
  }
  return ctx;
}
