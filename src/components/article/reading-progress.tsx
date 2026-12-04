"use client";

import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "motion/react";

/**
 * Bilah progres bacaan di bawah header — mengikuti scroll halaman.
 * Memakai scaleX (transform) + spring halus, bukan width, supaya tidak
 * memicu layout ulang. Saat prefers-reduced-motion aktif, spring
 * dimatikan (mengikuti scroll mentah). Bilah memudar masuk begitu
 * pengguna mulai menggulir.
 */
export function ReadingProgress() {
  const { scrollYProgress } = useScroll();
  const reduceMotion = useReducedMotion();
  const smooth = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 });
  const opacity = useTransform(scrollYProgress, [0, 0.02], [0, 1]);

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-x-0 top-(--site-header-height) z-20 h-1 bg-muted">
      <motion.div
        className="h-full origin-left bg-primary"
        style={{ scaleX: reduceMotion ? scrollYProgress : smooth, opacity }}
      />
    </div>
  );
}
