import type { NextConfig } from "next";

const dev = process.env.NODE_ENV !== "production";

/**
 * Pages are statically rendered, so a per-request nonce is not available;
 * 'unsafe-inline' is needed for the framework's inline bootstrap scripts.
 */
const csp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${dev ? " 'unsafe-eval'" : ""}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self'",
  `connect-src 'self'${dev ? " ws:" : ""}`,
  "frame-src https://www.youtube-nocookie.com https://docs.google.com",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
].join("; ");

const nextConfig: NextConfig = {
  poweredByHeader: false,
  reactStrictMode: true,
  images: {
    formats: ["image/avif", "image/webp"],
    qualities: [75, 85],
    // Thumbnails are fetched by our server, so visitors do not contact YouTube until they press play.
    remotePatterns: [{ protocol: "https", hostname: "i.ytimg.com", pathname: "/vi/**" }],
  },
  async redirects() {
    // Addresses from the earlier seven-pillar structure.
    const moved = [
      ["did-you-know", "/did-you-know"], ["seat-at-the-table", "/pillars/identify"], ["invest-in-us", "/pillars"],
      ["politics-is-personal", "/pillars"], ["youth-voices-matter", "/pillars"], ["its-in-your-hands", "/pillars"], ["join-register-show-up", "/pillars"],
    ];
    return moved.map(([slug, destination]) => ({ source: `/pillars/${slug}`, destination: destination!, permanent: false }));
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "Content-Security-Policy", value: csp },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=()" },
          { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains" },
        ],
      },
    ];
  },
};

export default nextConfig;
