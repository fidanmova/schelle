"use client";

import { AnimatePresence, motion } from "motion/react";
import Image from "next/image";
import { useEffect } from "react";

import { ArrowIcon, CloseIcon } from "@/components/Icons";
import type { Dictionary } from "@/i18n/dictionaries";
import type { Work } from "@/lib/types";

/** Full-screen view of one work with prev/next, keyboard and swipe. */
export function Lightbox({
  works,
  index,
  onIndex,
  t,
}: {
  works: Work[];
  index: number | null;
  onIndex: (i: number | null) => void;
  t: Dictionary;
}) {
  const work = index === null ? null : works[index];
  const go = (d: number) => index !== null && onIndex((index + d + works.length) % works.length);

  useEffect(() => {
    if (index === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onIndex(null);
      if (e.key === "ArrowRight") onIndex((index + 1) % works.length);
      if (e.key === "ArrowLeft") onIndex((index - 1 + works.length) % works.length);
    };
    window.addEventListener("keydown", onKey);
    const overflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = overflow;
    };
  }, [index, works.length, onIndex]);

  return (
    <AnimatePresence>
      {work && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={work.title}
          className="fixed inset-0 z-[60] flex flex-col bg-bg/95 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          data-lenis-prevent
        >
          <div className="flex justify-end p-3">
            <button
              type="button"
              onClick={() => onIndex(null)}
              className="grid h-12 w-12 place-items-center rounded-full border-2 border-ink bg-accent"
              aria-label={t.home.close}
              autoFocus
            >
              <CloseIcon className="h-6 w-6" />
            </button>
          </div>

          <div className="relative flex min-h-0 flex-1 items-center justify-center px-4 md:px-20">
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.div
                key={work.id}
                className="relative h-full w-full"
                initial={{ opacity: 0, scale: 0.9, rotate: -2 }}
                animate={{ opacity: 1, scale: 1, rotate: 0 }}
                exit={{ opacity: 0, scale: 0.9, rotate: 2 }}
                transition={{ type: "spring", stiffness: 220, damping: 22 }}
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.5}
                onDragEnd={(_, info) => {
                  if (info.offset.x < -80) go(1);
                  else if (info.offset.x > 80) go(-1);
                }}
              >
                <Image
                  src={work.image.src}
                  alt={work.image.alt}
                  fill
                  sizes="100vw"
                  className="object-contain"
                  draggable={false}
                />
              </motion.div>
            </AnimatePresence>
            {works.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={() => go(-1)}
                  className="absolute left-2 grid h-12 w-12 place-items-center rounded-full border-2 border-ink bg-bg transition-colors hover:bg-accent md:left-6"
                  aria-label={t.home.prev}
                >
                  <ArrowIcon className="h-6 w-6 rotate-180" />
                </button>
                <button
                  type="button"
                  onClick={() => go(1)}
                  className="absolute right-2 grid h-12 w-12 place-items-center rounded-full border-2 border-ink bg-bg transition-colors hover:bg-accent md:right-6"
                  aria-label={t.home.next}
                >
                  <ArrowIcon className="h-6 w-6" />
                </button>
              </>
            )}
          </div>

          <p className="px-4 py-5 text-center">
            <span className="font-display text-xl">{work.title}</span>
            <span className="text-ink/60">
              {work.caption && <> — {work.caption}</>}
              {work.year && <>, {work.year}</>}
              <span className="ml-3 tabular-nums">
                {index! + 1} / {works.length}
              </span>
            </span>
          </p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
