"use client";

import type { ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";

// Kurva yang sama di semua animasi masuk: cepat di awal, melambat halus.
const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

type FadeInProps = {
  children: ReactNode;
  /** Jeda sebelum animasi mulai (detik) — untuk stagger berurutan. */
  delay?: number;
  /** Jarak naik awal (px). Hanya transform + opacity, tanpa layout ulang. */
  y?: number;
  className?: string;
  /** true = animasi saat elemen masuk viewport (sekali saja); false = saat mount. */
  inView?: boolean;
};

/**
 * Fade + naik halus. Hormati prefers-reduced-motion: bila aktif, render
 * div biasa tanpa animasi (konten langsung terlihat, tanpa kedip).
 */
export function FadeIn({ children, delay = 0, y = 16, className, inView = false }: FadeInProps) {
  const reduceMotion = useReducedMotion();
  if (reduceMotion) {
    return <div className={className}>{children}</div>;
  }
  const transition = { duration: 0.55, delay, ease: EASE };
  if (inView) {
    return (
      <motion.div
        className={className}
        initial={{ opacity: 0, y }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={transition}
      >
        {children}
      </motion.div>
    );
  }
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      animate={{ opacity: 1, y: 0 }}
      transition={transition}
    >
      {children}
    </motion.div>
  );
}
