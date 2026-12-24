import { describe, expect, it } from "vitest";
import { isChannelId, parseFeed, uploadsPlaylistId } from "@/lib/youtube";

const entry = (id: string, title: string) => `<entry><yt:videoId>${id}</yt:videoId><title>${title}</title><published>2026-01-01T00:00:00+00:00</published></entry>`;

describe("channel feed", () => {
  it("reads recent videos, decodes titles and stops at the limit", () => {
    const xml = `<feed><title>Channel</title>${entry("aaaaaaaaaaa", "Youth &amp; the Law &#39;26")}${entry("bbbbbbbbbbb", "Two")}${entry("ccccccccccc", "Three")}</feed>`;
    const videos = parseFeed(xml, 2);
    expect(videos.map((v) => v.id)).toEqual(["aaaaaaaaaaa", "bbbbbbbbbbb"]);
    expect(videos[0]!.title).toBe("Youth & the Law '26");
  });
  it("ignores malformed entries", () => {
    expect(parseFeed("<feed><entry><title>No id</title></entry></feed>")).toEqual([]);
    expect(parseFeed("not xml")).toEqual([]);
  });
  it("accepts only real channel ids", () => {
    expect(isChannelId("UC" + "a".repeat(22))).toBe(true);
    expect(isChannelId("@somehandle")).toBe(false);
    expect(uploadsPlaylistId("UC" + "a".repeat(22))).toBe("UU" + "a".repeat(22));
  });
});
