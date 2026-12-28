import { useStore } from "../context/storeContext";

export default function CartDrawer() {
  const {
    isCartOpen,
    closeCart,
    cartItems,
    cartTotal,
    updateQuantity,
    removeFromCart,
    clearCart,
    placeOrder,
    currentUser,
  } = useStore();

  if (!isCartOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/75"
      role="dialog"
      aria-modal="true"
      aria-label="購物車"
    >
      <div className="fixed inset-0" onClick={closeCart} />

      <div className="relative z-10 w-full max-w-md bg-[#0B0B0B] border-l-2 border-[#FACC15] text-white flex flex-col h-full">
        <div className="px-5 py-4 bg-[#FACC15] text-black flex items-center justify-between border-b-2 border-black">
          <h2 className="text-lg font-black tracking-wide">我的購物車</h2>
          <button
            type="button"
            onClick={closeCart}
            aria-label="關閉購物車"
            className="w-8 h-8 rounded bg-black text-white font-bold flex items-center justify-center hover:bg-black/80 cursor-pointer"
          >
            ✕
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-5 space-y-4">
          {cartItems.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12">
              <div className="w-16 h-16 rounded-full bg-[#FACC15] text-black flex items-center justify-center text-2xl font-black mb-4">
                豆
              </div>
              <p className="text-base font-bold text-white">購物車目前空空的</p>
              <p className="text-sm text-white/70 mt-1">
                快到「尋找咖啡」挑選喜歡的咖啡豆吧！
              </p>
            </div>
          ) : (
            cartItems.map(({ coffee, quantity }) => (
              <div
                key={coffee.id}
                className="p-4 rounded-lg bg-[#161616] border border-[#FACC15]/50 flex flex-col gap-3"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <span className="inline-block px-2 py-0.5 text-xs font-black bg-[#FACC15] text-black rounded mb-1">
                      {coffee.roast}
                    </span>
                    <h3 className="font-bold text-white">{coffee.name}</h3>
                    <p className="text-xs text-white/70">
                      {coffee.weight} ・ NT$ {coffee.price}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => removeFromCart(coffee.id)}
                    className="text-xs text-white/70 hover:text-[#FACC15] font-bold cursor-pointer"
                  >
                    移除
                  </button>
                </div>

                <div className="flex items-center justify-between pt-2 border-t border-white/10">
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => updateQuantity(coffee.id, quantity - 1)}
                      aria-label="減少數量"
                      className="w-7 h-7 rounded bg-black border border-[#FACC15] text-white font-bold hover:bg-[#FACC15] hover:text-black transition-colors cursor-pointer"
                    >
                      -
                    </button>
                    <span className="w-8 text-center font-bold text-white">
                      {quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() => updateQuantity(coffee.id, quantity + 1)}
                      aria-label="增加數量"
                      className="w-7 h-7 rounded bg-black border border-[#FACC15] text-white font-bold hover:bg-[#FACC15] hover:text-black transition-colors cursor-pointer"
                    >
                      +
                    </button>
                  </div>

                  <p className="font-black text-[#FACC15]">
                    NT$ {coffee.price * quantity}
                  </p>
                </div>
              </div>
            ))
          )}
        </div>

        {cartItems.length > 0 && (
          <div className="p-5 bg-[#141414] border-t-2 border-[#FACC15] space-y-3">
            <div className="flex items-center justify-between text-base">
              <span className="text-white/80 font-bold">小計金額</span>
              <span className="text-2xl font-black text-[#FACC15]">
                NT$ {cartTotal}
              </span>
            </div>

            {!currentUser && (
              <p className="text-xs text-[#FACC15]">
                提示：送出訂單前將會引導您先登入會員帳號
              </p>
            )}

            <div className="flex gap-2">
              <button
                type="button"
                onClick={clearCart}
                className="px-4 py-3 rounded border border-white/40 text-white text-sm font-bold hover:bg-white hover:text-black transition-colors cursor-pointer"
              >
                清空
              </button>
              <button
                type="button"
                onClick={placeOrder}
                className="flex-1 py-3 rounded bg-[#FACC15] text-black font-black text-base hover:bg-[#FDE047] transition-colors cursor-pointer"
              >
                {currentUser ? "確認送出訂單" : "登入並送出訂單"}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
