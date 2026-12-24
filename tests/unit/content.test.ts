import { existsSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { allVideos, photos, visibleVideos } from "@/content/media";
import { pillars } from "@/content/pillars";
import { billStages, resources } from "@/content/resources";
import { facts } from "@/content/facts";
import { sources } from "@/content/sources";
import { allStories, visibleStories } from "@/content/stories";

const unique = (list: string[]) => new Set(list).size === list.length;

describe("content integrity", () => {
  it("has seven pillars with unique addresses and real relations", () => {
    expect(pillars).toHaveLength(7);
    expect(unique(pillars.map((p) => p.slug))).toBe(true);
    const slugs = pillars.map((p) => p.slug);
    for (const p of pillars) for (const r of p.related) expect(slugs).toContain(r);
    for (const p of pillars) for (const r of p.resources) expect(resources.map((x) => x.slug)).toContain(r);
  });
  it("has a generated PDF for every resource", () => {
    for (const r of resources) expect(existsSync(`public/downloads/${r.slug}.pdf`), r.slug).toBe(true);
  });
  it("gives every published figure a source", () => {
    for (const f of facts) {
      const source = sources[f.source];
      expect(source.publisher).toBeTruthy();
      expect(source.year).toBeGreaterThan(1900);
      expect(source.url).toMatch(/^https:/);
    }
    expect(billStages.every((s) => s.cite)).toBe(true);
  });
  it("never publishes placeholders unless drafts are switched on", () => {
    expect(visibleStories(false).every((s) => s.status !== "placeholder")).toBe(true);
    expect(visibleStories(true)).toHaveLength(allStories.length);
    expect(visibleVideos(false).every((v) => v.status !== "placeholder")).toBe(true);
    expect(visibleVideos(true)).toHaveLength(allVideos.length);
  });
  it("publishes no photograph without a consent record", () => {
    for (const p of photos) expect(p.consentRecorded).toBeTruthy();
  });
});
