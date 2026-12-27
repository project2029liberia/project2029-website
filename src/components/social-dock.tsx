"use client";

import { ArrowUpRight, ChevronDown, Share2 } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { socialLinks } from "@/content/site";
import { Logo, Stripes } from "./brand";

const icons: Record<(typeof socialLinks)[number]["name"], React.ReactNode> = {
  Facebook: <path fill="currentColor" d="M13.5 22v-8h2.7l.5-3.3h-3.2V8.6c0-.9.4-1.8 1.9-1.8h1.4V4a17 17 0 0 0-2.5-.2c-2.6 0-4.2 1.6-4.2 4.4v2.5H7.3V14h2.8v8z" />,
  YouTube: <path fill="currentColor" d="M22.5 7.2a2.8 2.8 0 0 0-2-2C18.8 4.8 12 4.8 12 4.8s-6.8 0-8.5.4a2.8 2.8 0 0 0-2 2C1.1 8.9 1.1 12 1.1 12s0 3.1.4 4.8a2.8 2.8 0 0 0 2 2c1.7.4 8.5.4 8.5.4s6.8 0 8.5-.4a2.8 2.8 0 0 0 2-2c.4-1.7.4-4.8.4-4.8s0-3.1-.4-4.8zM9.8 15.2V8.8l5.6 3.2z" />,
  Instagram: (
    <g fill="none" stroke="currentColor" strokeWidth="2">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.2" cy="6.8" r="0.6" fill="currentColor" />
    </g>
  ),
};

/** Collapsible list of the team's social accounts, fixed to the bottom-right of the screen. */
export function SocialDock() {
  const [open, setOpen] = useState(false);
  const opener = useRef<HTMLButtonElement>(null);
  const closer = useRef<HTMLButtonElement>(null);
  const moveFocus = useRef(false);

  useEffect(() => {
    if (!moveFocus.current) return;
    moveFocus.current = false;
    (open ? closer : opener).current?.focus();
  }, [open]);

  const toggle = (next: boolean) => {
    moveFocus.current = true;
    setOpen(next);
  };

  return (
    <aside aria-label="Social media" className="no-print fixed bottom-3 right-3 z-30" onKeyDown={(e) => e.key === "Escape" && open && toggle(false)}>
      {!open ? (
        <button ref={opener} type="button" aria-expanded="false" onClick={() => toggle(true)}
          className="on-dark flex min-h-12 items-center gap-2.5 border-2 border-gold bg-navy p-2 text-parchment shadow-lg sm:pr-4">
          <span className="flex size-8 items-center justify-center rounded-full bg-red text-white"><Share2 aria-hidden="true" size={14} /></span>
          <span className="t-kicker max-sm:sr-only">Follow us</span>
        </button>
      ) : (
        <div className="on-dark w-[min(16rem,calc(100vw-1.5rem))] border-2 border-gold bg-navy text-parchment shadow-2xl">
          <div className="flex items-center gap-3 py-2 pl-3 pr-1">
            <Logo variant="mark-dark" className="h-auto w-16 flex-none" />
            <h2 className="t-kicker flex-1 text-gold">Follow us</h2>
            <button ref={closer} type="button" aria-expanded="true" onClick={() => toggle(false)} className="flex size-11 flex-none items-center justify-center">
              <ChevronDown aria-hidden="true" /><span className="sr-only">Collapse social media</span>
            </button>
          </div>
          <Stripes animate="none" className="h-3" />
          <ul>
            {socialLinks.map((s) => (
              <li key={s.name} className="border-t border-parchment/25 first:border-t-0">
                <a href={s.href} target="_blank" rel="noopener noreferrer" className="group flex min-h-14 items-center gap-3 px-3 py-2">
                  <span className="flex size-10 flex-none items-center justify-center rounded-full bg-parchment text-navy group-hover:bg-gold">
                    <svg aria-hidden="true" viewBox="0 0 24 24" className="size-5">{icons[s.name]}</svg>
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-sm font-bold">{s.name}</span>
                    <span className="block truncate text-xs">{s.handle}</span>
                  </span>
                  <ArrowUpRight aria-hidden="true" size={16} className="flex-none" />
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </aside>
  );
}
