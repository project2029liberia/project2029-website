import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { ChairFlight } from "@/components/chair-flight";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { RevealObserver } from "@/components/motion";
import { QuickBar } from "@/components/quick-bar";
import { site } from "@/content/site";
import { SHOW_DRAFTS, SITE_LAUNCHED, SITE_URL } from "@/lib/env";
import "./globals.css";

const anton = localFont({ src: "../assets/fonts/anton-latin-400-normal.woff2", variable: "--font-anton", display: "swap", adjustFontFallback: false, fallback: ["Impact", "Arial Narrow"] });
const archivo = localFont({
  src: [
    { path: "../assets/fonts/archivo-latin-700-normal.woff2", weight: "700" },
    { path: "../assets/fonts/archivo-latin-900-normal.woff2", weight: "900" },
  ],
  variable: "--font-archivo", display: "swap",
});
const publicSans = localFont({ src: "../assets/fonts/public-sans-latin-wght-normal.woff2", variable: "--font-public", weight: "100 900", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: "Project 2029 · Who gets a seat?", template: "%s · Project 2029" },
  description: site.description,
  applicationName: site.name,
  robots: SITE_LAUNCHED ? { index: true, follow: true } : { index: false, follow: false },
};

export const viewport: Viewport = { themeColor: "#0b2259" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${anton.variable} ${archivo.variable} ${publicSans.variable}`} data-scroll-behavior="smooth">
      <body>
        <a href="#main" className="sr-only z-50 bg-gold px-4 py-3 font-bold text-ink focus:not-sr-only focus:fixed focus:left-3 focus:top-3">Skip to content</a>
        {(!SITE_LAUNCHED || SHOW_DRAFTS) && (
          <aside aria-label="Preview notice" className="on-dark bg-ink px-4 py-1.5 text-center text-xs font-semibold text-parchment">
            Pre-launch preview. Content is awaiting approval.{SHOW_DRAFTS ? " Editorial placeholders are visible." : ""}
          </aside>
        )}
        <Header />
        <main id="main" tabIndex={-1} className="outline-none">{children}</main>
        <Footer />
        {/* Outside <main>, so they stay put on every page and keep their state between pages. */}
        <QuickBar />
        <ChairFlight />
        <RevealObserver />
      </body>
    </html>
  );
}
