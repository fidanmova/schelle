"use client";

import { motion } from "motion/react";
import { useSyncExternalStore, type MouseEvent } from "react";

import type { Dictionary } from "@/i18n/dictionaries";
import { BG_KEY, backgrounds, type Background } from "@/lib/types";

function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-bg"] });
  return () => observer.disconnect();
}

function apply(bg: Background) {
  document.documentElement.dataset.bg = bg;
  try {
    localStorage.setItem(BG_KEY, bg);
  } catch {
    // storage unavailable: the choice just isn't remembered
  }
}

/** Switch colour; where supported, flood it in as a circle from the clicked dot. */
function switchTo(bg: Background, e: MouseEvent<HTMLButtonElement>) {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduce || !document.startViewTransition) {
    apply(bg);
    return;
  }
  const rect = e.currentTarget.getBoundingClientRect();
  const x = rect.left + rect.width / 2;
  const y = rect.top + rect.height / 2;
  const r = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
  const transition = document.startViewTransition(() => apply(bg));
  transition.ready.then(() => {
    document.documentElement.animate(
      { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${r}px at ${x}px ${y}px)`] },
      { duration: 650, easing: "cubic-bezier(0.65, 0, 0.35, 1)", pseudoElement: "::view-transition-new(root)" },
    );
  });
}

const swatch: Record<Background, string> = {
  sand: "var(--sand)",
  rosa: "var(--rosa)",
  blush: "var(--blush)",
};

/** Three colour dots (sand, rosa, light pink) with a ring that slides to the chosen one. */
export function BgSwitch({ t, fallback, id = "bg" }: { t: Dictionary; fallback: Background; id?: string }) {
  const current = useSyncExternalStore(
    subscribe,
    () => (document.documentElement.dataset.bg as Background) || fallback,
    () => fallback,
  );

  return (
    <div
      role="radiogroup"
      aria-label={t.bg.label}
      className="flex items-center gap-1 rounded-full border-2 border-ink bg-bg p-1"
    >
      {backgrounds.map((bg) => {
        const active = current === bg;
        return (
          <button
            key={bg}
            type="button"
            role="radio"
            aria-checked={active}
            aria-label={t.bg[bg]}
            title={t.bg[bg]}
            onClick={(e) => !active && switchTo(bg, e)}
            className="group relative grid h-7 w-7 place-items-center rounded-full"
          >
            {active && (
              <motion.span
                layoutId={`${id}-ring`}
                className="absolute inset-0 rounded-full border-2 border-ink"
                transition={{ type: "spring", stiffness: 500, damping: 32 }}
              />
            )}
            <motion.span
              className="h-5 w-5 rounded-full border border-ink/50"
              style={{ backgroundColor: swatch[bg] }}
              whileHover={{ scale: 1.2, rotate: 15 }}
              whileTap={{ scale: 0.8 }}
            />
          </button>
        );
      })}
    </div>
  );
}
