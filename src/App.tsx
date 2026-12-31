import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import AuthModal from "./components/AuthModal";
import CoffeeCard from "./components/CoffeeCard";
import CartPage from "./components/CartPage";
import CheckoutPage from "./components/CheckoutPage";
import Footer from "./components/Footer";
import MemberModal from "./components/MemberModal";
import Navbar from "./components/Navbar";
import AllCoffeesPage from "./components/AllCoffeesPage";
import { StoreProvider } from "./context/StoreProvider";
import { useStore } from "./context/storeContext";
import { COFFEE_BEANS } from "./data/coffees";

// 首頁只顯示部分商品：最新商品取清單開頭六筆，特惠商品取最後六筆。
const latestCoffees = COFFEE_BEANS.slice(0, 6);
const specialCoffees = COFFEE_BEANS.slice(-6);

// 重用同一個商品區塊，讓首頁的最新商品與特惠商品維持一致的排版。
function CoffeeSection({
  eyebrow,
  title,
  description,
  coffees,
  special = false,
}: {
  eyebrow: string;
  title: string;
  description: string;
  coffees: typeof COFFEE_BEANS;
  special?: boolean;
}) {
  return (
    <section className="py-10 sm:py-14">
      <div className="mb-6 flex flex-col gap-2 sm:mb-8 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-black tracking-[0.28em] text-[#3B2418]/60">
            {eyebrow}
          </p>
          <h2 className="mt-2 text-2xl font-black text-[#3B2418] sm:text-3xl">
            {title}
          </h2>
        </div>
        <p className="max-w-xl text-sm leading-6 text-[#3B2418]/70">
          {description}
        </p>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3">
        {coffees.map((coffee, index) => (
          <CoffeeCard
            key={coffee.id}
            coffee={coffee}
            index={index}
            special={special}
          />
        ))}
      </div>
    </section>
  );
}

function HomePage() {
  const { toastMessage } = useStore();

  return (
    <div className="min-h-screen bg-[#F5F0E6] text-[#3B2418]">
      <Navbar />

      <main className="mx-auto max-w-6xl px-4 pb-12 pt-32 sm:px-6 sm:pb-16 sm:pt-24">
        <div className="mb-3 flex items-center gap-2 text-xs font-bold tracking-[0.2em] text-[#3B2418]/70">
          <span className="h-px w-8 bg-[#3B2418]/70" />
          BLACK &amp; GOLD COFFEE
        </div>
        <h1 className="max-w-3xl text-3xl font-black leading-tight text-[#3B2418] sm:text-5xl">
          把日常的每一杯，
          <span className="text-[#3B2418]">留給好咖啡。</span>
        </h1>
        <p className="mt-4 max-w-2xl text-sm leading-7 text-[#3B2418]/80 sm:text-base">
          從世界各地挑選風味鮮明的咖啡豆，找到今天最想喝的那一杯。
        </p>

        <div className="mt-4 divide-y divide-[#3B2418]/15">
          <CoffeeSection
            eyebrow="FRESHLY ROASTED"
            title="最新商品"
            description="新鮮上架的風味選擇，探索每一款咖啡豆的產地與香氣。"
            coffees={latestCoffees}
          />
          <CoffeeSection
            eyebrow="SPECIAL OFFERS"
            title="特惠商品"
            description="本區為示範優惠，精選咖啡豆享 9 折，加入購物車即可開始選購。"
            coffees={specialCoffees}
            special
          />
        </div>
      </main>

      <Footer />
      <AuthModal />
      <MemberModal />

      {/* 加入購物車等操作成功後，顯示短暫的全站提示訊息。 */}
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

export default function App() {
  return (
    // BrowserRouter 負責網址切換；StoreProvider 讓各頁共用購物車與會員狀態。
    <BrowserRouter>
      <StoreProvider>
        {/* 每個 Route 將網址對應到要顯示的頁面；未知網址回到首頁。 */}
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/story" element={<HomePage />} />
          <Route path="/coffees" element={<AllCoffeesPage />} />
          <Route path="/cart" element={<CartPage />} />
          <Route path="/checkout" element={<CheckoutPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </StoreProvider>
    </BrowserRouter>
  );
}
