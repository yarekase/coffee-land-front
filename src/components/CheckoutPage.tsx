import { useMemo, useState } from "react";
import type { FormEvent } from "react";
import { Navigate, useLocation, useNavigate } from "react-router-dom";
import Footer from "./Footer";
import Navbar from "./Navbar";
import { useStore } from "../context/storeContext";
import type { CheckoutDetails } from "../types/coffee";

interface CheckoutNavigationState {
  // 由購物車頁傳入，限制本次結帳只包含使用者勾選的商品。
  variantIds?: unknown;
}

// 結帳頁負責收件資料、配送方式、金額確認與建立示範訂單。
export default function CheckoutPage() {
  const { currentUser, cartItems, placeOrder, toastMessage } = useStore();
  const location = useLocation();
  const navigate = useNavigate();
  // 網址狀態可能不存在或格式不正確，因此只保留字串型態的商品 ID。
  const variantIds = useMemo(() => {
    const navigationState = location.state as CheckoutNavigationState | null;
    return Array.isArray(navigationState?.variantIds)
      ? navigationState.variantIds.filter(
          (id): id is string => typeof id === "string",
        )
      : [];
  }, [location.state]);

  // 從共用購物車找出本次要結帳的商品，並計算商品小計。
  const checkoutItems = useMemo(
    () => cartItems.filter((item) => variantIds.includes(item.variant.id)),
    [cartItems, variantIds],
  );
  const subtotal = useMemo(
    () =>
      checkoutItems.reduce(
        (total, item) => total + item.unitPrice * item.quantity,
        0,
      ),
    [checkoutItems],
  );
  // 會員資料若已有收件資訊就預填；沒有的欄位保留空白讓使用者輸入。
  const [recipient, setRecipient] = useState(currentUser?.name ?? "");
  const [phone, setPhone] = useState(currentUser?.phone ?? "");
  const [email, setEmail] = useState(currentUser?.email ?? "");
  const [address, setAddress] = useState(currentUser?.address ?? "");
  const [homeDelivery, setHomeDelivery] = useState(true);
  const shippingFee = homeDelivery ? 60 : 0;

  // 沒登入或找不到有效商品時，不能直接付款，返回購物車重新開始。
  if (!currentUser || checkoutItems.length === 0) {
    return <Navigate to="/cart" replace />;
  }

  // 目前不連接金流；表單資料有效時直接呼叫 Store 建立示範訂單。
  function handleConfirmPayment(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!homeDelivery) return;

    const checkoutDetails: CheckoutDetails = {
      recipient,
      phone,
      email,
      deliveryMethod: "宅配",
      address,
    };
    const result = placeOrder(
      checkoutItems.map((item) => item.variant.id),
      checkoutDetails,
    );
    if (result.ok) navigate("/cart", { replace: true });
  }

  return (
    <div className="min-h-screen bg-[#F5F0E6] text-[#3B2418]">
      <Navbar />

      <main className="mx-auto max-w-6xl px-4 pb-16 pt-32 sm:px-6 lg:pt-24">
        <div className="mb-8">
          <p className="text-xs font-black tracking-[0.28em] text-[#3B2418]/65">
            CHECKOUT
          </p>
          <h1 className="mt-2 text-3xl font-black sm:text-4xl">結帳</h1>
        </div>

        <form
          onSubmit={handleConfirmPayment}
          className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_360px]"
        >
          <section className="rounded-lg border border-[#3B2418]/15 bg-[#F5F0E6] p-5 sm:p-7">
            <h2 className="text-xl font-black">配送資料</h2>
            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="checkout-recipient"
                  className="mb-1.5 block text-sm font-bold"
                >
                  收件人
                </label>
                <input
                  id="checkout-recipient"
                  type="text"
                  autoComplete="name"
                  required
                  value={recipient}
                  onChange={(event) => setRecipient(event.target.value)}
                  className="w-full rounded border border-[#3B2418]/25 bg-[#F5F0E6] px-3.5 py-2.5 text-[#3B2418] focus:border-[#3B2418] focus:outline-none"
                />
              </div>
              <div>
                <label
                  htmlFor="checkout-phone"
                  className="mb-1.5 block text-sm font-bold"
                >
                  手機號碼
                </label>
                <input
                  id="checkout-phone"
                  type="tel"
                  autoComplete="tel"
                  required
                  value={phone}
                  onChange={(event) => setPhone(event.target.value)}
                  className="w-full rounded border border-[#3B2418]/25 bg-[#F5F0E6] px-3.5 py-2.5 text-[#3B2418] focus:border-[#3B2418] focus:outline-none"
                />
              </div>
              <div className="sm:col-span-2">
                <label
                  htmlFor="checkout-email"
                  className="mb-1.5 block text-sm font-bold"
                >
                  電子郵件
                </label>
                <input
                  id="checkout-email"
                  type="email"
                  autoComplete="email"
                  required
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  className="w-full rounded border border-[#3B2418]/25 bg-[#F5F0E6] px-3.5 py-2.5 text-[#3B2418] focus:border-[#3B2418] focus:outline-none"
                />
              </div>
              <fieldset className="sm:col-span-2">
                <legend className="mb-2 text-sm font-bold">配送方式</legend>
                <label className="flex cursor-pointer items-center gap-3 rounded border border-[#3B2418]/20 px-4 py-3">
                  <input
                    type="checkbox"
                    checked={homeDelivery}
                    onChange={(event) => setHomeDelivery(event.target.checked)}
                    className="h-4 w-4 accent-[#3B2418]"
                  />
                  <span className="font-bold">宅配</span>
                </label>
              </fieldset>
              <div className="sm:col-span-2">
                <label
                  htmlFor="checkout-address"
                  className="mb-1.5 block text-sm font-bold"
                >
                  收件地址
                </label>
                <input
                  id="checkout-address"
                  type="text"
                  autoComplete="street-address"
                  required
                  value={address}
                  onChange={(event) => setAddress(event.target.value)}
                  className="w-full rounded border border-[#3B2418]/25 bg-[#F5F0E6] px-3.5 py-2.5 text-[#3B2418] focus:border-[#3B2418] focus:outline-none"
                />
              </div>
            </div>
          </section>

          {/* 右側摘要即時呈現商品小計、配送費與使用者需支付的總額。 */}
          <aside className="self-start rounded-lg border border-[#3B2418]/20 bg-[#F5F0E6] p-5 lg:sticky lg:bottom-6">
            <h2 className="text-lg font-black">付款詳情</h2>
            <ul className="mt-4 space-y-3 border-b border-[#3B2418]/15 pb-4 text-sm">
              {checkoutItems.map(({ coffee, variant, quantity, unitPrice }) => (
                <li
                  key={variant.id}
                  className="flex items-start justify-between gap-3"
                >
                  <span className="text-[#3B2418]/75">
                    {coffee.name} × {quantity}
                  </span>
                  <span className="shrink-0 font-bold">
                    NT$ {unitPrice * quantity}
                  </span>
                </li>
              ))}
            </ul>
            <div className="mt-4 space-y-3 text-sm">
              <div className="flex items-center justify-between">
                <span className="text-[#3B2418]/70">商品總金額</span>
                <span>NT$ {subtotal}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[#3B2418]/70">運費</span>
                <span>NT$ {shippingFee}</span>
              </div>
            </div>
            <div className="mt-4 flex items-center justify-between border-t border-[#3B2418]/15 pt-4">
              <span className="font-bold">付款總金額</span>
              <span className="text-xl font-black">
                NT$ {subtotal + shippingFee}
              </span>
            </div>
            <button
              type="submit"
              disabled={!homeDelivery}
              className="mt-5 w-full rounded bg-[#3B2418] px-4 py-3 font-black text-white transition-colors hover:bg-[#3B2418]/85 disabled:cursor-not-allowed disabled:opacity-40"
            >
              確認付款
            </button>
            <p className="mt-3 text-xs leading-5 text-[#3B2418]/60">
              目前為示範流程，確認後會直接建立訂單，尚未串接金流。
            </p>
          </aside>
        </form>
      </main>

      <Footer />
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
