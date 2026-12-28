import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { ReactNode } from "react";
import type { CartItem, CoffeeBean, MemberUser, OrderRecord } from "../types/coffee";
import { DEFAULT_DEMO_USER, STORAGE_KEYS, readJson } from "../utils/storage";
import { StoreContext } from "./storeContext";
import type { AuthModalMode, MemberModalTab } from "./storeContext";

export function StoreProvider({ children }: { children: ReactNode }) {
  const [users, setUsers] = useState<MemberUser[]>(() => {
    const saved = readJson<MemberUser[]>(STORAGE_KEYS.users, []);
    return saved.length === 0 ? [DEFAULT_DEMO_USER] : saved;
  });
  const [currentUser, setCurrentUser] = useState<MemberUser | null>(() =>
    readJson<MemberUser | null>(STORAGE_KEYS.currentUser, null),
  );
  const [cartItems, setCartItems] = useState<CartItem[]>(() =>
    readJson<CartItem[]>(STORAGE_KEYS.cart, []),
  );
  const [orders, setOrders] = useState<OrderRecord[]>(() =>
    readJson<OrderRecord[]>(STORAGE_KEYS.orders, []),
  );

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [authModalMode, setAuthModalMode] = useState<AuthModalMode>(null);
  const [memberModalTab, setMemberModalTab] = useState<MemberModalTab>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
    if (toastTimerRef.current !== null) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => setToastMessage(null), 2600);
  }, []);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.users, JSON.stringify(users));
  }, [users]);

  useEffect(() => {
    if (currentUser) {
      localStorage.setItem(STORAGE_KEYS.currentUser, JSON.stringify(currentUser));
    } else {
      localStorage.removeItem(STORAGE_KEYS.currentUser);
    }
  }, [currentUser]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.cart, JSON.stringify(cartItems));
  }, [cartItems]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.orders, JSON.stringify(orders));
  }, [orders]);

  const login = useCallback(
    (email: string, password: string) => {
      const normalized = email.trim().toLowerCase();
      const matched = users.find(
        (u) => u.email.toLowerCase() === normalized && u.password === password,
      );
      if (!matched) {
        return { ok: false, message: "電子信箱或密碼錯誤，請再試一次。" };
      }
      setCurrentUser(matched);
      setAuthModalMode(null);
      showToast(`歡迎回來，${matched.name}！`);
      return { ok: true, message: "登入成功" };
    },
    [users, showToast],
  );

  const register = useCallback(
    (name: string, email: string, password: string) => {
      const trimmedName = name.trim();
      const normalizedEmail = email.trim().toLowerCase();
      if (!trimmedName || !normalizedEmail || password.length < 4) {
        return { ok: false, message: "請填寫完整資訊（密碼至少 4 碼）。" };
      }
      if (users.some((u) => u.email.toLowerCase() === normalizedEmail)) {
        return { ok: false, message: "此電子信箱已經註冊過了。" };
      }
      const newUser: MemberUser = {
        id: `member-${Date.now()}`,
        name: trimmedName,
        email: normalizedEmail,
        password,
      };
      setUsers((prev) => [...prev, newUser]);
      setCurrentUser(newUser);
      setAuthModalMode(null);
      showToast(`註冊成功！歡迎加入黑金咖啡，${newUser.name}`);
      return { ok: true, message: "註冊成功" };
    },
    [users, showToast],
  );

  const demoLogin = useCallback(() => {
    setCurrentUser(DEFAULT_DEMO_USER);
    setAuthModalMode(null);
    showToast(`已登入體驗帳號：${DEFAULT_DEMO_USER.name}`);
  }, [showToast]);

  const logout = useCallback(() => {
    setCurrentUser(null);
    setMemberModalTab(null);
    showToast("已登出會員帳號");
  }, [showToast]);

  const addToCart = useCallback(
    (coffee: CoffeeBean, qty = 1) => {
      setCartItems((prev) => {
        const existing = prev.find((item) => item.coffee.id === coffee.id);
        if (existing) {
          return prev.map((item) =>
            item.coffee.id === coffee.id
              ? { ...item, quantity: item.quantity + qty }
              : item,
          );
        }
        return [...prev, { coffee, quantity: qty }];
      });
      showToast(`已加入購物車：${coffee.name}`);
    },
    [showToast],
  );

  const updateQuantity = useCallback((coffeeId: string, quantity: number) => {
    if (quantity <= 0) {
      setCartItems((prev) => prev.filter((item) => item.coffee.id !== coffeeId));
      return;
    }
    setCartItems((prev) =>
      prev.map((item) => (item.coffee.id === coffeeId ? { ...item, quantity } : item)),
    );
  }, []);

  const removeFromCart = useCallback((coffeeId: string) => {
    setCartItems((prev) => prev.filter((item) => item.coffee.id !== coffeeId));
  }, []);

  const clearCart = useCallback(() => setCartItems([]), []);

  const cartCount = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.quantity, 0),
    [cartItems],
  );

  const cartTotal = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.coffee.price * item.quantity, 0),
    [cartItems],
  );

  const placeOrder = useCallback(() => {
    if (cartItems.length === 0) return { ok: false, message: "購物車目前是空的。" };
    if (!currentUser) {
      setIsCartOpen(false);
      setAuthModalMode("login");
      return { ok: false, message: "請先登入會員後再送出訂單。" };
    }
    const newOrder: OrderRecord = {
      id: `ORD-${Date.now().toString().slice(-6)}`,
      createdAt: new Date().toLocaleString("zh-TW"),
      items: cartItems,
      totalPrice: cartTotal,
      memberEmail: currentUser.email,
    };
    setOrders((prev) => [newOrder, ...prev]);
    setCartItems([]);
    setIsCartOpen(false);
    showToast(`訂單 ${newOrder.id} 已成立！感謝您的購買`);
    return { ok: true, message: "訂單建立成功" };
  }, [cartItems, cartTotal, currentUser, showToast]);

  const userOrders = useMemo(
    () => (currentUser ? orders.filter((o) => o.memberEmail === currentUser.email) : []),
    [orders, currentUser],
  );

  const value = useMemo(
    () => ({
      currentUser, login, register, demoLogin, logout,
      cartItems, cartCount, cartTotal, addToCart, updateQuantity,
      removeFromCart, clearCart, orders: userOrders, placeOrder,
      isCartOpen,
      openCart: () => setIsCartOpen(true),
      closeCart: () => setIsCartOpen(false),
      authModalMode,
      openAuthModal: (mode: "login" | "register") => setAuthModalMode(mode),
      closeAuthModal: () => setAuthModalMode(null),
      memberModalTab,
      openMemberModal: (tab: "profile" | "orders") => setMemberModalTab(tab),
      closeMemberModal: () => setMemberModalTab(null),
      toastMessage,
    }),
    [
      currentUser, login, register, demoLogin, logout,
      cartItems, cartCount, cartTotal, addToCart, updateQuantity,
      removeFromCart, clearCart, userOrders, placeOrder,
      isCartOpen, authModalMode, memberModalTab, toastMessage,
    ],
  );

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}
