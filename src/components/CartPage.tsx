import { useEffect, useMemo, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import AuthModal from "./AuthModal";
import Footer from "./Footer";
import MemberModal from "./MemberModal";
import Navbar from "./Navbar";
import { useStore } from "../context/storeContext";

export default function CartPage() {
  const {
    currentUser,
    cartItems,
    removeFromCart,
    updateQuantity,
    clearCart,
    openAuthModal,
    authModalMode,
    toastMessage,
  } = useStore();
  const navigate = useNavigate();
  // 只存商品 ID，不複製整筆商品資料；金額和商品資訊都從購物車重新取得。
  const [selectedIds, setSelectedIds] = useState<Set<string>>(() => new Set());
  // 用來記住未登入使用者的結帳意圖，登入成功後可自動繼續前往結帳頁。
  const checkoutAfterLogin = useRef(false);

  // 勾選商品清單與勾選商品的小計，會隨勾選或數量改變而更新。
  const selectedItems = useMemo(
    () => cartItems.filter((item) => selectedIds.has(item.variant.id)),
    [cartItems, selectedIds],
  );
  const selectedTotal = useMemo(
    () =>
      selectedItems.reduce(
        (total, item) => total + item.unitPrice * item.quantity,
        0,
      ),
    [selectedItems],
  );

  // 登入成功就接續結帳；若使用者關閉登入視窗，則取消這次的自動前往。
  useEffect(() => {
    if (!checkoutAfterLogin.current) return;
    if (currentUser) {
      checkoutAfterLogin.current = false;
      navigate("/checkout", {
        state: { variantIds: selectedItems.map((item) => item.variant.id) },
      });
    } else if (authModalMode === null) {
      checkoutAfterLogin.current = false;
    }
  }, [
    authModalMode,
    currentUser,
    navigate,
    selectedItems,
  ]);

  // 複製 Set 後更新，避免直接修改 React 正在使用的舊狀態。
  function toggleSelected(variantId: string) {
    setSelectedIds((current) => {
      const next = new Set(current);
      if (next.has(variantId)) next.delete(variantId);
      else next.add(variantId);
      return next;
    });
  }

  function removeItem(variantId: string) {
    removeFromCart(variantId);
    setSelectedIds((current) => {
      const next = new Set(current);
      next.delete(variantId);
      return next;
    });
  }

  // 已登入就帶著勾選商品 ID 前往結帳；未登入先開啟登入視窗。
  function handleCheckout() {
    if (selectedItems.length === 0) return;
    if (!currentUser) {
      checkoutAfterLogin.current = true;
      openAuthModal("login");
      return;
    }
    navigate("/checkout", {
      state: { variantIds: selectedItems.map((item) => item.variant.id) },
    });
  }

  function handleClearCart() {
    clearCart();
    setSelectedIds(new Set());
  }

  return (
    <div className="min-h-screen bg-[#F5F0E6] text-[#3B2418]">
      <Navbar />

      <main className="mx-auto max-w-6xl px-4 pb-16 pt-32 sm:px-6 lg:pt-24">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-xs font-black tracking-[0.28em] text-[#3B2418]/65">
              YOUR SHOPPING CART
            </p>
            <h1 className="mt-2 text-3xl font-black sm:text-4xl">購物車</h1>
          </div>
          {cartItems.length > 0 && (
            <button
              type="button"
              onClick={handleClearCart}
              className="rounded px-3 py-2 text-sm font-bold text-[#3B2418]/70 transition-colors hover:bg-[#3B2418]/5 hover:text-[#3B2418]"
            >
              清空購物車
            </button>
          )}
        </div>

        {/* 空購物車顯示返回商品列表的入口；有商品時顯示清單和結帳摘要。 */}
        {cartItems.length === 0 ? (
          <div className="rounded-lg border border-[#3B2418]/15 bg-[#F5F0E6] px-6 py-16 text-center">
            <p className="text-lg font-bold">購物車目前是空的</p>
            <p className="mt-2 text-sm text-[#3B2418]/65">
              前往商品列表，挑選喜歡的咖啡豆。
            </p>
            <Link
              to="/coffees"
              className="mt-6 inline-flex rounded bg-[#3B2418] px-5 py-3 text-sm font-black text-white transition-colors hover:bg-[#3B2418]/85"
            >
              前往尋找咖啡
            </Link>
          </div>
        ) : (
          <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_320px]">
            <section aria-label="購物車商品" className="space-y-4">
              {cartItems.map(({ coffee, variant, quantity, unitPrice }) => {
                const isSelected = selectedIds.has(variant.id);

                return (
                  <article
                    key={variant.id}
                    className={`rounded-lg border bg-[#F5F0E6] p-4 transition-colors sm:p-5 ${
                      isSelected
                        ? "border-[#3B2418]/50"
                        : "border-[#3B2418]/15"
                    }`}
                  >
                    <div className="flex items-start gap-4">
                      <input
                        type="checkbox"
                        checked={isSelected}
                        onChange={() => toggleSelected(variant.id)}
                        aria-label={`選擇${coffee.name}${variant.weight}結帳`}
                        className="mt-1 h-5 w-5 shrink-0 accent-[#3B2418]"
                      />
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-start justify-between gap-3">
                          <div>
                            <span className="inline-block rounded bg-[#3B2418] px-2 py-0.5 text-xs font-black text-white">
                              {coffee.roast}
                            </span>
                            <h2 className="mt-2 font-black">{coffee.name}</h2>
                            <p className="mt-1 text-sm text-[#3B2418]/65">
                              {coffee.origin}・{variant.weight}・NT$ {unitPrice}
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => removeItem(variant.id)}
                            className="text-sm font-bold text-[#3B2418]/60 transition-colors hover:text-[#3B2418]"
                          >
                            移除
                          </button>
                        </div>

                        <div className="mt-5 flex items-center justify-between border-t border-[#3B2418]/15 pt-4">
                          <div className="flex items-center gap-3">
                            <button
                              type="button"
                              onClick={() =>
                                quantity === 1
                                  ? removeItem(variant.id)
                                  : updateQuantity(variant.id, quantity - 1)
                              }
                              aria-label={`減少${coffee.name}${variant.weight}數量`}
                              className="h-8 w-8 rounded bg-[#3B2418] font-bold text-white transition-colors hover:bg-[#3B2418]/85"
                            >
                              -
                            </button>
                            <span className="min-w-6 text-center font-bold">
                              {quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() =>
                                updateQuantity(variant.id, quantity + 1)
                              }
                              aria-label={`增加${coffee.name}${variant.weight}數量`}
                              className="h-8 w-8 rounded bg-[#3B2418] font-bold text-white transition-colors hover:bg-[#3B2418]/85"
                            >
                              +
                            </button>
                          </div>
                          <p className="font-black">
                            NT$ {unitPrice * quantity}
                          </p>
                        </div>
                      </div>
                    </div>
                  </article>
                );
              })}
            </section>

            <aside className="self-start rounded-lg border border-[#3B2418]/20 bg-[#F5F0E6] p-5 lg:sticky lg:bottom-6">
              <h2 className="text-lg font-black">訂單摘要</h2>
              <div className="mt-4 flex items-center justify-between text-sm">
                <span className="text-[#3B2418]/65">已選商品</span>
                <span>{selectedItems.length} 項</span>
              </div>
              <div className="mt-4 flex items-center justify-between border-t border-[#3B2418]/15 pt-4">
                <span className="font-bold">結帳金額</span>
                <span className="text-xl font-black">
                  NT$ {selectedTotal}
                </span>
              </div>
              <button
                type="button"
                onClick={handleCheckout}
                disabled={selectedItems.length === 0}
                className="mt-5 w-full rounded bg-[#3B2418] px-4 py-3 font-black text-white transition-colors hover:bg-[#3B2418]/85 disabled:cursor-not-allowed disabled:opacity-40"
              >
                {currentUser ? "結帳" : "登入然後結帳"}
              </button>
              {!currentUser && (
                <p className="mt-3 text-xs leading-5 text-[#3B2418]/60">
                  結帳前請先登入會員。
                </p>
              )}
            </aside>
          </div>
        )}
      </main>

      <Footer />
      <AuthModal />
      <MemberModal />

      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 left-1/2 z-[60] -translate-x-1/2 rounded-md bg-[#3B2418] px-5 py-3 text-sm font-bold text-white shadow-xl"
        >
          {toastMessage}
        </div>
      )}
    </div>
  );
}
