export type RoastLevel = "淺焙" | "中焙" | "深焙";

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

export interface CartItem {
  coffee: CoffeeBean;
  quantity: number;
}

export interface MemberUser {
  id: string;
  name: string;
  email: string;
  password: string;
}

export interface OrderRecord {
  id: string;
  createdAt: string;
  items: CartItem[];
  totalPrice: number;
  memberEmail: string;
}
