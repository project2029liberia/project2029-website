"use client";

import { usePathname } from "next/navigation";
import { useEffect, useLayoutEffect, useRef } from "react";
import { CHAIR_BODY, CHAIR_LINES, GOLD, NAVY, seats, toneColours, type Form, type Seat, type Tone } from "@/lib/chairs";

const useBeforePaint = typeof window === "undefined" ? useEffect : useLayoutEffect;
const STEP = 1000 / 60;

interface Mover extends Seat { vx: number; vy: number; /** steps to wait before setting off */ wait: number }
interface Look { bg: string; chair: string; shade: string }

const mix = (a: string, b: string, t: number) =>
  `rgb(${[1, 3, 5].map((i) => Math.round(parseInt(a.slice(i, i + 2), 16) * (1 - t) + parseInt(b.slice(i, i + 2), 16) * t)).join(" ")})`;

/** Moves the seventy-three chairs. One canvas over the page, shown only while they travel. */
class Flight {
  private g: CanvasRenderingContext2D;
  private body = new Path2D(CHAIR_BODY);
  private lines = new Path2D(CHAIR_LINES);
  private calm = window.matchMedia("(prefers-reduced-motion: reduce)");
  /** Where the chairs last rested, and what they looked like. */
  private at: HTMLElement | null = null;
  private form = "";
  private rest: Seat[] = [];
  private look: Look = toneColours.navy;
  private from: Look = toneColours.navy;
  private movers: Mover[] = [];
  private frame = 0;
  private clock = 0;
  private spare = 0;
  private steps = 0;
  private hold: { x: number; y: number } | null = null;
  private letGo = 0;
  private off = new AbortController();

  constructor(private canvas: HTMLCanvasElement) {
    this.g = canvas.getContext("2d")!;
    const { signal } = this.off;
    let queued = false;
    const look = () => {
      if (queued) return;
      queued = true;
      requestAnimationFrame(() => { queued = false; this.follow(); });
    };
    window.addEventListener("scroll", look, { passive: true, signal });
    window.addEventListener("resize", look, { signal });
    // Sent when a picture changes in place, as on Did You Know?
    window.addEventListener("chairs:change", () => this.follow(), { signal });
    this.calm.addEventListener("change", () => this.arrive(), { signal });
    document.addEventListener("pointerdown", (e) => this.grab(e), { signal });
    document.addEventListener("keydown", (e) => this.nudge(e), { signal });
    document.addEventListener("focusin", (e) => this.uncover(e), { signal });
  }

  /** A step that has been slid over must come back into view when focus returns to it. */
  private uncover(e: FocusEvent) {
    const target = e.target as Element;
    const step = target.closest("[data-step]");
    const cover = step?.nextElementSibling?.getBoundingClientRect().top ?? Infinity;
    if (!step || cover >= target.getBoundingClientRect().bottom) return;
    let top = step.parentElement!.getBoundingClientRect().top + window.scrollY - step.getBoundingClientRect().top;
    for (let el = step.previousElementSibling; el; el = el.previousElementSibling) top += (el as HTMLElement).offsetHeight;
    window.scrollTo({ top, behavior: "instant" });
  }

  stop() {
    this.off.abort();
    cancelAnimationFrame(this.frame);
    clearTimeout(this.letGo);
    document.querySelectorAll("[data-away]").forEach((el) => el.removeAttribute("data-away"));
  }

  private places = () => [...document.querySelectorAll<HTMLElement>("[data-chairs]")].filter((el) => el.offsetWidth > 0);

  /** Screen positions for a picture, wherever it is right now. */
  private seatsIn(el: HTMLElement): Seat[] {
    const box = el.dataset.box!.split(" ").map(Number) as [number, number];
    const r = el.getBoundingClientRect();
    const k = r.width / box[0];
    return seats(el.dataset.chairs as Form, box).map((p) => ({ x: r.left + p.x * k, y: r.top + p.y * k, a: p.a, s: p.s * k }));
  }

