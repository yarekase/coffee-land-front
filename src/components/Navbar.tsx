import { Link, NavLink } from "react-router-dom";
import { useStore } from "../context/storeContext";
import MemberMenu from "./MemberMenu";

export default function Navbar() {
  const { cartCount, openCart } = useStore();

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    [
      "px-4 py-2 text-sm sm:text-base font-bold tracking-wide rounded transition-colors whitespace-nowrap",
      isActive
        ? "bg-[#FACC15] text-black"
        : "text-white hover:bg-white/10 hover:text-[#FACC15]",
    ].join(" ");

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-[#0B0B0B] border-b-2 border-[#FACC15]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-2">
        {/* 左邊：網站名稱 */}
        <Link
          to="/story"
          className="flex items-center gap-2.5 shrink-0 group focus:outline-none"
        >
          <span className="w-8 h-8 rounded bg-[#FACC15] text-black flex items-center justify-center font-black text-base tracking-tighter group-hover:bg-white transition-colors">
            豆
          </span>
          <div className="leading-tight">
            <span className="block text-base sm:text-lg font-black text-white tracking-wider group-hover:text-[#FACC15] transition-colors">
              黑金咖啡
            </span>
            <span className="hidden md:block text-[10px] font-bold tracking-[0.2em] text-[#FACC15]">
              BLACK &amp; GOLD
            </span>
          </div>
        </Link>

        {/* 中間：兩個分頁（咖啡故事、尋找咖啡） */}
        <nav
          aria-label="主導覽頁籤"
          className="hidden sm:flex items-center gap-2 bg-[#161616] p-1 rounded-md border border-[#FACC15]/40"
        >
          <NavLink to="/story" className={navLinkClass}>
            咖啡故事
          </NavLink>
          <NavLink to="/coffees" className={navLinkClass}>
            尋找咖啡
          </NavLink>
        </nav>

        {/* 右邊：購物車符號、登入、註冊（或會員名稱下拉選單） */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <button
            type="button"
            onClick={openCart}
            aria-label="開啟購物車"
            className="relative p-2 rounded border border-[#FACC15]/60 text-white hover:bg-[#FACC15] hover:text-black transition-colors cursor-pointer"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="w-5 h-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2.2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
              />
            </svg>
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-2 min-w-5 h-5 px-1 rounded-full bg-[#FACC15] text-black text-xs font-black flex items-center justify-center border border-black">
                {cartCount}
              </span>
            )}
          </button>

          <MemberMenu />
        </div>
      </div>

      {/* 手機版頁籤列 */}
      <nav
        aria-label="手機版導覽頁籤"
        className="sm:hidden flex items-center justify-center gap-2 px-4 py-2 bg-[#141414] border-t border-white/15"
      >
        <NavLink to="/story" className={navLinkClass}>
          咖啡故事
        </NavLink>
        <NavLink to="/coffees" className={navLinkClass}>
          尋找咖啡
        </NavLink>
      </nav>
    </header>
  );
}
