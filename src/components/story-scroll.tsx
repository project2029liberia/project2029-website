"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";

/**
 * Native scrolling throughout. The words move; on wide screens the picture stays
 * and changes with the chapter being read. A tab bar says where you are.
 */
export function StoryScroll({ chapters, children }: { chapters: string[]; children: ReactNode }) {
  const root = useRef<HTMLElement>(null);
  const bar = useRef<HTMLElement>(null);
  const [current, setCurrent] = useState(0);

  const go = (i: number) => {
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    root.current!.querySelectorAll("[data-words]")[i]?.scrollIntoView({ block: "center", behavior: calm ? "instant" : "smooth" });
  };

  useEffect(() => {
    const el = root.current!;
    const words = [...el.querySelectorAll("[data-words]")];
    let frame = 0;
    const read = () => {
      frame = 0;
      // The chapter being read is the last one whose words have passed 60% of the screen.
      const line = window.innerHeight * 0.6;
      setCurrent(Math.max(0, words.findLastIndex((w) => w.getBoundingClientRect().top < line)));
    };
    const queue = () => { frame ||= requestAnimationFrame(read); };
    read();
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", queue);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", queue);
      window.removeEventListener("resize", queue);
    };
  }, []);

  useEffect(() => {
    root.current!.querySelectorAll("[data-art]").forEach((art, i) => art.toggleAttribute("data-on", i === current));
    // Keep the active tab in view where the bar scrolls sideways, without moving the page.
    const list = bar.current!;
    const tab = list.children[current] as HTMLElement;
    list.scrollTo({ left: tab.offsetLeft - (list.clientWidth - tab.offsetWidth) / 2 });
  }, [current]);

  return (
    <section ref={root} aria-label="The story" data-scene={current} className="story" style={{ "--scenes": chapters.length } as CSSProperties}>
      <nav ref={bar} aria-label="Story chapters" className="story-tabs">
        {chapters.map((name, i) => (
          <button key={name} type="button" aria-current={i === current ? "step" : undefined} onClick={() => go(i)}>
            <span aria-hidden="true" className="tabular-nums">{String(i + 1).padStart(2, "0")}</span>
            {name}
          </button>
        ))}
      </nav>
      <div className="story-body wrap">
        {children}
      </div>
    </section>
  );
}
