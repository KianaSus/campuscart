import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import type { CartItem, Product } from "../types";
import * as cartService from "../services/cartService";
import { useAuth } from "./AuthContext";
import { useStore } from "./StoreContext";

interface CartContextValue {
  items: CartItem[];
  itemCount: number;
  subtotal: number;
  addToCart: (product: Product) => { ok: true } | { ok: false; error: string };
  updateQuantity: (
    product: Product,
    quantity: number
  ) => { ok: true } | { ok: false; error: string };
  removeFromCart: (productId: string) => void;
  clearCart: () => void;
  refreshCart: () => void;
}

const CartContext = createContext<CartContextValue | undefined>(undefined);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const { user } = useAuth();
  const { products } = useStore();
  const [items, setItems] = useState<CartItem[]>([]);

  const refreshCart = useCallback(() => {
    if (!user) {
      setItems([]);
      return;
    }
    setItems(cartService.getCart(user.id));
  }, [user]);

  useEffect(() => {
    refreshCart();
  }, [refreshCart]);

  const addToCart = useCallback(
    (product: Product) => {
      if (!user) {
        return { ok: false as const, error: "Please sign in to add items." };
      }
      const result = cartService.addItem(user.id, product);
      if (result.ok) {
        setItems(result.items);
        return { ok: true as const };
      }
      return { ok: false as const, error: result.error };
    },
    [user]
  );

  const updateQuantity = useCallback(
    (product: Product, quantity: number) => {
      if (!user) {
        return { ok: false as const, error: "Please sign in first." };
      }
      const result = cartService.updateQuantity(user.id, product, quantity);
      if (result.ok) {
        setItems(result.items);
        return { ok: true as const };
      }
      return { ok: false as const, error: result.error };
    },
    [user]
  );

  const removeFromCart = useCallback(
    (productId: string) => {
      if (!user) return;
      setItems(cartService.removeItem(user.id, productId));
    },
    [user]
  );

  const clearCart = useCallback(() => {
    if (!user) return;
    cartService.clearUserCart(user.id);
    setItems([]);
  }, [user]);

  const totals = useMemo(
    () => cartService.getCartTotals(items, products, 0),
    [items, products]
  );

  const value = useMemo<CartContextValue>(
    () => ({
      items,
      itemCount: totals.itemCount,
      subtotal: totals.subtotal,
      addToCart,
      updateQuantity,
      removeFromCart,
      clearCart,
      refreshCart,
    }),
    [
      items,
      totals.itemCount,
      totals.subtotal,
      addToCart,
      updateQuantity,
      removeFromCart,
      clearCart,
      refreshCart,
    ]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}
