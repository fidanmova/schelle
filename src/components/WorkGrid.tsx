"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import Image from "next/image";
import { useState } from "react";

import { Lightbox } from "@/components/Lightbox";
import type { Dictionary } from "@/i18n/dictionaries";
import type { Work, WorkKind } from "@/lib/types";

const tilts = [-2, 1.5, -1, 2, -1.5, 1];

/** Masonry overview of all work, a filter by kind and a lightbox. */
export function WorkGrid({ works, t }: { works: Work[]; t: Dictionary }) {
  const reduce = useReducedMotion();
  const [filter, setFilter] = useState<WorkKind | "all">("all");
  const [open, setOpen] = useState<number | null>(null);

  const kinds = Array.from(new Set(works.map((w) => w.kind).filter(Boolean))) as WorkKind[];
  const shown = filter === "all" ? works : works.filter((w) => w.kind === filter);

  return (
    <>
      {kinds.length > 1 && (
        <div className="mb-10 flex flex-wrap justify-center gap-2" role="group" aria-label="Filter">
          {(["all", ...kinds] as const).map((k) => (
            <button
              key={k}
              type="button"
              onClick={() => setFilter(k)}
              aria-pressed={filter === k}
              className={`rounded-full border-2 border-ink px-4 py-1 font-display text-lg transition-[background-color,transform] hover:-rotate-2 ${
                filter === k ? "bg-ink text-bg" : "hover:bg-accent"
              }`}
            >
              {k === "all" ? t.home.filterAll : t.kinds[k]}
            </button>
          ))}
        </div>
      )}

      <div className="columns-1 gap-6 sm:columns-2 lg:columns-3 xl:columns-4">
        <AnimatePresence mode="popLayout">
          {shown.map((w, i) => (
            <motion.figure
              key={w.id}
              layout
              className="mb-8 break-inside-avoid"
              initial={reduce ? false : "hidden"}
              whileInView="shown"
              exit={{ opacity: 0, scale: 0.9 }}
              viewport={{ once: true, amount: 0.2 }}
            >
              <motion.button
                type="button"
                onClick={() => setOpen(i)}
                className="group block w-full cursor-zoom-in text-left"
                whileHover={reduce ? undefined : { rotate: tilts[(i + 2) % tilts.length], y: -6 }}
                transition={{ type: "spring", stiffness: 300, damping: 15 }}
                aria-label={w.title}
              >
                <motion.span
                  className="block overflow-hidden rounded-lg transition-shadow duration-200 group-hover:shadow-[7px_7px_0_0_var(--accent)]"
                  variants={{
                    hidden: { clipPath: "inset(100% 0% 0% 0%)" },
                    shown: { clipPath: "inset(0% 0% 0% 0%)" },
                  }}
                  transition={{ duration: 0.9, delay: (i % 4) * 0.08, ease: [0.22, 1, 0.36, 1] }}
                >
                  <motion.span
                    className="block"
                    variants={{ hidden: { scale: 1.25 }, shown: { scale: 1 } }}
                    transition={{ duration: 1.3, delay: (i % 4) * 0.08, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <Image
                      src={w.image.src}
                      alt={w.image.alt}
                      width={w.image.width}
                      height={w.image.height}
                      sizes="(min-width: 1280px) 25vw, (min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                      placeholder={w.image.blur ? "blur" : "empty"}
                      blurDataURL={w.image.blur}
                      preload={i < 2}
                      className="h-auto w-full"
                    />
                  </motion.span>
                </motion.span>
              </motion.button>
              <motion.figcaption
                className="mt-2 text-sm leading-snug text-ink/60"
                variants={{ hidden: { opacity: 0, y: 10 }, shown: { opacity: 1, y: 0 } }}
                transition={{ duration: 0.5, delay: 0.4 + (i % 4) * 0.08 }}
              >
                <span className="text-ink">{w.title}</span>
                {w.caption && <> — {w.caption}</>}
                {w.year && <>, {w.year}</>}
              </motion.figcaption>
            </motion.figure>
          ))}
        </AnimatePresence>
      </div>

      <Lightbox works={shown} index={open} onIndex={setOpen} t={t} />
    </>
  );
}
