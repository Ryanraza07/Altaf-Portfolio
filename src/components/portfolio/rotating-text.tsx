"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";

type RotatingTextProps = {
  items: string[];
};

export function RotatingText({ items }: RotatingTextProps) {
  const [index, setIndex] = useState(0);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (reduceMotion || items.length <= 1) {
      return;
    }

    const interval = window.setInterval(() => {
      setIndex((current) => (current + 1) % items.length);
    }, 2400);

    return () => window.clearInterval(interval);
  }, [items.length, reduceMotion]);

  return (
    <span className="relative inline-flex min-h-[1.3em] min-w-[13ch] align-middle">
      <span className="invisible">{items[0]}</span>
      <AnimatePresence mode="wait">
        <motion.span
          key={items[index]}
          className="absolute inset-0 gradient-text"
          initial={reduceMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
          animate={reduceMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
          exit={reduceMotion ? { opacity: 1 } : { opacity: 0, y: -18 }}
          transition={{ duration: 0.35, ease: "easeOut" }}
        >
          {items[index]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}
