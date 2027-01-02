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
  badgeLabel,
}: {
  coffee: CoffeeBean;
  index: number;
  badgeLabel?: string;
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

  // 每種重量都使用自己的折扣百分比，折扣後金額四捨五入為整數。
  const hasDiscount = coffee.variants.some(
    (variant) => variant.discountPercent !== 100,
  );
  const salePrice = Math.round(
    (selectedVariant.price * selectedVariant.discountPercent) / 100,
  );

  return (
    <article className="group overflow-hidden rounded-lg border border-[#3B2418]/15 bg-[#F5F0E6] transition-colors hover:border-[#3B2418]/45">
      <div className="relative overflow-hidden">
        <CoffeeArtwork coffee={coffee} index={index} />
        <span className="absolute left-3 top-3 rounded bg-[#F5F0E6] px-2.5 py-1 text-[10px] font-black tracking-wide text-[#3B2418] sm:text-xs">
          {badgeLabel ??
            (hasDiscount ? "現正優惠" : (coffee.badge ?? "新鮮上架"))}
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
        <div className="mt-3 min-h-[240px]">
          <table className="w-full table-fixed text-left text-[10px] sm:text-xs">
            <thead className="border-b border-[#3B2418]/20 text-[#3B2418]/60">
              <tr>
                <th scope="col" className="w-[36%] py-2 font-bold">規格</th>
                <th scope="col" className="w-[38%] py-2 font-bold">價格</th>
                <th scope="col" className="w-[26%] py-2 text-right font-bold">庫存</th>
              </tr>
            </thead>
            <tbody>
              {coffee.variants.map((variant) => {
                const variantPrice = Math.round(
                  (variant.price * variant.discountPercent) / 100,
                );
                const variantIsDiscounted = variant.discountPercent !== 100;
                const isSelected = variant.id === selectedVariant.id;

                return (
                  <tr
                    key={variant.id}
                    className={`border-b border-[#3B2418]/10 last:border-0 ${
                      isSelected ? "bg-[#3B2418]/5" : ""
                    }`}
                  >
                    <td className="py-2">
                      <label className="flex cursor-pointer items-center gap-1">
                        <input
                          type="radio"
                          name={`variant-${coffee.id}-${index}`}
                          value={variant.id}
                          checked={isSelected}
                          onChange={() => setSelectedVariantId(variant.id)}
                          aria-label={`選擇${coffee.name}${variant.weight}`}
                          className="h-3 w-3 shrink-0 accent-[#3B2418]"
                        />
                        <span>{variant.weight}</span>
                      </label>
                    </td>
                    <td className="py-2">
                      <span className="block whitespace-nowrap font-bold text-[#3B2418]">
                        NT$ {variantPrice}
                      </span>
                      {variantIsDiscounted && (
                        <span className="block whitespace-nowrap text-[9px] text-[#3B2418]/45 line-through">
                          NT$ {variant.price}
                        </span>
                      )}
                    </td>
                    <td className="py-2 text-right text-[#3B2418]/70">
                      {coffee.stock} 件
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <div className="mt-3">
          {/* 點擊後呼叫全域購物車功能，讓 Navbar 數量也同步更新。 */}
          <button
            type="button"
            onClick={() =>
              addToCart(
                coffee,
                selectedVariant,
                salePrice,
              )
            }
            aria-label={`將${coffee.name}（${selectedVariant.weight}）加入購物車`}
            className="w-full rounded bg-[#3B2418] px-3 py-2 text-xs font-black text-white transition-colors hover:bg-[#3B2418]/85"
          >
            加入購物車（{selectedVariant.weight}）
          </button>
        </div>
      </div>
    </article>
  );
}
