import { useState } from "react";
import { useStore } from "../context/storeContext";
import type { CoffeeBean } from "../types/coffee";

// 每張商品插圖輪流使用不同配色，避免商品列表中的包裝圖看起來完全相同。
const artworkPalettes = [
  { background: "#282316", accent: "#E6BD62", bag: "#DCC794", bean: "#9B6338" },
  { background: "#1E2924", accent: "#A9C58A", bag: "#D6C9A6", bean: "#8D5933" },
  { background: "#2C211C", accent: "#D78A55", bag: "#C8A777", bean: "#713F2C" },
  { background: "#242332", accent: "#B7A6D9", bag: "#D9C7A4", bean: "#84553A" },
  { background: "#30221E", accent: "#DB8C6F", bag: "#D8C49B", bean: "#79482E" },
  { background: "#222A31", accent: "#87B7BE", bag: "#D7C8A7", bean: "#80563C" },
];

// 用 SVG 在瀏覽器繪製咖啡包裝示意圖，不需要另外下載圖片檔。
function CoffeeArtwork({
  coffee,
  index,
}: {
  coffee: CoffeeBean;
  index: number;
}) {
  const palette = artworkPalettes[index % artworkPalettes.length];

  return (
    <div
      className="aspect-[4/3] overflow-hidden"
      style={{ backgroundColor: palette.background }}
    >
      <svg
        viewBox="0 0 480 360"
        role="img"
        aria-label={`${coffee.name} 咖啡豆商品插圖`}
        className="h-full w-full transition-transform duration-500 group-hover:scale-105"
      >
        <circle cx="375" cy="85" r="72" fill={palette.accent} opacity=".12" />
        <circle cx="88" cy="284" r="90" fill={palette.accent} opacity=".08" />
        <path
          d="M111 124c19-27 55-28 70-5-5 34-39 53-69 38-8-8-8-22-1-33Z"
          fill={palette.bean}
          opacity=".62"
        />
        <path
          d="M139 122c-9 8-16 18-21 31"
          fill="none"
          stroke="#2B1B12"
          strokeWidth="4"
          strokeLinecap="round"
          opacity=".6"
        />
        <path
          d="M316 202c17-24 48-25 61-4-4 29-34 46-60 33-8-7-8-19-1-29Z"
          fill={palette.bean}
          opacity=".58"
        />
        <path
          d="M341 200c-8 7-14 16-18 27"
          fill="none"
          stroke="#2B1B12"
          strokeWidth="4"
          strokeLinecap="round"
          opacity=".6"
        />
        <ellipse
          cx="240"
          cy="304"
          rx="107"
          ry="17"
          fill="#000000"
          opacity=".3"
        />
        <path
          d="m174 77 132 0 15 202c-51 15-111 15-162 0l15-202Z"
          fill={palette.bag}
          stroke={palette.accent}
          strokeWidth="3"
          strokeLinejoin="round"
        />
        <path d="m174 77 132 0 3 28c-42 10-96 10-138 0l3-28Z" fill="#4A3828" />
        <path d="M186 121h108v4H186z" fill={palette.accent} opacity=".82" />
        <rect x="185" y="145" width="110" height="92" rx="3" fill="#17130F" />
        <text
          x="240"
          y="169"
          textAnchor="middle"
          fill={palette.accent}
          fontSize="10"
          fontWeight="700"
          letterSpacing="2"
        >
          BLACK &amp; GOLD
        </text>
        <text
          x="240"
          y="194"
          textAnchor="middle"
          fill="#FFFFFF"
          fontSize="13"
          fontWeight="700"
        >
          COFFEE BEANS
        </text>
        <path
          d="M220 209c8-12 25-12 33 0-3 14-17 22-31 15-4-3-5-10-2-15Z"
          fill={palette.accent}
        />
        <path
          d="M234 207c-4 4-7 9-9 14"
          fill="none"
          stroke="#17130F"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <text
          x="240"
          y="258"
          textAnchor="middle"
          fill="#35281C"
          fontSize="11"
          fontWeight="700"
          letterSpacing="1.5"
        >
          {coffee.roast.toUpperCase()}
        </text>
      </svg>
    </div>
  );
}

