import type { CartItem, Product } from "../types";
import { readJSON, STORAGE_KEYS, writeJSON } from "./storage";

type CartsByUser = Record<string, CartItem[]>;

function readAllCarts(): CartsByUser {
  const raw = readJSON<CartsByUser>(STORAGE_KEYS.CARTS, {});
  return raw && typeof raw === "object" ? raw : {};
}

export function getCart(userId: string): CartItem[] {
  const carts = readAllCarts();
  const items = carts[userId];
  return Array.isArray(items) ? items : [];
}

function saveUserCart(userId: string, items: CartItem[]): CartItem[] {
  const carts = readAllCarts();
  carts[userId] = items;
  writeJSON(STORAGE_KEYS.CARTS, carts);
  return items;
}

export function addItem(
  userId: string,
  product: Product
): { ok: true; items: CartItem[] } | { ok: false; error: string } {
  if (!product.available || product.stock <= 0) {
    return { ok: false, error: `${product.name} is currently out of stock.` };
  }

  const current = getCart(userId);
  const existing = current.find((item) => item.productId === product.id);

  if (existing) {
    if (existing.quantity >= product.stock) {
      return {
        ok: false,
        error: `Only ${product.stock} left in stock for ${product.name}.`,
      };
    }
    const updated = current.map((item) =>
      item.productId === product.id
        ? { ...item, quantity: item.quantity + 1 }
        : item
    );
    return { ok: true, items: saveUserCart(userId, updated) };
  }

  return {
    ok: true,
    items: saveUserCart(userId, [
      ...current,
      { productId: product.id, quantity: 1 },
    ]),
  };
}

export function updateQuantity(
  userId: string,
  product: Product,
  quantity: number
): { ok: true; items: CartItem[] } | { ok: false; error: string } {
  const safeQty = Math.max(1, Math.floor(quantity));
  if (safeQty > product.stock) {
    return {
      ok: false,
      error: `Only ${product.stock} left in stock for ${product.name}.`,
    };
  }

  const current = getCart(userId);
  const updated = current.map((item) =>
    item.productId === product.id ? { ...item, quantity: safeQty } : item
  );
  return { ok: true, items: saveUserCart(userId, updated) };
}

export function removeItem(userId: string, productId: string): CartItem[] {
  const current = getCart(userId);
  const updated = current.filter((item) => item.productId !== productId);
  return saveUserCart(userId, updated);
}

export function clearUserCart(userId: string): void {
  saveUserCart(userId, []);
}

export function getCartTotals(
  items: CartItem[],
  products: Product[],
  deliveryFee = 0
): {
  itemCount: number;
  subtotal: number;
  deliveryFee: number;
  total: number;
} {
  const productMap = new Map(products.map((p) => [p.id, p]));
  let itemCount = 0;
  let subtotal = 0;

  for (const item of items) {
    const product = productMap.get(item.productId);
    if (!product) continue;
    itemCount += item.quantity;
    subtotal += product.price * item.quantity;
  }

  return {
    itemCount,
    subtotal,
    deliveryFee,
    total: subtotal + deliveryFee,
  };
}
