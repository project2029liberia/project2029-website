import { expect, test } from "@playwright/test";

const valid = { name: "Test Person", contact: "test@example.org", county: "Bong", pathway: "young", consent: true, website: "", elapsedMs: 5000 };

// Unique per run so repeats and retries do not share a rate-limit bucket.
const run = `${process.pid}-${Date.now()}-${Math.random()}`;

test.describe("interest endpoint guards", () => {
  test.skip(({ isMobile }) => isMobile);
  const headers = (baseURL: string, ip: string, extra: Record<string, string> = {}) => ({
    origin: baseURL, "content-type": "application/json", "x-forwarded-for": `${ip}-${run}`, ...extra,
  });

  test("accepts a valid demo submission and says it is a demo", async ({ request, baseURL }) => {
    const res = await request.post("/api/interest", { headers: headers(baseURL!, "a"), data: valid });
    expect(await res.json()).toEqual({ mode: "demo" });
    expect(res.headers()["cache-control"]).toBe("no-store");
  });

  test("rejects foreign origins, wrong types, bad bodies and bots", async ({ request, baseURL }) => {
    const post = async (ip: string, data: unknown, extra = {}) =>
      (await request.post("/api/interest", { headers: headers(baseURL!, ip, extra), data: data as string })).status();
    expect(await post("b", valid, { origin: "https://elsewhere.example" })).toBe(403);
    expect(await post("c", "name=x", { "content-type": "text/plain" })).toBe(415);
    expect(await post("d", "{not json")).toBe(400);
    expect(await post("e", { ...valid, message: "x".repeat(10_000) })).toBe(413);
    expect(await post("f", { ...valid, website: "spam" })).toBe(400);
    expect(await post("g", { ...valid, elapsedMs: 10 })).toBe(400);
    expect(await post("h", { ...valid, consent: false })).toBe(422);
    expect((await request.get("/api/interest")).status()).toBe(405);
  });

  test("rate limits one address", async ({ request, baseURL }) => {
    const codes: number[] = [];
    const key = `flood-${Math.random()}`;
    for (let i = 0; i < 6; i++) codes.push((await request.post("/api/interest", { headers: headers(baseURL!, key), data: valid })).status());
    expect(codes).toEqual([200, 200, 200, 200, 200, 429]);
  });
});
