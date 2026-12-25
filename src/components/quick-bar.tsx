"use client";

import { X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { navigation, site } from "@/content/site";
import { Logo, Stripes } from "./brand";
import { isActive } from "./header";
import { SocialDock } from "./social-dock";
import { VideoDock } from "./video-dock";

/**
 * Watch, Follow us, Menu and Get Involved, within reach of a thumb. On wide screens
 * the header holds the menu, and only the two docks remain as tabs on the screen's edges.
 */
export function QuickBar() {
  return (
    <div className="quick on-dark no-print">
      <VideoDock />
      <SocialDock />
      <nav aria-label="Quick links" className="contents">
        <MenuButton />
        <Link href="/get-involved" className="quick-item col-start-4 row-start-1 bg-red text-white min-[69rem]:!hidden">Get Involved</Link>
      </nav>
    </div>
  );
}

function MenuButton() {
  const pathname = usePathname();
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);

  // Close after any route change (including browser back).
  useEffect(() => dialog.current?.close(), [pathname]);

  // The menu must not stay open (and lock scrolling) once the desktop nav takes over.
  useEffect(() => {
    const wide = window.matchMedia("(min-width: 69rem)");
    const onChange = () => wide.matches && dialog.current?.close();
    wide.addEventListener("change", onChange);
    return () => wide.removeEventListener("change", onChange);
  }, []);

  const close = () => dialog.current?.close();

  return (
    <div className="col-start-3 row-start-1 min-[69rem]:hidden">
      <button type="button" className="quick-item" aria-haspopup="dialog" aria-expanded={open} aria-controls="mobile-menu"
        onClick={() => { dialog.current?.showModal(); setOpen(true); }}>
        <span><span className="sr-only">Open </span><span aria-hidden="true">Menu</span><span className="sr-only">menu</span></span>
      </button>
      <dialog ref={dialog} id="mobile-menu" aria-label="Menu" onClose={() => setOpen(false)}
        className="on-dark m-0 h-dvh max-h-none w-full max-w-none bg-navy p-0 text-parchment open:flex open:flex-col">
        <div className="flex flex-none items-center justify-between px-[var(--x)] py-3">
          <Logo variant="horizontal-dark" className="h-auto w-40" />
          <button type="button" autoFocus onClick={close} className="inline-flex size-12 items-center justify-center border-[3px] border-parchment">
            <X aria-hidden="true" /><span className="sr-only">Close menu</span>
          </button>
        </div>
        <Stripes animate="none" className="h-[1.375rem] flex-none" />
        <nav aria-label="Mobile" className="on-dark flex-1 overflow-y-auto bg-red px-[var(--x)] py-5 text-white">
          <ul>
            {[...navigation, { href: "/did-you-know", label: "Did You Know?" }].map((item) => (
              <li key={item.href}>
                <Link href={item.href} onClick={close} aria-current={isActive(pathname, item.href) ? "page" : undefined}
                  className="inline-flex min-h-14 items-center border-y-4 border-transparent font-shout text-[clamp(2.25rem,10.5vw,3.75rem)] uppercase leading-none aria-[current=page]:border-b-gold">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <p className="t-kicker flex-none px-[var(--x)] py-4 text-gold">{site.signOff}</p>
      </dialog>
    </div>
  );
}
