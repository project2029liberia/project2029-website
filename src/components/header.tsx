"use client";

import { ArrowRight, Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { navigation, site } from "@/content/site";
import { Logo, Stripes } from "./brand";

const isActive = (pathname: string, href: string) => (href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`));

export function Header() {
  const pathname = usePathname();
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    // Two thresholds, further apart than the 16px the header loses when it shrinks.
    // With one, that shift can push the page back across it and the header flickers.
    const onScroll = () => setScrolled((was) => window.scrollY > (was ? 8 : 48));
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close after any route change (including browser back).
  useEffect(() => dialog.current?.close(), [pathname]);

  // The drawer must not stay open (and lock scrolling) once the desktop nav takes over.
  useEffect(() => {
    const wide = window.matchMedia("(min-width: 80rem)");
    const onChange = () => wide.matches && dialog.current?.close();
    wide.addEventListener("change", onChange);
    return () => wide.removeEventListener("change", onChange);
  }, []);

  const close = () => dialog.current?.close();

  return (
    <header className={`sticky top-0 z-40 border-b-2 transition-[background-color,border-color] duration-300 ${scrolled ? "border-navy bg-white" : "border-navy/15 bg-parchment"}`}>
      <div className={`wrap flex items-center justify-between gap-6 transition-[height] duration-300 ${scrolled ? "h-[4.5rem]" : "h-[5.5rem]"}`}>
        {/* Horizontal logo at its 160px minimum or larger, with clear space. */}
        <Link href="/" className="flex-none py-2">
          <Logo variant="horizontal-light" className="h-auto w-40" />
        </Link>

        <nav aria-label="Main" className="hidden xl:block">
          <ul className="flex items-center gap-6">
            {navigation.slice(0, -1).map((item) => (
              <li key={item.href}>
                <Link href={item.href} aria-current={isActive(pathname, item.href) ? "page" : undefined}
                  className="group relative inline-flex min-h-11 items-center text-[0.9rem] font-semibold text-navy aria-[current=page]:text-red">
                  {item.label}
                  <span aria-hidden="true" className="absolute inset-x-0 bottom-1 h-[3px] origin-left scale-x-0 bg-red transition-transform duration-300 group-hover:scale-x-100 group-aria-[current=page]:scale-x-100" />
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <Link href="/get-involved" className="btn btn-red !px-3 max-[23rem]:!hidden sm:!hidden">Join</Link>
          <Link href="/get-involved" aria-current={isActive(pathname, "/get-involved") ? "page" : undefined} className="btn btn-red hidden sm:inline-flex">
            Get Involved <ArrowRight aria-hidden="true" size={16} />
          </Link>
          <button type="button" className="inline-flex size-12 items-center justify-center border-2 border-navy text-navy xl:hidden"
            aria-haspopup="dialog" aria-expanded={open} aria-controls="mobile-menu"
            onClick={() => { dialog.current?.showModal(); setOpen(true); }}>
            <Menu aria-hidden="true" /><span className="sr-only">Open menu</span>
          </button>
        </div>
      </div>

      <dialog ref={dialog} id="mobile-menu" aria-label="Menu" onClose={() => setOpen(false)}
        onClick={(e) => e.target === dialog.current && close()}
        className="on-dark m-0 ml-auto h-dvh max-h-none w-full max-w-md bg-navy p-0 text-parchment open:flex open:flex-col motion-safe:open:animate-[rise_0.35s_ease-out]">
        <div className="flex items-center justify-between px-6 py-4">
          <Logo variant="horizontal-dark" className="h-auto w-40" />
          <button type="button" autoFocus onClick={close} className="inline-flex size-12 items-center justify-center border-2 border-parchment">
            <X aria-hidden="true" /><span className="sr-only">Close menu</span>
          </button>
        </div>
        <Stripes animate="none" className="h-6 flex-none" />
        <nav aria-label="Mobile" className="flex-1 overflow-y-auto px-6 py-4">
          <ol>
            {navigation.map((item, i) => (
              <li key={item.href} className="rise border-b border-parchment/25" style={{ "--d": `${i * 40}ms` } as React.CSSProperties}>
                <Link href={item.href} onClick={close} aria-current={isActive(pathname, item.href) ? "page" : undefined}
                  className="flex min-h-14 items-center justify-between gap-4 font-shout text-[2rem] uppercase leading-none aria-[current=page]:text-gold">
                  {item.label}
                  <ArrowRight aria-hidden="true" size={22} />
                </Link>
              </li>
            ))}
          </ol>
        </nav>
        <p className="t-kicker px-6 py-5 text-gold">{site.signOff}</p>
      </dialog>
    </header>
  );
}
