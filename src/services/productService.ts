import { SEED_PRODUCTS } from "../data/seedData";
import type { Product } from "../types";
import { readJSON, STORAGE_KEYS, writeJSON } from "./storage";

export function ensureSeedProducts(): Product[] {
  const existing = readJSON<Product[] | null>(STORAGE_KEYS.PRODUCTS, null);
  if (!existing || !Array.isArray(existing) || existing.length === 0) {
    writeJSON(STORAGE_KEYS.PRODUCTS, SEED_PRODUCTS);
    return SEED_PRODUCTS;
  }
  return existing;
}

export function getProducts(): Product[] {
  return ensureSeedProducts();
}

export function searchProducts(products: Product[], query: string): Product[] {
  const q = query.trim().toLowerCase();
  if (!q) return products;
  return products.filter(
    (p) =>
      p.name.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q) ||
      p.description.toLowerCase().includes(q)
  );
}

export function filterProducts(
  products: Product[],
  category: string
): Product[] {
  if (!category || category === "All items") return products;
  return products.filter((p) => p.category === category);
}

export function setProductAvailability(
  productId: string,
  available: boolean
): Product[] {
  const products = getProducts();
  const updated = products.map((p) =>
    p.id === productId ? { ...p, available } : p
  );
  writeJSON(STORAGE_KEYS.PRODUCTS, updated);
  return updated;
}

export function resetProductsToSeed(): Product[] {
  writeJSON(STORAGE_KEYS.PRODUCTS, SEED_PRODUCTS);
  return SEED_PRODUCTS;
}
