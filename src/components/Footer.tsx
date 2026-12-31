import { Link } from "react-router-dom";

// 共用頁尾：提供品牌簡介、主要頁面連結和版權年份。
export default function Footer() {
  return (
    <footer className="bg-[#F5F0E6] border-t border-[#3B2418]/15 text-[#3B2418]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="text-center sm:text-left">
          <p className="text-lg font-black tracking-wider">
            黑金咖啡 BLACK &amp; GOLD
          </p>
          <p className="text-sm text-[#3B2418]/75 mt-1">
            專注單品與配方烘焙的咖啡豆專賣平台
          </p>
        </div>

        <div className="flex items-center gap-6 text-sm font-bold">
          <Link to="/story" className="hover:opacity-70 transition-opacity">
            咖啡故事
          </Link>
          <Link to="/coffees" className="hover:opacity-70 transition-opacity">
            尋找咖啡
          </Link>
        </div>

        <p className="text-xs text-[#3B2418]/60">
          &copy; {new Date().getFullYear()} 黑金咖啡 BLACK &amp; GOLD
        </p>
      </div>
    </footer>
  );
}
