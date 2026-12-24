import type { Metadata } from "next";

export function pageMeta(title: string, description: string, path: string): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { title: `${title} · Project 2029`, description, url: path, siteName: "Project 2029", locale: "en_LR", type: "website", images: ["/opengraph-image"] },
    twitter: { card: "summary_large_image", title: `${title} · Project 2029`, description, images: ["/opengraph-image"] },
  };
}
