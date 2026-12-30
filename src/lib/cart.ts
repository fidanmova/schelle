"use client";

/**
 * Tiny cart store kept in localStorage, shared by every component through
 * useSyncExternalStore. Only slugs, sizes and quantities are stored; prices
 * are always looked up again on the server at checkout.
 */

import { useSyncExternalStore } from "react";

export type CartItem = { slug: string; size: string; qty: number };

const KEY = "schelle-cart";
const EMPTY: CartItem[] = [];
let items: CartItem[] = EMPTY;
let loaded = false;
const listeners = new Set<() => void>();

function load() {
  if (loaded || typeof window === "undefined") return;
  loaded = true;
  try {
    const parsed = JSON.parse(localStorage.getItem(KEY) ?? "[]");
    if (Array.isArray(parsed)) items = parsed.filter((i) => i && typeof i.slug === "string");
  } catch {
    items = EMPTY;
  }
}

function set(next: CartItem[]) {
  items = next;
  localStorage.setItem(KEY, JSON.stringify(items));
  listeners.forEach((l) => l());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  // Keep tabs in sync.
  const onStorage = (e: StorageEvent) => {
    if (e.key === KEY) {
      loaded = false;
      load();
      listener();
    }
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

const snapshot = () => {
  load();
  return items;
};

export function useCart() {
  return useSyncExternalStore(subscribe, snapshot, () => EMPTY);
}

export const cart = {
  add(slug: string, size: string, qty = 1) {
    load();
    const found = items.find((i) => i.slug === slug && i.size === size);
    set(
      found
        ? items.map((i) => (i === found ? { ...i, qty: Math.min(20, i.qty + qty) } : i))
        : [...items, { slug, size, qty }],
    );
  },
  setQty(slug: string, size: string, qty: number) {
    load();
    set(
      qty <= 0
        ? items.filter((i) => !(i.slug === slug && i.size === size))
        : items.map((i) => (i.slug === slug && i.size === size ? { ...i, qty: Math.min(20, qty) } : i)),
    );
  },
  clear() {
    set([]);
  },
};

export const cartCount = (list: CartItem[]) => list.reduce((n, i) => n + i.qty, 0);
