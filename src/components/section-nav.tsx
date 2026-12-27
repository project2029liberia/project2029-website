"use client";

import { useEffect, useState } from "react";

export function SectionNav({ items }: { items: { id: string; label: string }[] }) {
  const [active, setActive] = useState(items[0]?.id);
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-35% 0px -60% 0px" },
    );
    items.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, [items]);

  return (
    <nav aria-label="On this page" className="no-print sticky top-[4.5rem] z-20 border-y-2 border-navy bg-white">
      <ul className="wrap flex gap-6 overflow-x-auto">
        {items.map((item) => (
          <li key={item.id} className="flex-none">
            <a href={`#${item.id}`} aria-current={active === item.id ? "location" : undefined}
              className="inline-flex min-h-12 items-center border-b-4 border-transparent text-sm font-semibold text-navy aria-[current=location]:border-red">
              {item.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
