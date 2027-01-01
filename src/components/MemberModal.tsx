import { useState } from "react";
import type { FormEvent } from "react";
import { useStore } from "../context/storeContext";
import type { MemberUser } from "../types/coffee";

function MemberProfileForm({ user }: { user: MemberUser }) {
  const { updateMemberProfile } = useStore();
  // 將目前會員資料複製成表單草稿，尚未按保存前不會改動正式會員資料。
  const [name, setName] = useState(user.name);
  const [phone, setPhone] = useState(user.phone ?? "");
  const [address, setAddress] = useState(user.address ?? "");
  const [errorMessage, setErrorMessage] = useState("");

  // 只要任一可編輯欄位和會員原資料不同，就啟用保存按鈕。
  const hasChanges =
    name !== user.name ||
    phone !== (user.phone ?? "") ||
    address !== (user.address ?? "");

  function handleSave(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setErrorMessage("");

    const result = updateMemberProfile({ name, phone, address });
    if (!result.ok) {
      setErrorMessage(result.message);
      return;
    }

    // Store 會去除欄位前後空白；同步更新草稿，保存後按鈕恢復未啟用狀態。
    setName(name.trim());
    setPhone(phone.trim());
    setAddress(address.trim());
  }

  return (
    <form onSubmit={handleSave} className="space-y-5">
      <div>
        <label
          htmlFor="member-name"
          className="mb-1.5 block text-sm font-bold"
        >
          姓名
        </label>
        <input
          id="member-name"
          type="text"
          autoComplete="name"
          required
          value={name}
          onChange={(event) => setName(event.target.value)}
          className="w-full rounded border border-[#3B2418]/25 bg-[#F5F0E6] px-3.5 py-3 text-[#3B2418] focus:border-[#3B2418] focus:outline-none"
        />
      </div>

      <div>
        <label
          htmlFor="member-email"
          className="mb-1.5 block text-sm font-bold"
        >
          電子信箱
        </label>
        <input
          id="member-email"
          type="email"
          readOnly
          value={user.email}
          className="w-full cursor-not-allowed rounded border border-[#3B2418]/15 bg-[#3B2418]/5 px-3.5 py-3 text-[#3B2418]/70"
        />
      </div>

      <div>
        <label
          htmlFor="member-phone"
          className="mb-1.5 block text-sm font-bold"
        >
          手機號碼
        </label>
        <input
          id="member-phone"
          type="tel"
          autoComplete="tel"
          value={phone}
          onChange={(event) => setPhone(event.target.value)}
          className="w-full rounded border border-[#3B2418]/25 bg-[#F5F0E6] px-3.5 py-3 text-[#3B2418] focus:border-[#3B2418] focus:outline-none"
        />
      </div>

      <div>
        <label
          htmlFor="member-address"
          className="mb-1.5 block text-sm font-bold"
        >
          地址
        </label>
        <input
          id="member-address"
          type="text"
          autoComplete="street-address"
          value={address}
          onChange={(event) => setAddress(event.target.value)}
          className="w-full rounded border border-[#3B2418]/25 bg-[#F5F0E6] px-3.5 py-3 text-[#3B2418] focus:border-[#3B2418] focus:outline-none"
        />
      </div>

      {errorMessage && (
        <p role="alert" className="text-sm font-bold text-red-700">
          {errorMessage}
        </p>
      )}

      <button
        type="submit"
        disabled={!hasChanges}
        className="w-full rounded bg-[#3B2418] px-5 py-3 font-black text-white transition-colors hover:bg-[#3B2418]/85 disabled:cursor-not-allowed disabled:bg-[#3B2418]/30"
      >
        保存資料
      </button>
    </form>
  );
}

// 顯示目前會員的個人資料，或只屬於該會員的訂單清單。
export default function MemberModal() {
  const {
    currentUser,
    memberModalTab,
    openMemberModal,
    closeMemberModal,
    orders,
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

      <div className="relative z-10 flex h-[90vh] max-h-[95vh] w-full max-w-5xl flex-col overflow-hidden rounded-lg border border-[#3B2418]/20 bg-[#F5F0E6] text-[#3B2418] shadow-2xl">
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

        <div className="min-h-0 flex-1 overflow-y-auto p-6 sm:p-8">
          {/* 根據目前頁籤切換會員資料與訂單紀錄內容。 */}
          {memberModalTab === "profile" ? (
            <MemberProfileForm key={currentUser.id} user={currentUser} />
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
