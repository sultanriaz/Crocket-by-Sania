"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  useSyncExternalStore,
} from "react";
import type { BasketItem, Product } from "@/types";

const STORAGE_KEY = "crochet_by_sania_basket_v1";
const EMPTY_ITEMS: BasketItem[] = [];

const listeners = new Set<() => void>();
let cachedRaw: string | null = null;
let cachedItems: BasketItem[] = EMPTY_ITEMS;

function notifyListeners() {
  for (const listener of listeners) {
    listener();
  }
}

function subscribeBasket(callback: () => void): () => void {
  listeners.add(callback);
  const onStorage = (e: StorageEvent) => {
    if (e.key === STORAGE_KEY) {
      cachedRaw = null;
      callback();
    }
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(callback);
    window.removeEventListener("storage", onStorage);
  };
}

function getClientSnapshot(): BasketItem[] {
  if (typeof window === "undefined") return EMPTY_ITEMS;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw === cachedRaw) {
      return cachedItems;
    }
    cachedRaw = raw;
    if (!raw) {
      cachedItems = EMPTY_ITEMS;
      return cachedItems;
    }
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) {
      cachedItems = EMPTY_ITEMS;
      return cachedItems;
    }
    cachedItems = parsed.filter(
      (item): item is BasketItem =>
        Boolean(item) &&
        typeof item.key === "string" &&
        typeof item.productId === "string" &&
        typeof item.name === "string" &&
        typeof item.quantity === "number" &&
        item.quantity > 0
    );
    return cachedItems;
  } catch {
    cachedItems = EMPTY_ITEMS;
    return cachedItems;
  }
}

function getServerSnapshot(): BasketItem[] {
  return EMPTY_ITEMS;
}

function writeStorage(nextItems: BasketItem[]) {
  if (typeof window === "undefined") return;
  try {
    const serialized = JSON.stringify(nextItems);
    cachedRaw = serialized;
    cachedItems = nextItems;
    window.localStorage.setItem(STORAGE_KEY, serialized);
    notifyListeners();
  } catch {
    cachedItems = nextItems;
    notifyListeners();
  }
}

const emptySubscribe = () => () => {};

interface BasketContextValue {
  items: BasketItem[];
  totalCount: number;
  fixedSubtotal: number;
  hasQuoteItems: boolean;
  isHydrated: boolean;
  isDrawerOpen: boolean;
  openDrawer: () => void;
  closeDrawer: () => void;
  addItem: (params: {
    product: Product;
    size: string;
    color: string;
    quantity?: number;
  }) => void;
  updateQuantity: (key: string, quantity: number) => void;
  removeItem: (key: string) => void;
  clearBasket: () => void;
}

const BasketContext = createContext<BasketContextValue | undefined>(undefined);

export function BasketProvider({ children }: { children: React.ReactNode }) {
  const items = useSyncExternalStore(
    subscribeBasket,
    getClientSnapshot,
    getServerSnapshot
  );
  const isHydrated = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  const openDrawer = useCallback(() => setIsDrawerOpen(true), []);
  const closeDrawer = useCallback(() => setIsDrawerOpen(false), []);

  const addItem = useCallback(
    ({
      product,
      size,
      color,
      quantity = 1,
    }: {
      product: Product;
      size: string;
      color: string;
      quantity?: number;
    }) => {
      const safeQty = Math.max(1, Math.min(20, Math.round(quantity)));
      const key = `${product.id}__${size}__${color}`;
      const prev = getClientSnapshot();
      const existingIndex = prev.findIndex((i) => i.key === key);
      const next =
        existingIndex > -1
          ? prev.map((item, idx) =>
              idx === existingIndex
                ? { ...item, quantity: Math.min(20, item.quantity + safeQty) }
                : item
            )
          : [
              ...prev,
              {
                key,
                productId: product.id,
                slug: product.slug,
                name: product.name,
                price: product.price,
                madeToOrder: product.madeToOrder,
                size,
                color,
                quantity: safeQty,
                image: product.images[0] ?? "/products/cloud-pom-beanie.jpg",
              },
            ];
      writeStorage(next);
    },
    []
  );

  const updateQuantity = useCallback((key: string, quantity: number) => {
    const prev = getClientSnapshot();
    if (quantity <= 0) {
      writeStorage(prev.filter((item) => item.key !== key));
      return;
    }
    const clamped = Math.min(20, Math.max(1, Math.round(quantity)));
    writeStorage(
      prev.map((item) =>
        item.key === key ? { ...item, quantity: clamped } : item
      )
    );
  }, []);

  const removeItem = useCallback((key: string) => {
    const prev = getClientSnapshot();
    writeStorage(prev.filter((item) => item.key !== key));
  }, []);

  const clearBasket = useCallback(() => {
    writeStorage([]);
  }, []);

  const { totalCount, fixedSubtotal, hasQuoteItems } = useMemo(() => {
    let count = 0;
    let subtotal = 0;
    let quote = false;
    for (const item of items) {
      count += item.quantity;
      if (item.price === null) {
        quote = true;
      } else {
        subtotal += item.price * item.quantity;
      }
    }
    return {
      totalCount: count,
      fixedSubtotal: subtotal,
      hasQuoteItems: quote,
    };
  }, [items]);

  const value = useMemo(
    () => ({
      items,
      totalCount,
      fixedSubtotal,
      hasQuoteItems,
      isHydrated,
      isDrawerOpen,
      openDrawer,
      closeDrawer,
      addItem,
      updateQuantity,
      removeItem,
      clearBasket,
    }),
    [
      items,
      totalCount,
      fixedSubtotal,
      hasQuoteItems,
      isHydrated,
      isDrawerOpen,
      openDrawer,
      closeDrawer,
      addItem,
      updateQuantity,
      removeItem,
      clearBasket,
    ]
  );

  return (
    <BasketContext.Provider value={value}>{children}</BasketContext.Provider>
  );
}

export function useBasket(): BasketContextValue {
  const ctx = useContext(BasketContext);
  if (!ctx) {
    throw new Error("useBasket must be used inside a BasketProvider");
  }
  return ctx;
}
