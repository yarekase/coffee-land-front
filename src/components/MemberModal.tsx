import { useStore } from "../context/storeContext";

// 顯示目前會員的個人資料，或只屬於該會員的訂單清單。
export default function MemberModal() {
  const {
    currentUser,
    memberModalTab,
    openMemberModal,
    closeMemberModal,
    orders,
    logout,
  } = useStore();

  // 關閉視窗或沒有登入會員時，不 render 會員中心。
  if (!memberModalTab || !currentUser) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 px-4"
      role="dialog"
      aria-modal="true"
      aria-label="會員中心"
    >
      <div className="fixed inset-0" onClick={closeMemberModal} />

      <div className="relative z-10 w-full max-w-lg rounded-lg bg-[#F5F0E6] border border-[#3B2418]/20 text-[#3B2418] overflow-hidden shadow-2xl">
        <div className="bg-[#F5F0E6] text-[#3B2418] px-5 py-4 flex items-center justify-between">
          <h2 className="text-lg font-black">會員中心 — {currentUser.name}</h2>
          <button
            type="button"
            onClick={closeMemberModal}
            aria-label="關閉視窗"
            className="w-8 h-8 rounded bg-[#3B2418] text-white font-bold flex items-center justify-center hover:bg-[#3B2418]/85 cursor-pointer"
          >
            ✕
          </button>
        </div>

        <div className="grid grid-cols-2 border-y border-[#3B2418]/15 bg-[#F5F0E6]">
          <button
            type="button"
            onClick={() => openMemberModal("profile")}
            className={`py-3 text-sm font-bold transition-colors cursor-pointer ${
              memberModalTab === "profile"
                ? "bg-[#3B2418] text-white"
                : "text-[#3B2418]/65 hover:text-[#3B2418]"
            }`}
          >
            會員資料
          </button>
          <button
            type="button"
            onClick={() => openMemberModal("orders")}
            className={`py-3 text-sm font-bold transition-colors cursor-pointer ${
              memberModalTab === "orders"
                ? "bg-[#3B2418] text-white"
                : "text-[#3B2418]/65 hover:text-[#3B2418]"
            }`}
          >
            訂單紀錄 ({orders.length})
          </button>
        </div>

        <div className="p-6 max-h-[65vh] overflow-y-auto">
          {/* 根據目前頁籤切換會員資料與訂單紀錄內容。 */}
          {memberModalTab === "profile" ? (
            <div className="space-y-4">
              <div className="p-4 rounded bg-[#F5F0E6] border border-[#3B2418]/15 space-y-2">
                <div>
                  <span className="text-xs font-bold text-[#3B2418]/65">會員名稱</span>
                  <p className="text-base font-bold text-[#3B2418]">{currentUser.name}</p>
                </div>
                <div>
                  <span className="text-xs font-bold text-[#3B2418]/65">電子信箱</span>
                  <p className="text-base font-bold text-[#3B2418]">{currentUser.email}</p>
                </div>
              </div>

              <button
                type="button"
                onClick={logout}
                className="w-full py-2.5 rounded bg-[#3B2418] text-white font-bold hover:bg-[#3B2418]/85 transition-colors cursor-pointer"
              >
                登出帳號
              </button>
            </div>
          ) : orders.length === 0 ? (
            <div className="text-center py-8">
              <p className="text-[#3B2418] font-bold">目前尚無訂單紀錄</p>
              <p className="text-sm text-[#3B2418]/65 mt-1">
                挑選喜歡的咖啡豆並送出訂單後，紀錄會顯示在這裡。
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {orders.map((order) => (
                <div
                  key={order.id}
                  className="p-4 rounded bg-[#F5F0E6] border border-[#3B2418]/15 space-y-2"
                >
                  <div className="flex items-center justify-between border-b border-[#3B2418]/15 pb-2">
                    <span className="font-black text-[#3B2418]">{order.id}</span>
                    <span className="text-xs text-[#3B2418]/65">{order.createdAt}</span>
                  </div>
                  <ul className="space-y-1 text-sm text-[#3B2418]">
                    {order.items.map((item) => (
                      <li
                        key={item.coffee.id}
                        className="flex items-center justify-between"
                      >
                        <span>
                          {item.coffee.name} × {item.quantity}
                        </span>
                        <span>NT$ {item.coffee.price * item.quantity}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="pt-2 border-t border-[#3B2418]/15 flex items-center justify-between font-black">
                    <span className="text-[#3B2418]">訂單總計</span>
                    <span className="text-[#3B2418]">NT$ {order.totalPrice}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
