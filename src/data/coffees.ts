import type { CoffeeBean } from "../types/coffee";

// 每款豆子共用一個主 ID；半磅和一磅各自有規格 ID 與價格。
// 一磅價格暫按「半磅價格 × 2 − NT$100」設定，折扣以原價百分比計算。
// 每個重量規格各自設定折扣；未促銷的規格售價百分比為 100%。
export const COFFEE_BEANS: CoffeeBean[] = [
  {
    id: "ethiopia-yirgacheffe",
    name: "衣索比亞 耶加雪菲 科契爾",
    englishName: "Ethiopia Yirgacheffe Kochere",
    origin: "衣索比亞",
    roast: "淺焙",
    process: "水洗處理",
    notes: ["白桃", "茉莉花", "檸檬紅茶"],
    variants: [
      {
        id: "ethiopia-yirgacheffe-half-pound",
        weight: "半磅",
        price: 420,
        discountPercent: 100,
      },
      {
        id: "ethiopia-yirgacheffe-one-pound",
        weight: "一磅",
        price: 740,
        discountPercent: 100,
      },
    ],
    stock: 18,
    description: "明亮清透的柑橘酸質與細緻白花香氣，尾韻帶著清甜蜂蜜感。",
    badge: "人氣首選",
  },
  {
    id: "colombia-huila",
    name: "哥倫比亞 薇拉 粉紅波旁",
    englishName: "Colombia Huila Pink Bourbon",
    origin: "哥倫比亞",
    roast: "淺焙",
    process: "厭氧日曬",
    notes: ["草莓果醬", "百香果", "焦糖"],
    variants: [
      {
        id: "colombia-huila-half-pound",
        weight: "半磅",
        price: 480,
        discountPercent: 100,
      },
      {
        id: "colombia-huila-one-pound",
        weight: "一磅",
        price: 860,
        discountPercent: 100,
      },
    ],
    stock: 12,
    description: "奔放的熱帶水果甜感，酸甜平衡且口感飽滿多汁。",
    badge: "限量批次",
  },
  {
    id: "guatemala-antigua",
    name: "瓜地馬拉 安提瓜 花神",
    englishName: "Guatemala Antigua La Flor",
    origin: "瓜地馬拉",
    roast: "中焙",
    process: "水洗處理",
    notes: ["烤榛果", "牛奶巧克力", "甜橙"],
    variants: [
      {
        id: "guatemala-antigua-half-pound",
        weight: "半磅",
        price: 380,
        discountPercent: 90,
      },
      {
        id: "guatemala-antigua-one-pound",
        weight: "一磅",
        price: 660,
        discountPercent: 90,
      },
    ],
    stock: 24,
    description:
      "經典中美洲火山土壤風味，溫潤滑順、甜感持久，日常手沖與美式皆宜。",
  },
  {
    id: "costa-rica-tarrazu",
    name: "哥斯大黎加 塔拉珠 黑蜜",
    englishName: "Costa Rica Tarrazu Black Honey",
    origin: "哥斯大黎加",
    roast: "中焙",
    process: "黑蜜處理",
    notes: ["黑糖", "熟杏桃", "核桃"],
    variants: [
      {
        id: "costa-rica-tarrazu-half-pound",
        weight: "半磅",
        price: 450,
        discountPercent: 90,
      },
      {
        id: "costa-rica-tarrazu-one-pound",
        weight: "一磅",
        price: 800,
        discountPercent: 90,
      },
    ],
    stock: 16,
    description: "黑蜜發酵帶出濃郁焦糖與蜜糖香甜，醇厚度佳且層次豐富。",
  },
  {
    id: "kenya-nyeri",
    name: "肯亞 涅里 AA",
    englishName: "Kenya Nyeri AA",
    origin: "肯亞",
    roast: "中焙",
    process: "肯亞式水洗",
    notes: ["黑醋栗", "葡萄柚", "蔗糖"],
    variants: [
      {
        id: "kenya-nyeri-half-pound",
        weight: "半磅",
        price: 440,
        discountPercent: 90,
      },
      {
        id: "kenya-nyeri-one-pound",
        weight: "一磅",
        price: 780,
        discountPercent: 90,
      },
    ],
    stock: 20,
    description: "極具張力的莓果酸香與紮實口感，冰手沖更能展現明亮果韻。",
  },
  {
    id: "indonesia-mandheling",
    name: "印尼 蘇門答臘 黃金曼特寧",
    englishName: "Indonesia Golden Mandheling",
    origin: "印尼",
    roast: "深焙",
    process: "濕刨處理",
    notes: ["黑巧克力", "雪松", "焦糖奶油"],
    variants: [
      {
        id: "indonesia-mandheling-half-pound",
        weight: "半磅",
        price: 390,
        discountPercent: 90,
      },
      {
        id: "indonesia-mandheling-one-pound",
        weight: "一磅",
        price: 680,
        discountPercent: 90,
      },
    ],
    stock: 30,
    description:
      "厚實濃郁的苦甜巧克力調性，幾乎無酸感，適合喜愛重口感與拿鐵的你。",
    badge: "深焙經典",
  },
  {
    id: "brazil-cerrado",
    name: "巴西 喜拉朵 甜蜜日曬",
    englishName: "Brazil Cerrado Natural",
    origin: "巴西",
    roast: "中焙",
    process: "日曬處理",
    notes: ["烤杏仁", "可可", "奶油花生"],
    variants: [
      {
        id: "brazil-cerrado-half-pound",
        weight: "半磅",
        price: 340,
        discountPercent: 90,
      },
      {
        id: "brazil-cerrado-one-pound",
        weight: "一磅",
        price: 580,
        discountPercent: 90,
      },
    ],
    stock: 27,
    description: "純淨柔和的堅果與可可香氣，低酸順口，新手與義式配方都百搭。",
  },
  {
    id: "noir-gold-blend",
    name: "黑金經典 義式配方豆",
    englishName: "Noir & Gold House Blend",
    origin: "巴西 / 哥倫比亞 / 曼特寧",
    roast: "深焙",
    process: "綜合拼配",
    notes: ["70%黑巧", "焦糖布丁", "烘烤堅果"],
    variants: [
      {
        id: "noir-gold-blend-half-pound",
        weight: "半磅",
        price: 360,
        discountPercent: 90,
      },
      {
        id: "noir-gold-blend-one-pound",
        weight: "一磅",
        price: 620,
        discountPercent: 90,
      },
    ],
    stock: 22,
    description:
      "專為濃縮與拿鐵設計的招牌黑金配方，油脂豐富、奶香與咖啡香完美融合。",
    badge: "店長推薦",
  },
];
