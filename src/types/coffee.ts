// 商品可能使用的焙度值，限制為這三種固定文字。
export type RoastLevel = "淺焙" | "中焙" | "深焙";

// 一種販售規格；每個規格有自己的 ID、重量和價格。
export interface CoffeeVariant {
  id: string;
  weight: "半磅" | "一磅";
  price: number;
}

// 咖啡豆本身的資料；不同重量的售價和 ID 放在 variants 裡。
export interface CoffeeBean {
  id: string;
  name: string;
  englishName: string;
  origin: string;
  roast: RoastLevel;
  process: string;
  notes: string[];
  variants: CoffeeVariant[];
  stock: number;
  discountPercent: number;
  description: string;
  badge?: string;
}

// 購物車中一種商品及其購買數量。
export interface CartItem {
  coffee: CoffeeBean;
  variant: CoffeeVariant;
  quantity: number;
  unitPrice: number;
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

// 訂單可能處於的處理狀態。
export type OrderStatus = "已取消" | "已付款" | "已完成";

// 已完成的訂單，包含商品、收件資料和金額明細。
// 結帳資料為選填，讓較早版本建立的舊訂單也能繼續顯示。
export interface OrderRecord extends Partial<CheckoutDetails> {
  id: string;
  createdAt: string;
  items: CartItem[];
  subtotal?: number;
  shippingFee?: number;
  totalPrice: number;
  memberEmail: string;
  status?: OrderStatus;
}
