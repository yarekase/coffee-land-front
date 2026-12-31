import { useMemo, useState } from "react";
import { COFFEE_BEANS } from "../data/coffees";
import CoffeeCard from "./CoffeeCard";
import AuthModal from "./AuthModal";
import MemberModal from "./MemberModal";
import Footer from "./Footer";
import Navbar from "./Navbar";
import { useStore } from "../context/storeContext";

// 依照商品 ID 建立篩選集合，調整分類時不必修改商品資料本身。
const handbrewIds = new Set([
  "ethiopia-yirgacheffe",
  "colombia-huila",
  "guatemala-antigua",
  "costa-rica-tarrazu",
  "kenya-nyeri",
  "brazil-cerrado",
]);

const fruitIds = new Set([
  "ethiopia-yirgacheffe",
  "colombia-huila",
  "kenya-nyeri",
  "costa-rica-tarrazu",
]);

const filters = {
  用途: [
    { label: "手沖用豆", value: "handbrew" },
    { label: "加奶用豆", value: "espresso" },
  ],
  產地: [
    { label: "非洲產區", value: "africa" },
    { label: "美洲產區", value: "americas" },
  ],
  分類: [
    { label: "花果香調", value: "fruit" },
    { label: "醇厚烘焙", value: "rich" },
  ],
} as const;

// 商品列表頁：提供分類篩選，並把商品卡片交給共用的 CoffeeCard 元件顯示。
export default function AllCoffeesPage() {
  // activeFilter 是目前選中的條件；expandedGroups 記錄哪些篩選群組已展開。
  const [activeFilter, setActiveFilter] = useState("all");
  const [expandedGroups, setExpandedGroups] = useState<string[]>([]);
  const { toastMessage } = useStore();

  // 展開或收合單一篩選群組，不影響其他群組的開啟狀態。
  const toggleGroup = (groupName: string) => {
    setExpandedGroups((current) =>
      current.includes(groupName)
        ? current.filter((name) => name !== groupName)
        : [...current, groupName],
    );
  };

  // 只有篩選條件改變時才重新挑選商品，避免每次畫面更新都重算。
  const filteredCoffees = useMemo(() => {
    if (activeFilter === "all") return COFFEE_BEANS;
    if (activeFilter === "handbrew")
      return COFFEE_BEANS.filter((coffee) => handbrewIds.has(coffee.id));
    if (activeFilter === "espresso")
      return COFFEE_BEANS.filter((coffee) => !handbrewIds.has(coffee.id));
    if (activeFilter === "africa")
      return COFFEE_BEANS.filter((coffee) =>
        ["衣索比亞", "肯亞"].some((origin) => coffee.origin.includes(origin)),
      );
    if (activeFilter === "americas")
      return COFFEE_BEANS.filter(
        (coffee) =>
          !["衣索比亞", "肯亞", "印尼"].some((origin) =>
            coffee.origin.includes(origin),
          ),
      );
    if (activeFilter === "fruit")
      return COFFEE_BEANS.filter((coffee) => fruitIds.has(coffee.id));
    if (activeFilter === "rich")
      return COFFEE_BEANS.filter((coffee) => !fruitIds.has(coffee.id));
    return COFFEE_BEANS;
  }, [activeFilter]);

  // 將內部篩選值轉換成畫面上給使用者看的分類名稱。
  const activeLabel =
    activeFilter === "all"
      ? "所有咖啡"
      : (Object.values(filters)
          .flat()
          .find((item) => item.value === activeFilter)?.label ?? "所有咖啡");

  return (
    <div className="min-h-screen bg-[#F5F0E6] text-[#3B2418]">
      <Navbar />

      <main className="mx-auto max-w-7xl px-4 pb-16 pt-32 sm:px-6 lg:pt-24">
        <div className="mb-8">
          <p className="text-xs font-black tracking-[0.28em] text-[#3B2418]/65">
            COFFEE COLLECTION
          </p>
          <h1 className="mt-2 text-3xl font-black sm:text-4xl">尋找咖啡</h1>
        </div>

        <div className="flex flex-col gap-6 lg:flex-row">
          <aside className="shrink-0 lg:w-56">
            <div className="sticky top-24 overflow-hidden rounded-lg border border-[#3B2418]/20 bg-[#F5F0E6]">
              <button
                type="button"
                onClick={() => setActiveFilter("all")}
                className={`w-full border-b border-[#3B2418]/15 px-5 py-4 text-left text-sm font-black transition-colors ${activeFilter === "all" ? "bg-[#3B2418] text-white" : "hover:bg-[#3B2418]/5"}`}
              >
                所有咖啡
              </button>

              {Object.entries(filters).map(([groupName, items]) => {
                const isExpanded = expandedGroups.includes(groupName);

                return (
                  <div
                    key={groupName}
                    className="border-b border-[#3B2418]/15 last:border-b-0"
                  >
                    <button
                      type="button"
                      onClick={() => toggleGroup(groupName)}
                      aria-expanded={isExpanded}
                      className="flex w-full items-center justify-between px-5 py-4 text-left text-sm font-black text-[#3B2418] transition-colors hover:bg-[#3B2418]/5"
                    >
                      <span>{groupName}</span>
                      <svg
                        aria-hidden="true"
                        viewBox="0 0 20 20"
                        fill="none"
                        className={`h-4 w-4 transition-transform ${isExpanded ? "rotate-180" : ""}`}
                      >
                        <path
                          d="M5 7.5l5 5 5-5"
                          stroke="currentColor"
                          strokeWidth="1.8"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </button>

                    {isExpanded && (
                      <div className="space-y-1 px-3 pb-3">
                        {items.map((item) => (
                          <button
                            key={item.value}
                            type="button"
                            onClick={() => setActiveFilter(item.value)}
                            className={`w-full rounded px-3 py-2.5 text-left text-sm transition-colors ${activeFilter === item.value ? "bg-[#3B2418] text-white" : "text-[#3B2418]/75 hover:bg-[#3B2418]/5 hover:text-[#3B2418]"}`}
                          >
                            {item.label}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </aside>

          <section className="min-w-0 flex-1">
            <div className="mb-5 flex items-end justify-between border-b border-[#3B2418]/15 pb-4">
              <div>
                <p className="text-xs font-bold text-[#3B2418]/55">目前分類</p>
                <h2 className="mt-1 text-xl font-black text-[#3B2418]">
                  {activeLabel}
                </h2>
              </div>
              <p className="text-sm text-[#3B2418]/60">
                共 {filteredCoffees.length} 款
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
              {filteredCoffees.map((coffee, index) => (
                <CoffeeCard key={coffee.id} coffee={coffee} index={index} />
              ))}
            </div>
          </section>
        </div>
      </main>

      {/* 會員彈窗與購物車提示由全域 Store 狀態控制。 */}
      <Footer />
      <AuthModal />
      <MemberModal />

      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 left-1/2 z-60 -translate-x-1/2 rounded-md bg-[#3B2418] px-5 py-3 text-sm font-bold text-white shadow-xl"
        >
          {toastMessage}
        </div>
      )}
    </div>
  );
}
