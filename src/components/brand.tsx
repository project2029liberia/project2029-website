import type { CSSProperties } from "react";

const MARK = [102, 50];

/** Official artwork extracted from the brand guidelines. Never restyle or animate it. */
export function Logo({ variant, className }: { variant: "horizontal-light" | "horizontal-dark" | "stacked-light" | "stacked-dark" | "mark-dark"; className?: string }) {
  const [w, h] = variant.startsWith("horizontal") ? [364, 88] : variant.startsWith("mark") ? MARK : [364, 367];
  // Reversed logos only appear in the footer and the closed menu, so they can wait.
  // eslint-disable-next-line @next/next/no-img-element -- local SVG needs no optimisation
  return <img loading={variant.endsWith("dark") ? "lazy" : undefined} src={`/brand/project2029-${variant}.svg`} alt="Project 2029" width={w} height={h} className={className} />;
}

/** The flag's eleven stripes. Always exactly eleven. */
export function Stripes({ className = "", animate = "reveal", vertical = false }: { className?: string; animate?: "reveal" | "load" | "none"; vertical?: boolean }) {
  return (
    <div aria-hidden="true" data-stripes data-reveal={animate === "reveal" ? "stripes" : undefined}
      className={`grid ${vertical ? "grid-cols-11" : "grid-rows-11"} ${animate === "load" ? "stripes-load" : ""} ${className}`}>
      {Array.from({ length: 11 }, (_, i) => (
        <i key={i} style={{ "--i": i } as CSSProperties} className={`block ${i % 2 === 0 ? "bg-red" : "bg-parchment"}`} />
      ))}
    </div>
  );
}

export function Star({ className = "size-5" }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className={className} fill="currentColor">
      <path d="M12 1.5l2.6 7.9H23l-6.8 5 2.6 8-6.8-4.9-6.8 4.9 2.6-8-6.8-5h8.4z" />
    </svg>
  );
}

/** Marker underline under the one word that matters. */
export function Marker({ children, className = "text-red" }: { children: React.ReactNode; className?: string }) {
  return (
    <span className="relative inline-block whitespace-nowrap">
      {children}
      <span data-reveal="draw" aria-hidden="true" className={`pointer-events-none absolute -bottom-[0.06em] left-0 w-full ${className}`}>
        <svg viewBox="0 0 300 18" preserveAspectRatio="none" className="h-[0.14em] w-full overflow-visible" fill="none">
          <path pathLength={1} d="M3 12C60 7 120 9 170 8s90-4 127 1" stroke="currentColor" strokeWidth="11" strokeLinecap="round" />
        </svg>
      </span>
    </span>
  );
}
