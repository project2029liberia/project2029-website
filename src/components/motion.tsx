"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

/**
 * One observer for every [data-reveal] element, so page content stays server
 * rendered. Each element reveals once. Only content still below the screen is
 * ever hidden, so nothing visible on arrival waits for JavaScript.
 */
export function RevealObserver() {
  const pathname = usePathname();
  const first = useRef(pathname);

  useEffect(() => {
    if (pathname !== first.current) document.documentElement.classList.add("navigated");
  }, [pathname]);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting && e.boundingClientRect.top > 0) continue;
          e.target.setAttribute("data-in", "");
          io.unobserve(e.target);
        }
      },
      { rootMargin: "0px 0px -8% 0px" },
    );
    const scan = () =>
      document.querySelectorAll("[data-reveal]:not([data-in])").forEach((el) => {
        if (!el.hasAttribute("data-wait")) {
          if (el.getBoundingClientRect().top < window.innerHeight) return el.setAttribute("data-in", "");
          el.setAttribute("data-wait", "");
        }
        io.observe(el);
      });
    scan();
    const mo = new MutationObserver(scan);
    mo.observe(document.body, { childList: true, subtree: true });
    return () => {
      io.disconnect();
      mo.disconnect();
    };
  }, []);

  return null;
}
