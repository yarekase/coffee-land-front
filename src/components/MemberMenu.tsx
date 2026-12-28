import { useEffect, useRef, useState } from "react";
import { useStore } from "../context/storeContext";

export default function MemberMenu() {
  const { currentUser, openAuthModal, openMemberModal, logout } = useStore();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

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
          className="px-3 py-1.5 sm:px-4 sm:py-2 rounded border border-white text-white text-sm font-bold hover:bg-white hover:text-black transition-colors cursor-pointer"
        >
          登入
        </button>
        <button
          type="button"
          onClick={() => openAuthModal("register")}
          className="px-3 py-1.5 sm:px-4 sm:py-2 rounded bg-[#FACC15] text-black text-sm font-black hover:bg-[#FDE047] transition-colors cursor-pointer"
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
        className="flex items-center gap-1.5 px-3 py-2 rounded bg-[#FACC15] text-black font-bold text-sm hover:bg-[#FDE047] transition-colors cursor-pointer max-w-[160px]"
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
          <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {dropdownOpen && (
        <div
          role="menu"
          className="absolute right-0 mt-2 w-48 rounded-md bg-[#111111] border-2 border-[#FACC15] shadow-xl py-1 overflow-hidden"
        >
          <div className="px-4 py-2 border-b border-white/15 bg-[#FACC15]/10">
            <p className="text-xs text-[#FACC15] font-bold">已登入會員</p>
            <p className="text-sm font-bold text-white truncate">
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
            className="w-full text-left px-4 py-2.5 text-sm text-white hover:bg-[#FACC15] hover:text-black font-medium transition-colors cursor-pointer"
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
            className="w-full text-left px-4 py-2.5 text-sm text-white hover:bg-[#FACC15] hover:text-black font-medium transition-colors cursor-pointer"
          >
            訂單紀錄
          </button>
          <div className="border-t border-white/15 my-1" />
          <button
            type="button"
            role="menuitem"
            onClick={() => {
              setDropdownOpen(false);
              logout();
            }}
            className="w-full text-left px-4 py-2.5 text-sm text-[#FACC15] hover:bg-[#FACC15] hover:text-black font-bold transition-colors cursor-pointer"
          >
            登出
          </button>
        </div>
      )}
    </div>
  );
}
