import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { ReactNode } from "react";
import type {
  CartItem,
  CheckoutDetails,
  CoffeeBean,
  CoffeeVariant,
  MemberProfileDetails,
  MemberUser,
  OrderRecord,
} from "../types/coffee";
import { DEFAULT_DEMO_USER, STORAGE_KEYS, readJson } from "../utils/storage";
import { COFFEE_BEANS } from "../data/coffees";
import { StoreContext } from "./storeContext";
import type { AuthModalMode, MemberModalTab } from "./storeContext";

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

// 將瀏覽器裡的新舊購物車資料轉成目前的「咖啡豆 + 重量規格」格式。
function normalizeCartItem(value: unknown): CartItem | null {
  if (!isRecord(value) || !isRecord(value.coffee)) return null;
  const storedCoffee = value.coffee;
  if (
    typeof storedCoffee.id !== "string" ||
    typeof value.quantity !== "number" ||
    !Number.isInteger(value.quantity) ||
    value.quantity < 1
  ) {
    return null;
  }

  const coffee = COFFEE_BEANS.find((item) => item.id === storedCoffee.id);
  if (!coffee) return null;

  let variant: CoffeeVariant | undefined;
  const storedVariant = value.variant;
  if (isRecord(storedVariant) && typeof storedVariant.id === "string") {
    variant = coffee.variants.find((item) => item.id === storedVariant.id);
  }
  if (!variant && typeof storedCoffee.weight === "string") {
    variant = coffee.variants.find(
      (item) => item.weight === storedCoffee.weight,
    );
  }
  variant ??= coffee.variants[0];
  if (!variant) return null;

  return {
    coffee,
    variant,
    quantity: value.quantity,
    unitPrice:
      typeof value.unitPrice === "number"
        ? value.unitPrice
        : typeof storedCoffee.price === "number"
          ? storedCoffee.price
          : variant.price,
  };
}

function readCartItems(): CartItem[] {
  return readJson<unknown[]>(STORAGE_KEYS.cart, [])
    .map(normalizeCartItem)
    .filter((item): item is CartItem => item !== null);
}

// 舊版訂單也一併換成新的規格資料，避免會員中心讀取舊購物車格式失敗。
function readOrders(): OrderRecord[] {
  return readJson<unknown[]>(STORAGE_KEYS.orders, []).flatMap((value) => {
    if (
      !isRecord(value) ||
      typeof value.id !== "string" ||
      typeof value.createdAt !== "string" ||
      typeof value.totalPrice !== "number" ||
      typeof value.memberEmail !== "string" ||
      !Array.isArray(value.items)
    ) {
      return [];
    }

    const items = value.items
      .map(normalizeCartItem)
      .filter((item): item is CartItem => item !== null);
    const calculatedSubtotal = items.reduce(
      (sum, item) => sum + item.unitPrice * item.quantity,
      0,
    );

    return [{
      id: value.id,
      createdAt: value.createdAt,
      items,
      subtotal:
        typeof value.subtotal === "number"
          ? value.subtotal
          : calculatedSubtotal,
      shippingFee:
        typeof value.shippingFee === "number" ? value.shippingFee : 0,
      totalPrice: value.totalPrice,
      memberEmail: value.memberEmail,
      status:
        value.status === "已取消" ||
        value.status === "已付款" ||
        value.status === "已完成"
          ? value.status
          : "已付款",
      recipient:
        typeof value.recipient === "string" ? value.recipient : undefined,
      phone: typeof value.phone === "string" ? value.phone : undefined,
      email: typeof value.email === "string" ? value.email : undefined,
      deliveryMethod:
        value.deliveryMethod === "宅配" ? value.deliveryMethod : undefined,
      address: typeof value.address === "string" ? value.address : undefined,
    }];
  });
}

