"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { navigation } from "@/content/site";
import { Logo } from "./brand";

export const isActive = (pathname: string, href: string) => (href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`));

export function Header() {
  const pathname = usePathname();
  return (
    <header className="sticky top-0 z-40 bg-parchment text-navy">
      <div className="wrap flex h-[var(--head)] items-center justify-between gap-6">
        {/* Horizontal logo at its 160px minimum or larger, with clear space. */}
        <Link href="/" className="flex-none">
          <Logo variant="horizontal-light" className="h-auto w-40 min-[80rem]:w-[10.5rem]" />
        </Link>
        <nav aria-label="Main" className="hidden min-[69rem]:block">
          <ul className="flex items-center gap-[clamp(0.9rem,1.9vw,1.9rem)]">
            {navigation.slice(0, -1).map((item) => (
              <li key={item.href}>
                <Link href={item.href} aria-current={isActive(pathname, item.href) ? "page" : undefined}
                  className="inline-flex min-h-11 items-center whitespace-nowrap border-y-4 border-transparent font-semibold text-ink hover:border-b-red aria-[current=page]:border-b-red">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <Link href="/get-involved" aria-current={isActive(pathname, "/get-involved") ? "page" : undefined} className="btn btn-red !min-h-12 max-md:!hidden">Get Involved</Link>
      </div>
    </header>
  );
}
