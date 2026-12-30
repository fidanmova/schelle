"use client";

import { motion, useMotionValueEvent, useReducedMotion, useScroll } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

import type { Locale } from "@/i18n/config";

/**
 * Fixed logo in the top-left corner. It ducks up out of view while you
 * scroll down and bounces back down as soon as you scroll up.
 */
export function Logo({ lang }: { lang: Locale }) {
  const { scrollY } = useScroll();
  const reduce = useReducedMotion();
  const [hidden, setHidden] = useState(false);

  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    if (y < 80) setHidden(false);
    else if (y > prev + 4) setHidden(true);
    else if (y < prev - 4) setHidden(false);
  });

  return (
    <motion.div
      className="fixed top-3 left-3 z-50 md:top-5 md:left-6"
      initial={reduce ? false : { y: "-150%", rotate: -8 }}
      animate={hidden ? { y: "-160%", rotate: -6 } : { y: 0, rotate: 0 }}
      transition={
        hidden
          ? { duration: 0.25, ease: "easeIn" }
          : { type: "spring", stiffness: 380, damping: 11, mass: 0.9 }
      }
    >
      <Link href={`/${lang}`} aria-label="schelle040 — home" className="block">
        <motion.span
          className="block"
          whileHover={{ rotate: [0, -4, 4, -2, 0], scale: 1.06 }}
          whileTap={{ scale: 0.94 }}
          transition={{ duration: 0.5 }}
        >
          <Image
            src="/brand/logo.png"
            alt="schelle040"
            width={488}
            height={175}
            preload
            className="h-auto w-36 drop-shadow-[2px_3px_0_var(--accent)] md:w-56"
          />
        </motion.span>
      </Link>
    </motion.div>
  );
}
