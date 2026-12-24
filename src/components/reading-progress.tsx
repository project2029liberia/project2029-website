"use client";

import { useEffect, useRef } from "react";

export function ReadingProgress({ target }: { target: string }) {
  const bar = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = document.getElementById(target);
    if (!el) return;
    const update = () => {
      const { top, height } = el.getBoundingClientRect();
      const span = Math.max(height - window.innerHeight * 0.6, 1);
      const p = Math.min(Math.max((window.innerHeight * 0.25 - top) / span, 0), 1);
      if (bar.current) bar.current.style.transform = `scaleX(${p})`;
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [target]);
  return (
    <div aria-hidden="true" className="no-print fixed inset-x-0 top-0 z-50 h-1">
      <div ref={bar} className="h-full origin-left scale-x-0 bg-red" />
    </div>
  );
}
