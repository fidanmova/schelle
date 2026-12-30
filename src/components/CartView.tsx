"use client";

import { AnimatePresence, motion } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

import { CloseIcon } from "@/components/Icons";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { cart, useCart } from "@/lib/cart";
import { formatPrice } from "@/lib/format";
import type { Pic } from "@/lib/types";

export type CartProduct = { slug: string; title: string; price: number; image: Pic | null; soldOut: boolean };

export function CartView({
  lang,
  t,
  products,
  email,
}: {
  lang: Locale;
  t: Dictionary;
  products: CartProduct[];
  email: string;
}) {
  const items = useCart();
  const [state, setState] = useState<"idle" | "loading" | "not-configured" | "error">("idle");

  const lines = items.flatMap((item) => {
    const product = products.find((p) => p.slug === item.slug);
    return product && !product.soldOut ? [{ ...item, product }] : [];
  });
  const subtotal = lines.reduce((sum, l) => sum + l.product.price * l.qty, 0);

  const mailto = () => {
    const body = [
      ...lines.map((l) => `${l.qty} × ${l.product.title} (${l.size}) – ${formatPrice(l.product.price * l.qty, lang)}`),
      "",
      `${t.cart.subtotal}: ${formatPrice(subtotal, lang)}`,
      "",
      lang === "de" ? "Name und Lieferadresse:" : "Name and shipping address:",
      "",
    ].join("\n");
    return `mailto:${email}?subject=${encodeURIComponent(lang === "de" ? "Bestellung" : "Order")}&body=${encodeURIComponent(body)}`;
  };

  const checkout = async () => {
    setState("loading");
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ lang, items: lines.map(({ slug, size, qty }) => ({ slug, size, qty })) }),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data.url) {
        window.location.assign(data.url);
        return;
      }
      setState(data.error === "not_configured" ? "not-configured" : "error");
    } catch {
      setState("error");
    }
  };

  if (lines.length === 0) {
    return (
      <div className="py-10 text-center">
        <p className="text-lg">{t.cart.empty}</p>
        <Link href={`/${lang}/shop`} className="btn mt-6">
          {t.cart.toShop}
        </Link>
      </div>
    );
  }

  return (
    <div className="grid gap-10 md:grid-cols-[1.6fr_1fr] md:items-start">
      <ul className="divide-y-2 divide-ink/15 border-y-2 border-ink">
        <AnimatePresence initial={false}>
          {lines.map((l) => (
            <motion.li
              key={`${l.slug}-${l.size}`}
              layout
              className="flex items-center gap-4 py-4"
              exit={{ opacity: 0, x: -40, transition: { duration: 0.2 } }}
            >
              <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-xl border-2 border-ink bg-surface">
                {l.product.image && (
                  <Image src={l.product.image.src} alt="" fill sizes="96px" className="object-cover" />
                )}
              </div>
              <div className="min-w-0 flex-1">
                <Link href={`/${lang}/shop/${l.slug}`} className="font-display text-lg leading-tight hover:underline">
                  {l.product.title}
                </Link>
                <p className="text-sm text-ink/60">
                  {l.size !== "–" && <>{l.size} · </>}
                  {formatPrice(l.product.price, lang)}
                </p>
                <div className="mt-2 flex items-center gap-2" role="group" aria-label={t.cart.qty}>
                  <button
                    type="button"
                    onClick={() => cart.setQty(l.slug, l.size, l.qty - 1)}
                    className="grid h-8 w-8 place-items-center rounded-full border-2 border-ink hover:bg-accent"
                    aria-label="−1"
                  >
                    −
                  </button>
                  <span className="w-6 text-center tabular-nums" aria-live="polite">
                    {l.qty}
                  </span>
                  <button
                    type="button"
                    onClick={() => cart.setQty(l.slug, l.size, l.qty + 1)}
                    className="grid h-8 w-8 place-items-center rounded-full border-2 border-ink hover:bg-accent"
                    aria-label="+1"
                  >
                    +
                  </button>
                </div>
              </div>
              <p className="tabular-nums">{formatPrice(l.product.price * l.qty, lang)}</p>
              <button
                type="button"
                onClick={() => cart.setQty(l.slug, l.size, 0)}
                className="grid h-9 w-9 place-items-center rounded-full hover:bg-accent"
                aria-label={`${t.cart.remove}: ${l.product.title}`}
              >
                <CloseIcon className="h-5 w-5" />
              </button>
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>

      <div className="rounded-2xl border-2 border-ink bg-surface p-6 shadow-[6px_6px_0_var(--ink)]">
        <div className="flex justify-between font-display text-2xl">
          <span>{t.cart.subtotal}</span>
          <span className="tabular-nums">{formatPrice(subtotal, lang)}</span>
        </div>
        <p className="mt-2 text-sm text-ink/70">{t.cart.shippingNote}</p>
        <button
          type="button"
          onClick={checkout}
          disabled={state === "loading"}
          className="btn mt-6 w-full"
        >
          {state === "loading" ? t.cart.loading : t.cart.checkout}
        </button>
        <p className="mt-3 text-xs text-ink/60">
          {t.cart.legal}{" "}
          <Link href={`/${lang}/terms`} className="underline">
            {t.cart.terms}
          </Link>
          .
        </p>
        <AnimatePresence>
          {state === "not-configured" && (
            <motion.div
              className="mt-5 rounded-xl border-2 border-dashed border-ink p-4 text-sm"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              role="status"
            >
              <p>{t.cart.notConfigured}</p>
              <a href={mailto()} className="mt-2 inline-block font-semibold underline">
                {t.cart.orderByMail} →
              </a>
            </motion.div>
          )}
          {state === "error" && (
            <motion.p className="mt-4 text-sm text-red" role="alert" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              {t.cart.error}
            </motion.p>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