// 全站共用的資料與操作都集中在這裡，頁面透過 useStore() 讀取或更新。
export function StoreProvider({ children }: { children: ReactNode }) {
  // 啟動時先從 localStorage 讀取上次保存的會員、購物車與訂單資料。
  const [users, setUsers] = useState<MemberUser[]>(() => {
    const saved = readJson<MemberUser[]>(STORAGE_KEYS.users, []);
    return saved.length === 0 ? [DEFAULT_DEMO_USER] : saved;
  });
  const [currentUser, setCurrentUser] = useState<MemberUser | null>(() =>
    readJson<MemberUser | null>(STORAGE_KEYS.currentUser, null),
  );
  const [cartItems, setCartItems] = useState<CartItem[]>(() =>
    readCartItems(),
  );
  const [orders, setOrders] = useState<OrderRecord[]>(() =>
    readOrders(),
  );

  // null 代表對話框關閉；非 null 代表要顯示的登入／註冊或會員頁籤。
  const [authModalMode, setAuthModalMode] = useState<AuthModalMode>(null);
  const [memberModalTab, setMemberModalTab] = useState<MemberModalTab>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  // 更新頁面上的短暫提示；重新顯示時先取消上一個計時器。
  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
    if (toastTimerRef.current !== null) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => setToastMessage(null), 2600);
  }, []);

  // 以下 effect 將 React 狀態同步寫入瀏覽器儲存，重新整理後仍可保留資料。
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

  // 登入時忽略信箱大小寫，並比對會員清單中的信箱和密碼。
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

  // 註冊前檢查必填欄位與信箱是否重複，再建立新會員並自動登入。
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

  // 同步更新登入中的會員和會員清單，讓畫面與 localStorage 都保存最新資料。
  const updateMemberProfile = useCallback(
    (profile: MemberProfileDetails) => {
      if (!currentUser) {
        return { ok: false, message: "請先登入會員。" };
      }

      const trimmedName = profile.name.trim();
      if (!trimmedName) {
        return { ok: false, message: "姓名不可空白。" };
      }

      const updatedUser: MemberUser = {
        ...currentUser,
        name: trimmedName,
        phone: profile.phone.trim(),
        address: profile.address.trim(),
      };
      setCurrentUser(updatedUser);
      setUsers((prev) => {
        if (prev.some((user) => user.id === updatedUser.id)) {
          return prev.map((user) =>
            user.id === updatedUser.id ? updatedUser : user,
          );
        }
        return [...prev, updatedUser];
      });
      showToast("會員資料已保存。");
      return { ok: true, message: "會員資料已保存。" };
    },
    [currentUser, showToast],
  );

  // 加入已存在的商品時增加數量；新商品則新增一筆購物車項目。
  const addToCart = useCallback(
    (
      coffee: CoffeeBean,
      variant: CoffeeVariant,
      unitPrice = variant.price,
      qty = 1,
    ) => {
      setCartItems((prev) => {
        const existing = prev.find(
          (item) => item.variant.id === variant.id,
        );
        if (existing) {
          return prev.map((item) =>
            item.variant.id === variant.id
              ? { ...item, quantity: item.quantity + qty }
              : item,
          );
        }
        return [...prev, { coffee, variant, quantity: qty, unitPrice }];
      });
      showToast(`已加入購物車：${coffee.name}（${variant.weight}）`);
    },
    [showToast],
  );

  const updateQuantity = useCallback((variantId: string, quantity: number) => {
    if (quantity <= 0) {
      setCartItems((prev) =>
        prev.filter((item) => item.variant.id !== variantId),
      );
      return;
    }
    setCartItems((prev) =>
      prev.map((item) =>
        item.variant.id === variantId ? { ...item, quantity } : item,
      ),
    );
  }, []);

  const removeFromCart = useCallback((variantId: string) => {
    setCartItems((prev) =>
      prev.filter((item) => item.variant.id !== variantId),
    );
  }, []);

  const clearCart = useCallback(() => setCartItems([]), []);

  // Navbar 顯示的是商品總件數，所以要把每項商品的數量加總。
  const cartCount = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.quantity, 0),
    [cartItems],
  );

  // 只從目前購物車找出勾選商品，建立訂單後移除這些商品，其他商品保留。
  const placeOrder = useCallback(
    (variantIds: string[], checkoutDetails: CheckoutDetails) => {
      const selectedItems = cartItems.filter((item) =>
        variantIds.includes(item.variant.id),
      );
      if (selectedItems.length === 0)
        return { ok: false, message: "請先選擇要結帳的商品。" };
      if (!currentUser) {
        setAuthModalMode("login");
        return { ok: false, message: "請先登入會員後再送出訂單。" };
      }

      const selectedIds = new Set(
        selectedItems.map((item) => item.variant.id),
      );
      const subtotal = selectedItems.reduce(
        (sum, item) => sum + item.unitPrice * item.quantity,
        0,
      );
      const shippingFee = checkoutDetails.deliveryMethod === "宅配" ? 60 : 0;
      const newOrder: OrderRecord = {
        ...checkoutDetails,
        id: `ORD-${Date.now().toString().slice(-6)}`,
        createdAt: new Date().toLocaleString("zh-TW"),
        items: selectedItems,
        subtotal,
        shippingFee,
        totalPrice: subtotal + shippingFee,
        memberEmail: currentUser.email,
        status: "已付款",
      };
      setOrders((prev) => [newOrder, ...prev]);
      setCartItems((prev) =>
        prev.filter((item) => !selectedIds.has(item.variant.id)),
      );
      showToast(`訂單 ${newOrder.id} 已成立！感謝您的購買`);
      return { ok: true, message: "訂單建立成功" };
    },
    [cartItems, currentUser, showToast],
  );

  // 會員中心只能看到目前登入會員自己的訂單。
  const userOrders = useMemo(
    () => (currentUser ? orders.filter((o) => o.memberEmail === currentUser.email) : []),
    [orders, currentUser],
  );

  // 將頁面需要的狀態與操作包成 Context，讓子元件都能呼叫。
  const value = useMemo(
    () => ({
      currentUser, login, register, demoLogin, logout, updateMemberProfile,
      cartItems, cartCount, addToCart, updateQuantity,
      removeFromCart, clearCart, orders: userOrders, placeOrder,
      authModalMode,
      openAuthModal: (mode: "login" | "register") => setAuthModalMode(mode),
      closeAuthModal: () => setAuthModalMode(null),
      memberModalTab,
      openMemberModal: (tab: "profile" | "orders") => setMemberModalTab(tab),
      closeMemberModal: () => setMemberModalTab(null),
      toastMessage,
    }),
    [
      currentUser, login, register, demoLogin, logout, updateMemberProfile,
      cartItems, cartCount, addToCart, updateQuantity,
      removeFromCart, clearCart, userOrders, placeOrder,
      authModalMode, memberModalTab, toastMessage,
    ],
  );

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}
