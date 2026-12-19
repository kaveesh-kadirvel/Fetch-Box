"use client";

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { isPurchasableTreat, type TreatSlug } from "@/lib/products";

export type CartLine = {
  slug: TreatSlug;
  quantity: number;
};

type CartContextValue = {
  items: CartLine[];
  itemCount: number;
  addItem: (slug: TreatSlug) => void;
  removeItem: (slug: TreatSlug) => void;
  setQuantity: (slug: TreatSlug, quantity: number) => void;
  clear: () => void;
};

const CartContext = createContext<CartContextValue | null>(null);
const storageKey = "fetchbox-preview-cart";

function isCartLineList(value: unknown): value is CartLine[] {
  return (
    Array.isArray(value) &&
    value.every(
      (item) =>
        item !== null &&
        typeof item === "object" &&
        typeof item.slug === "string" &&
        isPurchasableTreat(item.slug as TreatSlug) &&
        Number.isSafeInteger(item.quantity) &&
        item.quantity > 0,
    )
  );
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartLine[]>([]);
  const [restored, setRestored] = useState(false);
  const itemCount = items.reduce((total, item) => total + item.quantity, 0);

  useEffect(() => {
    try {
      const saved = window.sessionStorage.getItem(storageKey);

      if (saved) {
        const parsed: unknown = JSON.parse(saved);

        if (isCartLineList(parsed)) {
          setItems(parsed);
        } else {
          console.error("The saved FetchBox preview cart has an invalid shape.");
        }
      }
    } catch (error) {
      console.error("Unable to restore the FetchBox preview cart.", error);
    } finally {
      setRestored(true);
    }
  }, []);

  useEffect(() => {
    if (!restored) return;

    try {
      window.sessionStorage.setItem(storageKey, JSON.stringify(items));
    } catch (error) {
      console.error("Unable to save the FetchBox preview cart.", error);
    }
  }, [items, restored]);

  const value = useMemo<CartContextValue>(
    () => ({
      items,
      itemCount,
      addItem: (slug) => {
        if (!isPurchasableTreat(slug)) return;
        setItems((current) => {
          const existing = current.find((item) => item.slug === slug);

          if (existing) {
            return current.map((item) =>
              item.slug === slug
                ? { ...item, quantity: item.quantity + 1 }
                : item,
            );
          }

          return [...current, { slug, quantity: 1 }];
        });
      },
      removeItem: (slug) =>
        setItems((current) => current.filter((item) => item.slug !== slug)),
      setQuantity: (slug, quantity) =>
        setItems((current) =>
          current.flatMap((item) => {
            if (item.slug !== slug) return [item];
            if (quantity < 1) return [];
            return [{ ...item, quantity: Math.floor(quantity) }];
          }),
        ),
      clear: () => setItems([]),
    }),
    [itemCount, items],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);

  if (!context) {
    throw new Error("useCart must be used within a CartProvider");
  }

  return context;
}
