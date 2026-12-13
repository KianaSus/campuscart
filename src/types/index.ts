export type UserRole = "student" | "admin";
export type OrderStatus = "Processing" | "Ready for Pickup" | "Completed";
export type FulfillmentMethod = "Campus Pickup" | "Standard Delivery";
export type PaymentMethod = "Demo Payment" | "Pay on Pickup";

export type ProductCategory =
  | "Stationery"
  | "Lifestyle"
  | "Bags"
  | "Electronics";

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
}

export interface Product {
  id: string;
  name: string;
  description: string;
  category: ProductCategory;
  price: number; // integer IDR
  image: string;
  stock: number;
  available: boolean;
  featured?: boolean;
}

export interface CartItem {
  productId: string;
  quantity: number;
}

export interface OrderItem {
  productId: string;
  name: string;
  unitPrice: number;
  quantity: number;
  image: string;
}

export interface Order {
  id: string;
  reference: string;
  userId: string;
  customerName: string;
  phone: string;
  fulfillment: FulfillmentMethod;
  deliveryDetails: string;
  paymentMethod: PaymentMethod;
  items: OrderItem[];
  subtotal: number;
  deliveryFee: number;
  total: number;
  status: OrderStatus;
  createdAt: string; // ISO timestamp
}

export interface DemoSession {
  user: User;
  signedInAt: string;
}

export interface CheckoutInput {
  customerName: string;
  phone: string;
  fulfillment: FulfillmentMethod;
  deliveryDetails: string;
  paymentMethod: PaymentMethod;
}
