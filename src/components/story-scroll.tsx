"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

/**
 * Native scrolling throughout. Each chapter is a poster that slides up over the
 * one before it. A tab bar says where you are.
 */
export function StoryScroll({ chapters, children }: { chapters: string[]; children: ReactNode }) {
  const root = useRef<HTMLElement>(null);
  const bar = useRef<HTMLElement>(null);
  const [current, setCurrent] = useState(0);

  // Scenes stick on top of one another, so their place on the page is worked out from their heights.
  const places = () => {
    // A queued frame or observer can still fire while the page is being left.
    const body = root.current?.querySelector(".story-body");
    if (!body) return [];
    let top = body.getBoundingClientRect().top + window.scrollY;
    return [...body.querySelectorAll<HTMLElement>(".story-scene")].map((scene) => {
      const place = { scene, top };
      top += scene.offsetHeight;
      return place;
    });
  };
  const header = () => parseFloat(getComputedStyle(document.documentElement).fontSize) * 7.5;

  const go = (i: number) => {
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: places()[i]!.top - header(), behavior: calm ? "instant" : "smooth" });
  };

  useEffect(() => {
    const el = root.current!;
    let frame = 0;
    const read = () => {
      frame = 0;
      const line = window.scrollY + window.innerHeight * 0.6;
      setCurrent(Math.max(0, places().findLastIndex((p) => p.top < line)));
    };
    const queue = () => { frame ||= requestAnimationFrame(read); };
    const measure = () => {
      // A poster taller than the screen sticks only once its foot has been seen.
      for (const { scene } of places()) scene.style.setProperty("--stick", `${Math.min(header(), window.innerHeight - scene.offsetHeight)}px`);
      queue();
    };
    // Keyboard focus must never sit under the next poster.
    const reveal = (event: FocusEvent) => {
      const target = event.target as HTMLElement;
      const scene = target.closest(".story-scene");
      const next = scene?.nextElementSibling;
      if (scene && next && next.getBoundingClientRect().top < target.getBoundingClientRect().bottom) go([...scene.parentElement!.children].indexOf(scene));
    };
    const sizes = new ResizeObserver(measure);
    el.querySelectorAll(".story-scene").forEach((scene) => sizes.observe(scene));
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", measure);
    el.addEventListener("focusin", reveal);
    return () => {
      cancelAnimationFrame(frame);
      sizes.disconnect();
      window.removeEventListener("scroll", queue);
      window.removeEventListener("resize", measure);
      el.removeEventListener("focusin", reveal);
    };
    // Everything used here reads from refs, so this runs once.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    // Keep the active tab in view where the bar scrolls sideways, without moving the page.
    const list = bar.current!;
    const tab = list.children[current] as HTMLElement;
    list.scrollTo({ left: tab.offsetLeft - (list.clientWidth - tab.offsetWidth) / 2 });
  }, [current]);

  return (
    <section ref={root} aria-label="The story" data-scene={current} className="story">
      <nav ref={bar} aria-label="Story chapters" className="story-tabs">
        {chapters.map((name, i) => (
          <button key={name} type="button" aria-current={i === current ? "step" : undefined} onClick={() => go(i)}>
            <span aria-hidden="true" className="tabular-nums">{String(i + 1).padStart(2, "0")}</span>
            {name}
          </button>
        ))}
      </nav>
      <div className="story-body">
        {children}
      </div>
    </section>
  );
}
