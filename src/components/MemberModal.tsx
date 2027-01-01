import { Fragment, useState } from "react";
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
        <label htmlFor="member-name" className="mb-1.5 block text-sm font-bold">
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
  // 記住哪些訂單已展開詳細資料，讓每筆訂單可以各自收合。
  const [expandedOrderIds, setExpandedOrderIds] = useState<Set<string>>(
    () => new Set(),
  );

  // 關閉視窗或沒有登入會員時，不 render 會員中心。
  if (!memberModalTab || !currentUser) return null;

  function toggleOrderDetails(orderId: string) {
    setExpandedOrderIds((current) => {
      const next = new Set(current);
      if (next.has(orderId)) next.delete(orderId);
      else next.add(orderId);
      return next;
    });
  }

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
            <div className="overflow-x-auto rounded-lg border border-[#3B2418]/15">
              <table className="w-full min-w-[760px] text-left text-sm">
                <thead className="bg-[#3B2418]/5">
                  <tr>
                    <th scope="col" className="px-4 py-3 font-black">
                      訂單編號
                    </th>
                    <th scope="col" className="px-4 py-3 font-black">
                      訂單日期
                    </th>
                    <th scope="col" className="px-4 py-3 font-black">
                      總計
                    </th>
                    <th scope="col" className="px-4 py-3 font-black">
                      訂單狀態
                    </th>
                    <th scope="col" className="px-4 py-3 font-black">
                      詳細資料
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {orders.map((order) => {
                    const isExpanded = expandedOrderIds.has(order.id);
                    const status = order.status ?? "已付款";
                    const statusClass = {
                      已取消: "bg-red-100 text-red-800",
                      已付款: "bg-blue-100 text-blue-800",
                      已完成: "bg-green-100 text-green-800",
                    }[status];

                    return (
                      <Fragment key={order.id}>
                        <tr className="border-t border-[#3B2418]/10">
                          <td className="px-4 py-3 font-bold">{order.id}</td>
                          <td className="px-4 py-3">{order.createdAt}</td>
                          <td className="px-4 py-3 font-bold">
                            NT$ {order.totalPrice}
                          </td>
                          <td className="px-4 py-3">
                            <span
                              className={`inline-flex rounded-full px-2.5 py-1 text-xs font-bold ${statusClass}`}
                            >
                              {status}
                            </span>
                          </td>
                          <td className="px-4 py-3">
                            <button
                              type="button"
                              onClick={() => toggleOrderDetails(order.id)}
                              aria-expanded={isExpanded}
                              aria-controls={`order-details-${order.id}`}
                              className="font-bold text-[#3B2418] underline underline-offset-4 hover:opacity-70"
                            >
                              {isExpanded ? "收起" : "查看"}
                            </button>
                          </td>
                        </tr>
                        {isExpanded && (
                          <tr className="border-t border-[#3B2418]/10 bg-[#3B2418]/[0.03]">
                            <td
                              id={`order-details-${order.id}`}
                              colSpan={5}
                              className="px-4 py-5"
                            >
                              <div className="grid gap-6 md:grid-cols-2">
                                <h3 className="font-black md:col-span-2">
                                  商品明細
                                </h3>
                                <ul className="space-y-3 md:col-span-2">
                                  {order.items.map((item) => (
                                    <li
                                      key={item.coffee.id}
                                      className="grid gap-1 border-b border-[#3B2418]/10 pb-3 sm:grid-cols-[minmax(0,1fr)_64px_auto_auto_minmax(0,1fr)] sm:items-center sm:gap-4"
                                    >
                                      <span className="font-bold">
                                        {item.coffee.name}
                                      </span>
                                      <span className="text-[#3B2418]/70">
                                        {item.coffee.weight}
                                      </span>
                                      <span className="sm:text-right">
                                        NT$ {item.coffee.price}
                                      </span>
                                      <span className="sm:text-right">
                                        x {item.quantity}
                                      </span>
                                      <span className="sm:text-right">
                                        NT${" "}
                                        {(
                                          item.coffee.price * item.quantity
                                        ).toLocaleString("zh-TW")}
                                      </span>
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            </td>
                          </tr>
                        )}
                      </Fragment>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
