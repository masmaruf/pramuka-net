"use client";

import type { ReactNode } from "react";
import { MotionConfig } from "motion/react";

/**
 * Jaminan global: bila pengguna mengatur prefers-reduced-motion di
 * sistemnya, semua animasi motion (transform/layout) dimatikan otomatis.
 */
export function MotionConfigProvider({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