  /** Whichever picture is nearest the middle of the screen has the chairs. */
  follow() {
    const places = this.places();
    const middle = window.innerHeight / 2;
    let next: HTMLElement | null = null;
    let best = Infinity;
    for (const el of places) {
      const r = el.getBoundingClientRect();
      // On Home each step slides over the one before, so only the uncovered part counts.
      const cover = el.closest("[data-step]")?.nextElementSibling?.getBoundingClientRect().top ?? Infinity;
      const bottom = Math.min(r.bottom, cover);
      const d = Math.abs((r.top + bottom) / 2 - middle);
      if (bottom > Math.max(r.top, 0) && r.top < window.innerHeight && d < best) [next, best] = [el, d];
    }
    if (this.hold) return;
    if (!next) {
      // Nothing in view: remember where they were, so they return from that side.
      if (this.at?.isConnected && !this.frame) this.rest = this.seatsIn(this.at);
      return;
    }
    const first = !this.at;
    const same = next === this.at && next.dataset.chairs === this.form;
    if (same) {
      if (!this.frame) this.rest = this.seatsIn(next);
      return;
    }
    this.at = next;
    this.form = next.dataset.chairs!;
    const look = toneColours[next.dataset.tone as Tone];
    if (first || this.calm.matches) {
      this.look = look;
      this.rest = this.seatsIn(next);
      if (!this.calm.matches) this.claim(places, next);
      return;
    }
    this.claim(places, null);
    this.from = this.look;
    this.look = look;
    this.lift((i) => Math.floor((i * 37) % 73 / 5));
  }

  /** Only one picture may hold the chairs; the others wait empty. */
  private claim(places: HTMLElement[], owner: HTMLElement | null) {
    for (const el of places) el.toggleAttribute("data-away", el !== owner);
  }

  private lift(wait: (i: number) => number) {
    if (!this.frame) {
      const edge = 160;
      const clamp = (v: number, max: number) => Math.min(max + edge, Math.max(-edge, v));
      this.movers = this.rest.map((p, i) => ({ ...p, x: clamp(p.x, innerWidth), y: clamp(p.y, innerHeight), vx: 0, vy: 0, wait: wait(i) }));
    }
    this.steps = 0;
    this.clock = performance.now();
    this.spare = 0;
    this.canvas.hidden = false;
    if (!this.frame) this.frame = requestAnimationFrame(this.tick);
  }

  private arrive() {
    cancelAnimationFrame(this.frame);
    this.frame = 0;
    this.hold = null;
    this.canvas.hidden = true;
    if (!this.at?.isConnected) return;
    this.rest = this.seatsIn(this.at);
    if (this.calm.matches) document.querySelectorAll("[data-away]").forEach((el) => el.removeAttribute("data-away"));
    else this.claim(this.places(), this.at);
  }

  private tick = (now: number) => {
    this.frame = 0;
    if (!this.at?.isConnected) return this.arrive();
    const goal = this.seatsIn(this.at);
    // Fixed steps, so the pace is the same on every screen; after a long pause, just carry on.
    this.spare = Math.min(this.spare + now - this.clock, STEP * 4);
    this.clock = now;
    let moving = true;
    while (this.spare >= STEP) {
      this.spare -= STEP;
      this.steps++;
      moving = this.step(goal);
    }
    if ((!moving && !this.hold) || this.steps > 240 && !this.hold) return this.arrive();
    this.draw();
    this.frame = requestAnimationFrame(this.tick);
  };

  private step(goal: Seat[]) {
    const held = this.hold;
    const room = goal[0]!.s * 1.55;
    let moving = false;
    this.movers.forEach((m, i) => {
      if (m.wait > 0) { m.wait--; moving = true; return; }
      const p = goal[i]!;
      let { x, y } = held && i === 0 ? held : p;
      if (held && i > 0) {
        const d = Math.hypot(x - held.x, y - held.y) || 1;
        if (d < room) {
          const push = (room * 0.62 + d * 0.38) / d;
          x = held.x + (x - held.x) * push;
          y = held.y + (y - held.y) * push;
        }
      }
      const pull = held && i === 0 ? 0.3 : 0.055;
      m.vx = (m.vx + (x - m.x) * pull) * 0.76;
      m.vy = (m.vy + (y - m.y) * pull) * 0.76;
      m.x += m.vx;
      m.y += m.vy;
      const turn = Math.atan2(Math.sin(p.a - m.a), Math.cos(p.a - m.a));
      m.a += turn * 0.13;
      m.s += (p.s - m.s) * 0.13;
      if (Math.hypot(x - m.x, y - m.y) > 0.4 || Math.abs(turn) > 0.02 || Math.abs(m.vx) + Math.abs(m.vy) > 0.15) moving = true;
    });
    return moving;
  }

