import {
  CAMPUS_PICKUP_LOCATION,
  STANDARD_DELIVERY_FEE,
} from "../data/seedData";
import type {
  CartItem,
  CheckoutInput,
  Order,
  OrderItem,
  OrderStatus,
  Product,
  User,
} from "../types";
import { clearUserCart } from "./cartService";
import { readJSON, STORAGE_KEYS, writeJSON } from "./storage";

function generateOrderReference(): string {
  const now = new Date();
  const y = String(now.getFullYear()).slice(-2);
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  const rand = Math.floor(1000 + Math.random() * 9000);
  return `CC-${y}${m}${d}-${rand}`;
}

export function getAllOrders(): Order[] {
  const orders = readJSON<Order[]>(STORAGE_KEYS.ORDERS, []);
  if (!Array.isArray(orders)) return [];
  return [...orders].sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );
}

export function getOrdersForUser(userId: string): Order[] {
  return getAllOrders().filter((order) => order.userId === userId);
}

export function getOrderById(orderId: string): Order | null {
  return getAllOrders().find((order) => order.id === orderId) ?? null;
}

export function createOrder(
  user: User,
  input: CheckoutInput,
  cartItems: CartItem[],
  products: Product[]
): { ok: true; order: Order } | { ok: false; error: string } {
  if (cartItems.length === 0) {
    return { ok: false, error: "Your cart is empty." };
  }

  const productMap = new Map(products.map((p) => [p.id, p]));
  const orderItems: OrderItem[] = [];

  for (const item of cartItems) {
    const product = productMap.get(item.productId);
    if (!product) continue;
    orderItems.push({
      productId: product.id,
      name: product.name,
      unitPrice: product.price,
      quantity: item.quantity,
      image: product.image,
    });
  }

  if (orderItems.length === 0) {
    return { ok: false, error: "No valid products found in your cart." };
  }

  const subtotal = orderItems.reduce(
    (sum, item) => sum + item.unitPrice * item.quantity,
    0
  );
  const deliveryFee =
    input.fulfillment === "Standard Delivery" ? STANDARD_DELIVERY_FEE : 0;
  const total = subtotal + deliveryFee;

  const order: Order = {
    id: `ord-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
    reference: generateOrderReference(),
    userId: user.id,
    customerName: input.customerName.trim(),
    phone: input.phone.trim(),
    fulfillment: input.fulfillment,
    deliveryDetails:
      input.fulfillment === "Campus Pickup"
        ? CAMPUS_PICKUP_LOCATION
        : input.deliveryDetails.trim(),
    paymentMethod: input.paymentMethod,
    items: orderItems,
    subtotal,
    deliveryFee,
    total,
    status: "Processing",
    createdAt: new Date().toISOString(),
  };

  const existing = getAllOrders();
  writeJSON(STORAGE_KEYS.ORDERS, [order, ...existing]);
  clearUserCart(user.id);

  return { ok: true, order };
}

export function updateOrderStatus(
  orderId: string,
  status: OrderStatus
): Order[] {
  const orders = getAllOrders();
  const updated = orders.map((order) =>
    order.id === orderId ? { ...order, status } : order
  );
  writeJSON(STORAGE_KEYS.ORDERS, updated);
  return updated;
}
