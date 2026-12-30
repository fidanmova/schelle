"use client";

import { motion, useReducedMotion } from "motion/react";

/**
 * On every page change a colour curtain sweeps up and away, and the page
 * slides in under it.
 */
export default function Template({ children }: { children: React.ReactNode }) {
  const reduce = useReducedMotion();
  if (reduce) return <>{children}</>;
  return (
    <>
      <motion.div
        aria-hidden
        className="pointer-events-none fixed inset-x-0 -top-[10vh] z-[70] h-[120vh] rounded-b-[50%_8vh] bg-accent"
        initial={{ y: "0%" }}
        animate={{ y: "-110%" }}
        transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
      />
      <motion.div
        initial={{ opacity: 0, y: 60 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
      >
        {children}
      </motion.div>
    </>
  );
}