  private draw() {
    const { g, canvas, movers } = this;
    const dpr = Math.min(window.devicePixelRatio, 2);
    const [w, h] = [Math.round(canvas.clientWidth * dpr), Math.round(canvas.clientHeight * dpr)];
    if (canvas.width !== w || canvas.height !== h) [canvas.width, canvas.height] = [w, h];
    g.setTransform(1, 0, 0, 1, 0, 0);
    g.clearRect(0, 0, w, h);
    const t = Math.min(1, this.steps / 12);
    const [chair, bg, shade] = (["chair", "bg", "shade"] as const).map((k) => mix(this.from[k], this.look[k], t)) as [string, string, string];
    const place = (m: Mover, dx: number, dy: number) => {
      const [c, s, k] = [Math.cos(m.a), Math.sin(m.a), (m.s / 100) * dpr];
      g.setTransform(c * k, s * k, -s * k, c * k, (m.x + dx) * dpr, (m.y + dy) * dpr);
      g.translate(-50, -50);
    };
    g.lineCap = "round";
    g.lineWidth = 4.5;
    g.fillStyle = shade;
    for (let i = 1; i < movers.length; i++) { const m = movers[i]!; place(m, m.s * 0.09, m.s * 0.11); g.fill(this.body); }
    g.fillStyle = chair;
    g.strokeStyle = bg;
    for (let i = 1; i < movers.length; i++) { place(movers[i]!, 0, 0); g.fill(this.body); g.stroke(this.lines); }
    const gold = movers[0]!;
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
    g.beginPath();
    g.arc(gold.x, gold.y, gold.s * 0.84, 0, Math.PI * 2);
    if (this.look.bg === NAVY || this.look.bg === toneColours.ink.bg) { g.strokeStyle = GOLD; g.lineWidth = Math.max(1.5, gold.s * 0.06); g.stroke(); }
    else { g.fillStyle = NAVY; g.fill(); }
    place(gold, 0, 0);
    g.fillStyle = GOLD;
    g.strokeStyle = NAVY;
    g.lineWidth = 4.5;
    g.fill(this.body);
    g.stroke(this.lines);
  }

  /** Picks up the gold chair of this picture, bringing the others with it. */
  private take(el: HTMLElement) {
    const place = el.closest<HTMLElement>("[data-chairs]")!;
    if (this.frame && this.at !== place) this.arrive();
    this.at = place;
    this.form = place.dataset.chairs!;
    this.look = this.from = toneColours[place.dataset.tone as Tone];
    this.rest = this.seatsIn(place);
    place.setAttribute("data-away", "");
    this.lift(() => 0);
  }

  private release = () => {
    this.hold = null;
    this.steps = 0;
    if (this.calm.matches) this.arrive();
  };

  private grab(e: PointerEvent) {
    const handle = (e.target as Element).closest?.<HTMLElement>("[data-grab]");
    if (!handle || e.button !== 0) return;
    const start = { x: e.clientX, y: e.clientY };
    const drag = new AbortController();
    const { signal } = drag;
    handle.setPointerCapture(e.pointerId);
    handle.addEventListener("pointermove", (m) => {
      if (!this.hold) {
        if (Math.hypot(m.clientX - start.x, m.clientY - start.y) < 4) return;
        this.take(handle);
      }
      this.hold = { x: m.clientX, y: m.clientY };
    }, { signal });
    const end = () => { drag.abort(); if (this.hold) this.release(); };
    handle.addEventListener("pointerup", end, { signal });
    handle.addEventListener("pointercancel", end, { signal });
  }

  private nudge(e: KeyboardEvent) {
    const by = { ArrowLeft: [-32, 0], ArrowRight: [32, 0], ArrowUp: [0, -32], ArrowDown: [0, 32] }[e.key];
    const handle = (e.target as Element).closest?.<HTMLElement>("[data-grab]");
    if (!by || !handle) return;
    e.preventDefault();
    if (!this.hold) {
      this.take(handle);
      this.hold = { x: this.rest[0]!.x, y: this.rest[0]!.y };
    }
    this.hold = { x: this.hold.x + by[0]!, y: this.hold.y + by[1]! };
    clearTimeout(this.letGo);
    this.letGo = window.setTimeout(this.release, 1600);
  }
}

export function ChairFlight() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const flight = useRef<Flight | null>(null);
  const pathname = usePathname();

  useBeforePaint(() => {
    const f = (flight.current = new Flight(canvas.current!));
    return () => { f.stop(); flight.current = null; };
  }, []);
  // Before the new page is painted, so its picture is never seen twice.
  useBeforePaint(() => flight.current?.follow(), [pathname]);

  return <canvas ref={canvas} hidden aria-hidden="true" className="no-print pointer-events-none fixed inset-0 z-20 size-full" />;
}
