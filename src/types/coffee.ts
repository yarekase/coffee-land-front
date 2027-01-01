// 商品可能使用的焙度值，限制為這三種固定文字。
export type RoastLevel = "淺焙" | "中焙" | "深焙";

// 一筆商品資料；商品清單存放在 data/coffees.ts。
export interface CoffeeBean {
  id: string;
  name: string;
  englishName: string;
  origin: string;
  roast: RoastLevel;
  process: string;
  notes: string[];
  weight: string;
  price: number;
  stock: number;
  description: string;
  badge?: string;
}

// 購物車中一種商品及其購買數量。
export interface CartItem {
  coffee: CoffeeBean;
  quantity: number;
}

// 前端示範會員資料；電話和地址可選填，供結帳頁預先帶入。
export interface MemberUser {
  id: string;
  name: string;
  email: string;
  password: string;
  phone?: string;
  address?: string;
}

// 會員可自行修改的資料；電子信箱刻意不包含在可修改欄位中。
export interface MemberProfileDetails {
  name: string;
  phone: string;
  address: string;
}

// 結帳表單送到 Store 的收件與配送資料。
export interface CheckoutDetails {
  recipient: string;
  phone: string;
  email: string;
  deliveryMethod: "宅配";
  address: string;
}

// 已完成的訂單，包含商品、收件資料和金額明細。
export interface OrderRecord extends CheckoutDetails {
  id: string;
  createdAt: string;
  items: CartItem[];
  subtotal: number;
  shippingFee: number;
  totalPrice: number;
  memberEmail: string;
}
