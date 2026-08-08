"use client";

import { AnimatePresence, motion } from "framer-motion";

// A single flip-style digit. Purely presentational -- driven by whatever
// digit character its parent passes in.
export default function FlipDigit({ digit }) {
  return (
    <span className="relative inline-block w-[0.62em] h-[1em] overflow-hidden align-top">
      <AnimatePresence mode="popLayout">
        <motion.span
          key={digit}
          initial={{ y: "-100%", opacity: 0 }}
          animate={{ y: "0%", opacity: 1 }}
          exit={{ y: "100%", opacity: 0 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0 flex items-center justify-center"
        >
          {digit}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}
