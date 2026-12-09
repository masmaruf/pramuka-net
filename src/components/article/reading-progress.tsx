"use client";

import { useEffect, useRef } from "react";

/**
 * Bilah progres bacaan di bawah header, mengikuti scroll halaman. Memakai scaleX (transform)
 * lewat requestAnimationFrame, bukan width, supaya tidak memicu layout ulang. Transisi pendek
 * hanya berjalan bila pengguna tidak meminta prefers-reduced-motion. Bilah memudar masuk begitu
 * pengguna mulai menggulir.
 */
export function ReadingProgress() {
  const bar = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = bar.current;
    if (!element) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const progress = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      element.style.transform = `scaleX(${progress})`;
      element.style.opacity = String(Math.min(1, progress / 0.02));
    };
    const schedule = () => { if (!frame) frame = window.requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-x-0 top-(--site-header-height) z-20 h-1 bg-muted">
      <div ref={bar} className="h-full origin-left scale-x-0 bg-primary opacity-0 motion-safe:transition-transform motion-safe:duration-150" />
    </div>
  );
}
