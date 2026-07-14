"use client";

import * as React from "react";
import { isSameCartLine } from "@/lib/cart/identity";
import type { Cart, CartLine, CartLineKey } from "@/types";

const STORAGE_KEY = "cart-v1";

interface CartContextValue {
  cart: Cart | null;
  count: number;
  subtotalArs: number;
  isReady: boolean;
  addLine: (line: CartLine) => void;
  updateLine: (key: CartLineKey, quantity: number) => void;
  removeLine: (key: CartLineKey) => void;
  clear: () => void;
}

const CartContext = React.createContext<CartContextValue | null>(null);

function readStorage(): Cart | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Cart;
    if (!parsed || typeof parsed !== "object" || !Array.isArray(parsed.lines))
      return null;
    return parsed;
  } catch {
    return null;
  }
}

function writeStorage(cart: Cart) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
  } catch {
    // ignore quota / private mode errors
  }
}

function nextId(): string {
  return `cart-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

export function CartProvider({ children }: { children: React.ReactNode }) {
  // On the server, render with a placeholder empty cart. The client will
  // hydrate from localStorage on mount. This is the documented React pattern
  // for client-only state that must be safe to render during SSR.
  const [cart, setCart] = React.useState<Cart | null>(null);
  const [isReady, setIsReady] = React.useState(false);

  // Hydrate from localStorage on mount. The setState in the effect is the
  // documented React pattern for client-only state that depends on
  // browser-only APIs (localStorage).
  React.useEffect(() => {
    const existing = readStorage();
    if (existing) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setCart(existing);
    } else {
      const fresh: Cart = {
        id: nextId(),
        lines: [],
        currency: "ARS",
        updatedAt: new Date().toISOString(),
      };
      setCart(fresh);
      writeStorage(fresh);
    }
    setIsReady(true);
  }, []);

  // Persist on every change.
  React.useEffect(() => {
    if (cart && isReady) writeStorage(cart);
  }, [cart, isReady]);

  const value: CartContextValue = React.useMemo(() => {
    const count = cart?.lines.reduce((acc, l) => acc + l.quantity, 0) ?? 0;
    // Subtotal in ARS is computed in the cart page; for the header we just
    // need a count. Kept here for future use.
    const subtotalArs = 0;
    return {
      cart,
      count,
      subtotalArs,
      isReady,
      addLine: (line) => {
        setCart((prev) => {
          if (!prev) return prev;
          const existing = prev.lines.find((item) => isSameCartLine(item, line));
          if (existing) {
            return {
              ...prev,
              lines: prev.lines.map((item) =>
                isSameCartLine(item, line)
                  ? { ...item, quantity: item.quantity + line.quantity }
                  : item
              ),
              updatedAt: new Date().toISOString(),
            };
          }
          return {
            ...prev,
            lines: [...prev.lines, line],
            updatedAt: new Date().toISOString(),
          };
        });
      },
      updateLine: (key, quantity) => {
        setCart((prev) => {
          if (!prev) return prev;
          if (quantity <= 0) {
            return {
              ...prev,
              lines: prev.lines.filter((item) => !isSameCartLine(item, key)),
              updatedAt: new Date().toISOString(),
            };
          }
          return {
            ...prev,
            lines: prev.lines.map((item) =>
              isSameCartLine(item, key) ? { ...item, quantity } : item
            ),
            updatedAt: new Date().toISOString(),
          };
        });
      },
      removeLine: (key) => {
        setCart((prev) => {
          if (!prev) return prev;
          return {
            ...prev,
            lines: prev.lines.filter((item) => !isSameCartLine(item, key)),
            updatedAt: new Date().toISOString(),
          };
        });
      },
      clear: () => {
        setCart((prev) =>
          prev
            ? { ...prev, lines: [], updatedAt: new Date().toISOString() }
            : prev
        );
      },
    };
  }, [cart, isReady]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const ctx = React.useContext(CartContext);
  if (!ctx) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return ctx;
}
