export interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  category: string;
  image: string;
  rating: number;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface User {
  id: number;
  name: string;
  email: string;
  password: string;
}

export interface Order {
  id: number;
  items: CartItem[];
  total: number;
  date: string;
  status: "pending" | "confirmed" | "delivered";
}