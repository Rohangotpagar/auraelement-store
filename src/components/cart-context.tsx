"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import type { Product } from "@/data/products";
import {
  calculatePricing,
  type CartLine,
  type CartPricing,
} from "@/data/store";

type CartContextValue = {
  lines: CartLine[];
  items: CartLine[];
  pricing: CartPricing;
  isCartOpen: boolean;
  addItem: (product: Product, quantity?: number) => void;
  removeItem: (slug: string) => void;
  updateQuantity: (slug: string, quantity: number) => void;
  clearCart: () => void;
  openCart: () => void;
  closeCart: () => void;
};

const CartContext = createContext<CartContextValue | null>(null);
const STORAGE_KEY = "aura-element-cart-v2";

function isValidCartLine(value: unknown): value is CartLine {
  if (!value || typeof value !== "object") return false;
  const line = value as CartLine;
  return (
    line.product &&
    typeof line.product.slug === "string" &&
    typeof line.product.title === "string" &&
    Number.isFinite(line.product.salePrice) &&
    Number.isInteger(line.quantity) &&
    line.quantity > 0
  );
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      try {
        const saved = window.localStorage.getItem(STORAGE_KEY);
        if (saved) {
          const parsed = JSON.parse(saved) as unknown;
          if (Array.isArray(parsed)) {
            setLines(parsed.filter(isValidCartLine));
          }
        }
      } catch {
        window.localStorage.removeItem(STORAGE_KEY);
      }
      setLoaded(true);
    });

    return () => window.cancelAnimationFrame(frame);
  }, []);

  useEffect(() => {
    if (loaded) {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(lines));
    }
  }, [lines, loaded]);

  const addItem = useCallback((product: Product, quantity = 1) => {
    setLines((current) => {
      const existing = current.find(
        (line) => line.product.slug === product.slug,
      );
      if (existing) {
        return current.map((line) =>
          line.product.slug === product.slug
            ? { product, quantity: line.quantity + quantity }
            : line,
        );
      }
      return [...current, { product, quantity }];
    });
  }, []);

  const removeItem = useCallback((slug: string) => {
    setLines((current) =>
      current.filter((line) => line.product.slug !== slug),
    );
  }, []);

  const updateQuantity = useCallback((slug: string, quantity: number) => {
    if (quantity < 1) {
      setLines((current) =>
        current.filter((line) => line.product.slug !== slug),
      );
      return;
    }
    setLines((current) =>
      current.map((line) =>
        line.product.slug === slug ? { ...line, quantity } : line,
      ),
    );
  }, []);

  const clearCart = useCallback(() => setLines([]), []);
  const openCart = useCallback(() => setIsCartOpen(true), []);
  const closeCart = useCallback(() => setIsCartOpen(false), []);

  const pricing = useMemo(() => calculatePricing(lines), [lines]);

  const value = useMemo(
    () => ({
      lines,
      items: lines,
      pricing,
      isCartOpen,
      addItem,
      removeItem,
      updateQuantity,
      clearCart,
      openCart,
      closeCart,
    }),
    [
      lines,
      pricing,
      isCartOpen,
      addItem,
      removeItem,
      updateQuantity,
      clearCart,
      openCart,
      closeCart,
    ],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used inside CartProvider");
  }
  return context;
}