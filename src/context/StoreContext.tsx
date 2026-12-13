import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import type {
  CartItem,
  CheckoutInput,
  Order,
  OrderStatus,
  Product,
  User,
} from "../types";
import * as productService from "../services/productService";
import * as orderService from "../services/orderService";
import {
  clearCampusCartStorage,
  consumeStorageCorruptionFlag,
} from "../services/storage";
import { useAuth } from "./AuthContext";
import { useToast } from "./ToastContext";

interface StoreContextValue {
  products: Product[];
  orders: Order[];
  toggleProductAvailability: (productId: string, available: boolean) => void;
  placeOrder: (
    user: User,
    input: CheckoutInput,
    cartItems: CartItem[]
  ) => { ok: true; order: Order } | { ok: false; error: string };
  updateOrderStatus: (orderId: string, status: OrderStatus) => void;
  getUserOrders: (userId: string) => Order[];
  getOrderById: (orderId: string) => Order | null;
  resetDemoData: () => void;
}

const StoreContext = createContext<StoreContextValue | undefined>(undefined);

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const { clearSessionState } = useAuth();
  const { showToast } = useToast();

  const [products, setProducts] = useState<Product[]>(() =>
    productService.ensureSeedProducts()
  );
  const [orders, setOrders] = useState<Order[]>(() =>
    orderService.getAllOrders()
  );

  useEffect(() => {
    if (consumeStorageCorruptionFlag()) {
      showToast(
        "Stored demo data was corrupted and has been restored to defaults.",
        "info"
      );
    }
  }, [showToast]);

  const toggleProductAvailability = useCallback(
    (productId: string, available: boolean) => {
      const updated = productService.setProductAvailability(
        productId,
        available
      );
      setProducts(updated);
    },
    []
  );

  const placeOrder = useCallback(
    (user: User, input: CheckoutInput, cartItems: CartItem[]) => {
      const result = orderService.createOrder(user, input, cartItems, products);
      if (result.ok) {
        setOrders(orderService.getAllOrders());
      }
      return result;
    },
    [products]
  );

  const updateOrderStatus = useCallback(
    (orderId: string, status: OrderStatus) => {
      const updated = orderService.updateOrderStatus(orderId, status);
      setOrders(updated);
    },
    []
  );

  const getUserOrders = useCallback(
    (userId: string) => orders.filter((order) => order.userId === userId),
    [orders]
  );

  const getOrderById = useCallback(
    (orderId: string) => orders.find((o) => o.id === orderId) ?? null,
    [orders]
  );

  const resetDemoData = useCallback(() => {
    clearCampusCartStorage();
    const freshProducts = productService.resetProductsToSeed();
    setProducts(freshProducts);
    setOrders([]);
    clearSessionState();
  }, [clearSessionState]);

  const value = useMemo<StoreContextValue>(
    () => ({
      products,
      orders,
      toggleProductAvailability,
      placeOrder,
      updateOrderStatus,
      getUserOrders,
      getOrderById,
      resetDemoData,
    }),
    [
      products,
      orders,
      toggleProductAvailability,
      placeOrder,
      updateOrderStatus,
      getUserOrders,
      getOrderById,
      resetDemoData,
    ]
  );

  return (
    <StoreContext.Provider value={value}>{children}</StoreContext.Provider>
  );
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useStore must be used within StoreProvider");
  return ctx;
}
