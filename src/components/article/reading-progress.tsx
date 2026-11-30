"use client";

import { useEffect, useState } from "react";

export function ReadingProgress() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    function handleScroll() {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(docHeight > 0 ? Math.min((scrollTop / docHeight) * 100, 100) : 0);
    }

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  if (progress === 0) return null;

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-x-0 top-(--site-header-height) z-20 h-1 bg-muted">
      <div
        className="h-full bg-primary transition-[width] duration-100 motion-reduce:transition-none"
        style={{ width: `${progress}%` }}
      />
    </div>
  );
}