export default function CoffeeCard({
  coffee,
  index,
  special = false,
}: {
  coffee: CoffeeBean;
  index: number;
  special?: boolean;
}) {
  const { addToCart } = useStore();
  // 使用者在同一款咖啡豆的不同重量間切換時，價格會跟著規格更新。
  const [selectedVariantId, setSelectedVariantId] = useState(
    coffee.variants[0]?.id ?? "",
  );
  const selectedVariant =
    coffee.variants.find((variant) => variant.id === selectedVariantId) ??
    coffee.variants[0];
  if (!selectedVariant) return null;

  // 特惠商品採用原價九折；其他商品直接顯示原價。
  const salePrice = Math.round(selectedVariant.price * 0.9);

  return (
    <article className="group overflow-hidden rounded-lg border border-[#3B2418]/15 bg-[#F5F0E6] transition-colors hover:border-[#3B2418]/45">
      <div className="relative overflow-hidden">
        <CoffeeArtwork coffee={coffee} index={index} />
        <span className="absolute left-3 top-3 rounded bg-[#F5F0E6] px-2.5 py-1 text-[10px] font-black tracking-wide text-[#3B2418] sm:text-xs">
          {special ? "9 折優惠" : (coffee.badge ?? "新鮮上架")}
        </span>
      </div>

      <div className="p-3 sm:p-4">
        <div className="flex flex-wrap gap-1.5 text-[10px] font-bold sm:text-xs">
          <span className="rounded bg-[#3B2418]/5 px-2 py-1 text-[#3B2418]/75">
            {coffee.origin}
          </span>
          <span className="rounded bg-[#3B2418]/5 px-2 py-1 text-[#3B2418]">
            {coffee.roast}
          </span>
        </div>

        <h3 className="mt-3 min-h-10 text-sm font-black leading-5 text-[#3B2418] sm:text-base">
          {coffee.name}
        </h3>
        <p className="mt-1 truncate text-xs text-[#3B2418]/60">
          {coffee.notes.join("・")}
        </p>

        <p className="mt-2 line-clamp-2 min-h-8 text-xs leading-4 text-[#3B2418]/70">
          {coffee.description}
        </p>

        <div className="mt-3 flex items-center justify-between gap-2 text-[11px] text-[#3B2418]/60 sm:text-xs">
          <span>庫存 {coffee.stock} 件</span>
          <label className="flex items-center gap-1.5">
            <span>規格</span>
            <select
              value={selectedVariant.id}
              onChange={(event) => setSelectedVariantId(event.target.value)}
              aria-label={`選擇${coffee.name}規格`}
              className="rounded border border-[#3B2418]/20 bg-[#F5F0E6] px-1.5 py-1 text-[#3B2418]"
            >
              {coffee.variants.map((variant) => (
                <option key={variant.id} value={variant.id}>
                  {variant.weight}
                </option>
              ))}
            </select>
          </label>
        </div>

        <div className="mt-3 flex items-center justify-between gap-2">
          {special && (
            <span className="text-xs text-[#3B2418]/45 line-through">
              NT$ {selectedVariant.price}
            </span>
          )}
          <span className="text-sm font-black text-[#3B2418] sm:text-base">
            NT$ {special ? salePrice : selectedVariant.price}
          </span>
          {/* 點擊後呼叫全域購物車功能，讓 Navbar 數量也同步更新。 */}
          <button
            type="button"
            onClick={() =>
              addToCart(
                coffee,
                selectedVariant,
                special ? salePrice : selectedVariant.price,
              )
            }
            aria-label={`將${coffee.name}加入購物車`}
            className="shrink-0 rounded bg-[#3B2418] px-2.5 py-2 text-xs font-black text-white transition-colors hover:bg-[#3B2418]/85 sm:px-3"
          >
            加入
          </button>
        </div>
      </div>
    </article>
  );
}
