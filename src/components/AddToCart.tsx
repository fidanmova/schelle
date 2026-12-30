"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";

import type { Dictionary } from "@/i18n/dictionaries";
import { cart } from "@/lib/cart";

/** Size picker + add-to-cart button. */
export function AddToCart({
  slug,
  sizes,
  soldOut,
  t,
}: {
  slug: string;
  sizes: string[];
  soldOut: boolean;
  t: Dictionary;
}) {
  const [size, setSize] = useState(sizes.length === 1 ? sizes[0] : "");
  const [added, setAdded] = useState(0);
  const [hint, setHint] = useState(false);
  const needsSize = sizes.length > 0;

  const add = () => {
    if (needsSize && !size) {
      setHint(true);
      return;
    }
    cart.add(slug, size || "–");
    setAdded((n) => n + 1);
    setTimeout(() => setAdded(0), 1800);
  };

  return (
    <div>
      {needsSize && (
        <fieldset>
          <legend className="mb-2 font-display text-lg">{t.shop.size}</legend>
          <div className="flex flex-wrap gap-2">
            {sizes.map((s) => (
              <label key={s} className="cursor-pointer">
                <input
                  type="radio"
                  name="size"
                  value={s}
                  checked={size === s}
                  onChange={() => {
                    setSize(s);
                    setHint(false);
                  }}
                  className="peer sr-only"
                  disabled={soldOut}
                />
                <span className="grid h-12 min-w-12 place-items-center rounded-full border-2 border-ink px-3 font-display text-lg transition-colors peer-checked:bg-blue peer-checked:text-white peer-focus-visible:outline-3 peer-focus-visible:outline-blue hover:bg-accent">
                  {s}
                </span>
              </label>
            ))}
          </div>
          <AnimatePresence>
            {hint && (
              <motion.p
                className="mt-2 text-red"
                role="alert"
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: [8, -6, 4, 0] }}
                exit={{ opacity: 0 }}
              >
                {t.shop.chooseSize}
              </motion.p>
            )}
          </AnimatePresence>
        </fieldset>
      )}
      <button type="button" onClick={add} disabled={soldOut} className="btn mt-6 w-full sm:w-auto">
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={added ? "added" : soldOut ? "soldout" : "add"}
            initial={{ y: 12, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -12, opacity: 0 }}
            transition={{ duration: 0.15 }}
          >
            {soldOut ? t.shop.soldOut : added ? t.shop.added : t.shop.add}
          </motion.span>
        </AnimatePresence>
      </button>
    </div>
  );
}
