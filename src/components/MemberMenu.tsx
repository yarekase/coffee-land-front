/**
 * 會員選單元件，根據使用者登入狀態顯示不同的按鈕和選單。
 * - 若使用者未登入，顯示「登入」和「註冊」按鈕。
 * - 若使用者已登入，顯示使用者名稱按鈕，點擊後展開下拉選單，包含「會員資料」、「訂單紀錄」和「登出」選項。
 * - 點擊下拉選單外部或按下 Esc 鍵時，關閉下拉選單。
 */

import { useEffect, useRef, useState } from "react";
import { useStore } from "../context/storeContext";

export default function MemberMenu() {
  const { currentUser, openAuthModal, openMemberModal, logout } = useStore();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  // ref 指向下拉選單 DOM，用來判斷點擊是否發生在選單外。
  const dropdownRef = useRef<HTMLDivElement>(null);

  // 在選單開啟期間監聽外部點擊和 Esc，並在元件卸載時移除監聽器。
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setDropdownOpen(false);
      }
    }
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  if (!currentUser) {
    return (
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={() => openAuthModal("login")}
          className="px-3 py-1.5 sm:px-4 sm:py-2 rounded text-white text-sm font-bold hover:bg-[#F5F0E6]/10 transition-colors cursor-pointer"
        >
          登入
        </button>
        <button
          type="button"
          onClick={() => openAuthModal("register")}
          className="px-3 py-1.5 sm:px-4 sm:py-2 rounded bg-[#F5F0E6] text-[#3B2418] text-sm font-black hover:bg-[#F5F0E6]/90 transition-colors cursor-pointer"
        >
          註冊
        </button>
      </div>
    );
  }

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        type="button"
        onClick={() => setDropdownOpen((prev) => !prev)}
        aria-expanded={dropdownOpen}
        aria-haspopup="menu"
        className="flex items-center gap-1.5 px-3 py-2 rounded bg-[#F5F0E6] text-[#3B2418] font-bold text-sm hover:bg-[#F5F0E6]/90 transition-colors cursor-pointer max-w-[160px]"
      >
        <span className="truncate">{currentUser.name}</span>
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className={`w-4 h-4 shrink-0 transition-transform ${
            dropdownOpen ? "rotate-180" : ""
          }`}
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2.5}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M19 9l-7 7-7-7"
          />
        </svg>
      </button>

      {dropdownOpen && (
        <div
          role="menu"
          className="absolute right-0 mt-2 w-48 rounded-md bg-[#F5F0E6] border border-[#3B2418]/20 text-[#3B2418] shadow-xl py-1 overflow-hidden"
        >
          <div className="px-4 py-2 border-b border-[#3B2418]/15">
            <p className="text-xs text-[#3B2418]/65 font-bold">已登入會員</p>
            <p className="text-sm font-bold text-[#3B2418] truncate">
              {currentUser.name}
            </p>
          </div>
          <button
            type="button"
            role="menuitem"
            onClick={() => {
              setDropdownOpen(false);
              openMemberModal("profile");
            }}
            className="w-full text-left px-4 py-2.5 text-sm text-[#3B2418] hover:bg-[#3B2418]/5 font-medium transition-colors cursor-pointer"
          >
            會員資料
          </button>
          <button
            type="button"
            role="menuitem"
            onClick={() => {
              setDropdownOpen(false);
              openMemberModal("orders");
            }}
            className="w-full text-left px-4 py-2.5 text-sm text-[#3B2418] hover:bg-[#3B2418]/5 font-medium transition-colors cursor-pointer"
          >
            訂單紀錄
          </button>
          <div className="border-t border-[#3B2418]/15 my-1" />
          <button
            type="button"
            role="menuitem"
            onClick={() => {
              setDropdownOpen(false);
              logout();
            }}
            className="w-full text-left px-4 py-2.5 text-sm text-[#3B2418] hover:bg-[#3B2418]/5 font-bold transition-colors cursor-pointer"
          >
            登出
          </button>
        </div>
      )}
    </div>
  );
}
