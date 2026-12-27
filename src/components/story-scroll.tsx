"use client";

import { ChevronDown } from "lucide-react";
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";

/** The same condition as the pinned layout in globals.css. Otherwise the scenes simply stack. */
const PINNED = "(scripting: enabled) and (prefers-reduced-motion: no-preference) and (min-height: 34rem)";

const clamp = (v: number) => Math.min(1, Math.max(0, v));

export function StoryScroll({ chapters, children }: { chapters: string[]; children: ReactNode }) {
  const root = useRef<HTMLElement>(null);
  const last = chapters.length - 1;
  const [current, setCurrent] = useState(0);

  /** Scroll so that scene i is settled on screen. */
  const go = (i: number, behavior: ScrollBehavior = "smooth") => {
    const el = root.current!;
    const stage = el.firstElementChild as HTMLElement;
    const top = el.getBoundingClientRect().top + window.scrollY - parseFloat(getComputedStyle(stage).top);
    window.scrollTo({ top: top + (i / last) * (el.offsetHeight - stage.offsetHeight), behavior });
  };

  useEffect(() => {
    const el = root.current!;
    const stage = el.firstElementChild as HTMLElement;
    const scenes = [...el.querySelectorAll<HTMLElement>("[data-scene]")];
    const pinned = window.matchMedia(PINNED);
    let frame = 0;
    let shown = -1;
    let then = 0;

    const tick = (now: number) => {
      const run = el.offsetHeight - stage.offsetHeight;
      const u = clamp((parseFloat(getComputedStyle(stage).top) - el.getBoundingClientRect().top) / run) * last;
      // Flat while a scene is being read, steep between scenes.
      const k = Math.floor(u);
      const x = clamp((u - k - 0.2) / 0.6);
      const goal = k + x * x * (3 - 2 * x);
      const dt = Math.min(64, now - then);
      then = now;
      const next = shown < 0 || Math.abs(goal - shown) < 0.001 ? goal : shown + (goal - shown) * (1 - Math.exp(-dt / 110));
      if (next !== shown) {
        shown = next;
        el.style.setProperty("--s", (shown / last).toFixed(4));
        scenes.forEach((scene, i) => scene.style.setProperty("--e", i ? clamp(shown - i + 1).toFixed(4) : "1"));
        el.dataset.scene = String(Math.round(shown));
        setCurrent(Math.round(shown));
      }
      frame = requestAnimationFrame(tick);
    };

    const start = () => {
      cancelAnimationFrame(frame);
      shown = -1;
      if (pinned.matches) frame = requestAnimationFrame(tick);
    };

    // Keyboard users reach a covered scene by tabbing, so bring it up.
    const onFocus = (e: FocusEvent) => {
      const i = scenes.findIndex((s) => s.contains(e.target as Node));
      if (pinned.matches && i >= 0 && (e.target as HTMLElement).matches(":focus-visible")) go(i, "instant");
    };

    start();
    pinned.addEventListener("change", start);
    el.addEventListener("focusin", onFocus);
    return () => {
      cancelAnimationFrame(frame);
      pinned.removeEventListener("change", start);
      el.removeEventListener("focusin", onFocus);
    };
    // go() only reads the ref and the fixed scene count.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [last]);

  return (
    <section ref={root} aria-label="The story" data-scene="0" className="story" style={{ "--scenes": chapters.length } as CSSProperties}>
      <div className="story-stage">
        {children}
        {/* The baton: one thing carried through every chapter. */}
        <nav aria-label="Story chapters" className="story-track">
          <span aria-hidden="true" className="story-baton" />
          {chapters.map((name, i) => (
            <button key={name} type="button" aria-current={i === current ? "step" : undefined} onClick={() => go(i)}>
              <span className="sr-only">{name}</span>
            </button>
          ))}
        </nav>
        <p aria-hidden="true" className="story-label t-kicker">{current + 1} / {chapters.length} · {chapters[current]}</p>
        <button type="button" className="story-cue t-kicker" onClick={() => go(1)}>
          Scroll <ChevronDown aria-hidden="true" size={16} />
        </button>
      </div>
    </section>
  );
}
