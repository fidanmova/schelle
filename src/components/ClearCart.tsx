"use client";

import { useEffect } from "react";

import { cart } from "@/lib/cart";

/** Empties the cart once (after a successful payment). */
export function ClearCart() {
  useEffect(() => cart.clear(), []);
  return null;
}
