"use client";

import { createContext, useCallback, useContext, useMemo, useState, useSyncExternalStore } from "react";
import { usePathname } from "next/navigation";

export const QUOTE_KEY = "bookingItems";
const EVENT = "cin-quote";

function readRaw() {
  try {
    return localStorage.getItem(QUOTE_KEY) || "[]";
  } catch {
    return "[]";
  }
}

function subscribe(callback) {
  window.addEventListener("storage", callback);
  window.addEventListener(EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(EVENT, callback);
  };
}

function write(items) {
  localStorage.setItem(QUOTE_KEY, JSON.stringify(items));
  window.dispatchEvent(new Event(EVENT));
}

function parse(raw) {
  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

const QuoteContext = createContext(null);

export function QuoteProvider({ children }) {
  const path = usePathname();
  const raw = useSyncExternalStore(subscribe, readRaw, () => "[]");
  const hydrated = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false
  );
  const items = useMemo(() => parse(raw), [raw]);
  const [toast, setToast] = useState(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [drawerPath, setDrawerPath] = useState(path);

  if (drawerPath !== path) {
    setDrawerPath(path);
    setDrawerOpen(false);
  }

  const notify = useCallback((message, tone = "ok") => {
    setToast({ message, tone, id: Date.now() });
  }, []);

  const addItem = useCallback(
    (product, qty = 1) => {
      const amount = Math.max(1, Number(qty) || 1);
      const current = parse(readRaw());
      const index = current.findIndex((item) => item.name === product.name);
      const stock =
        product.stock == null || product.stock === "" ? null : Number(product.stock);
      const have = index === -1 ? 0 : Number(current[index].qty || 0);

      if (stock != null && have + amount > stock) {
        notify(`Only ${stock} ${product.name} available.`, "warn");
        return false;
      }

      const nextEntry = {
        name: product.name,
        qty: have + amount,
        dailyPrice: product.dailyPrice == null ? null : Number(product.dailyPrice),
        stock,
        priceLabel: product.priceLabel || null,
        img: product.img || null,
      };

      if (index === -1) current.push(nextEntry);
      else current[index] = { ...current[index], ...nextEntry };

      write(current);
      notify(`${product.name} added to your quote`);
      return true;
    },
    [notify]
  );

  const setQty = useCallback(
    (name, qty) => {
      const current = parse(readRaw());
      const index = current.findIndex((item) => item.name === name);
      if (index === -1) return;

      const stock = current[index].stock == null ? null : Number(current[index].stock);
      let nextQty = Math.max(1, Number(qty) || 1);

      if (stock != null && nextQty > stock) {
        nextQty = stock;
        notify(`Only ${stock} ${name} available.`, "warn");
      }

      current[index] = { ...current[index], qty: nextQty };
      write(current);
    },
    [notify]
  );

  const removeItem = useCallback((name) => {
    write(parse(readRaw()).filter((item) => item.name !== name));
  }, []);

  const clear = useCallback(() => {
    write([]);
  }, []);

  const count = items.reduce((sum, item) => sum + Number(item.qty || 0), 0);

  const value = useMemo(
    () => ({
      items,
      ready: hydrated,
      count,
      toast,
      setToast,
      drawerOpen,
      setDrawerOpen,
      addItem,
      setQty,
      removeItem,
      clear,
      notify,
    }),
    [items, hydrated, count, toast, drawerOpen, addItem, setQty, removeItem, clear, notify]
  );

  return <QuoteContext.Provider value={value}>{children}</QuoteContext.Provider>;
}

export function useQuote() {
  const context = useContext(QuoteContext);
  if (!context) {
    throw new Error("useQuote must be used within QuoteProvider");
  }
  return context;
}
