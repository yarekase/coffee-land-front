import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-[#0B0B0B] border-t-2 border-[#FACC15] text-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="text-center sm:text-left">
          <p className="text-lg font-black tracking-wider text-[#FACC15]">
            黑金咖啡 BLACK &amp; GOLD
          </p>
          <p className="text-sm text-white/80 mt-1">
            專注單品與配方烘焙的咖啡豆專賣平台
          </p>
        </div>

        <div className="flex items-center gap-6 text-sm font-bold">
          <Link to="/story" className="text-white hover:text-[#FACC15] transition-colors">
            咖啡故事
          </Link>
          <Link to="/coffees" className="text-white hover:text-[#FACC15] transition-colors">
            尋找咖啡
          </Link>
        </div>

        <p className="text-xs text-white/60">
          &copy; {new Date().getFullYear()} 黑金咖啡 BLACK &amp; GOLD
        </p>
      </div>
    </footer>
  );
}
