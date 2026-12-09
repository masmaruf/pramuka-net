"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { cn } from "@/lib/utils";

type FadeInProps = {
  children: ReactNode;
  /** Jeda sebelum animasi mulai (detik), untuk stagger berurutan. */
  delay?: number;
  /** Jarak naik awal (px). Hanya transform + opacity, tanpa layout ulang. */
  y?: number;
  className?: string;
  /** true = muncul saat elemen masuk viewport (sekali saja); false = animasi saat dimuat. */
  inView?: boolean;
};

const EASE = "cubic-bezier(0.22, 1, 0.36, 1)";

/**
 * Fade + naik halus yang TIDAK menyembunyikan konten di HTML server.
 * - Animasi saat dimuat (`inView` false): keyframes CSS murni (`.fade-up`), jalan sejak
 *   paint pertama tanpa menunggu JavaScript, sehingga LCP tidak tertahan hidrasi.
 * - `inView`: elemen yang sudah terlihat saat dimuat dibiarkan; hanya elemen di bawah
 *   lipatan yang disembunyikan setelah hidrasi lalu ditampilkan ketika masuk layar.
 * prefers-reduced-motion mematikan semuanya (konten langsung terlihat).
 */
export function FadeIn({ children, delay = 0, y = 16, className, inView = false }: FadeInProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!inView || !element) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (element.getBoundingClientRect().top < window.innerHeight) return;

    element.style.opacity = "0";
    element.style.transform = `translateY(${y}px)`;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        element.style.transition = `opacity 0.55s ${EASE} ${delay}s, transform 0.55s ${EASE} ${delay}s`;
        element.style.opacity = "";
        element.style.transform = "";
      },
      { rootMargin: "0px 0px -60px 0px" },
    );
    observer.observe(element);
    return () => {
      observer.disconnect();
      element.style.opacity = "";
      element.style.transform = "";
    };
  }, [inView, delay, y]);

  if (inView) return <div ref={ref} className={className}>{children}</div>;
  return (
    <div
      className={cn("fade-up", className)}
      style={{ animationDelay: `${delay}s`, ["--fade-y" as string]: `${y}px` }}
    >
      {children}
    </div>
  );
}
