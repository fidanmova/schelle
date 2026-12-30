"use client";

import { motion, useReducedMotion } from "motion/react";

/** Pops in tilted, then wobbles when hovered. */
export function Wobble({ children }: { children: React.ReactNode }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      initial={reduce ? false : { scale: 0.8, rotate: -8, opacity: 0 }}
      animate={{ scale: 1, rotate: -2, opacity: 1 }}
      whileHover={reduce ? undefined : { rotate: [-2, 2, -3, 1, -2], transition: { duration: 0.6 } }}
      transition={{ type: "spring", stiffness: 160, damping: 12 }}
    >
      {children}
    </motion.div>
  );
}
