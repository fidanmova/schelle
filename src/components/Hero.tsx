"use client";

import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from "motion/react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";

import type { Pic } from "@/lib/types";

const ease = [0.22, 1, 0.36, 1] as const;

/**
 * Big stacked words that rise out of their lines, a box of work that wipes
 * from picture to picture, and lines that drift apart while scrolling.
 */
export function Hero({ lines, intro, images, scrollLabel }: { lines: string[]; intro: string; images: Pic[]; scrollLabel: string }) {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const boxY = useTransform(scrollYProgress, [0, 1], [0, -160]);
  const boxRotate = useTransform(scrollYProgress, [0, 1], [3, -6]);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (reduce || images.length < 2) return;
    const id = setInterval(() => setIndex((i) => (i + 1) % images.length), 2600);
    return () => clearInterval(id);
  }, [reduce, images.length]);

  const img = images[index];

  return (
    <section ref={ref} className="relative mb-16 overflow-x-clip md:mb-24" aria-label={lines.join(" ")}>
      {img && (
        <motion.div
          className="absolute top-2 right-0 z-0 w-[46vw] max-w-[440px] md:top-0 md:right-[4%] md:w-[34vw]"
          style={reduce ? undefined : { y: boxY, rotate: boxRotate }}
          initial={reduce ? false : { opacity: 0, scale: 0.6, rotate: 12 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.5, ease }}
        >
          <div className="relative aspect-[4/5] overflow-hidden rounded-2xl border-2 border-ink bg-surface shadow-[8px_8px_0_var(--ink)]">
            <AnimatePresence initial={false}>
              <motion.div
                key={img.src}
                className="absolute inset-0"
                initial={{ clipPath: "inset(100% 0% 0% 0%)" }}
                animate={{ clipPath: "inset(0% 0% 0% 0%)" }}
                transition={{ duration: 0.8, ease }}
              >
                <motion.div
                  className="absolute inset-0"
                  initial={{ scale: 1.3 }}
                  animate={{ scale: 1 }}
                  transition={{ duration: 1.4, ease }}
                >
                  <Image src={img.src} alt="" fill sizes="(min-width: 768px) 34vw, 46vw" preload={index === 0} className="object-cover" />
                </motion.div>
              </motion.div>
            </AnimatePresence>
          </div>
        </motion.div>
      )}

      <h1 className="sticker-text relative z-10 pt-4 font-display text-[clamp(3.6rem,13vw,12rem)] leading-[0.86] tracking-tight">
        {lines.map((line, i) => (
          <HeroLine key={i} i={i} progress={scrollYProgress} reduce={!!reduce} last={i === lines.length - 1}>
            {line}
          </HeroLine>
        ))}
      </h1>

      <div className="relative z-10 mt-8 flex flex-wrap items-end justify-between gap-6">
        <motion.p
          className="max-w-md text-lg md:text-xl"
          initial={reduce ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9, duration: 0.7, ease }}
        >
          {intro}
        </motion.p>
        <motion.span
          aria-hidden
          className="flex items-center gap-2 font-display text-lg"
          initial={reduce ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
        >
          {scrollLabel}
          <motion.span
            className="grid h-10 w-10 place-items-center rounded-full border-2 border-ink"
            animate={reduce ? undefined : { y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 1.6, ease: "easeInOut" }}
          >
            ↓
          </motion.span>
        </motion.span>
      </div>
    </section>
  );
}

function HeroLine({
  children,
  i,
  progress,
  reduce,
  last,
}: {
  children: string;
  i: number;
  progress: MotionValue<number>;
  reduce: boolean;
  last: boolean;
}) {
  const dir = i % 2 ? -1 : 1;
  const x = useTransform(progress, [0, 1], [0, dir * (80 + i * 60)]);
  return (
    <motion.span className="block" style={reduce ? undefined : { x }}>
      <span className="block overflow-hidden pb-[0.06em]" style={{ paddingLeft: `${(i % 2) * 6}vw` }}>
        <motion.span
          className={`inline-block ${last ? "text-blue" : ""}`}
          initial={reduce ? false : { y: "105%", rotate: 4 }}
          animate={{ y: 0, rotate: 0 }}
          transition={{ duration: 0.9, delay: 0.15 + i * 0.12, ease }}
        >
          {children}
        </motion.span>
      </span>
    </motion.span>
  );
}
