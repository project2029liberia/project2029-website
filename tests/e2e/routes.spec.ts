import { expect, overflow, routes, test } from "./helpers";

for (const route of routes) {
  test(`direct visit and refresh: ${route}`, async ({ page }) => {
    expect((await page.goto(route))!.status()).toBe(200);
    expect((await page.reload())!.status()).toBe(200);
    await expect(page.locator("h1")).toHaveCount(1);
    await expect(page.locator('link[rel="canonical"]')).toHaveCount(1);
    await expect(page.locator('meta[name="description"]')).toHaveCount(1);
    // Force lazy images to load, then check none are broken.
    const broken = await page.evaluate(async () => {
      const images = [...document.images];
      images.forEach((i) => (i.loading = "eager"));
      await Promise.all(images.map((i) => i.decode().catch(() => {})));
      return images.filter((i) => !i.naturalWidth || !i.hasAttribute("alt")).map((i) => i.src);
    });
    expect(broken).toEqual([]);
    expect(await overflow(page)).toBeLessThanOrEqual(0);
  });
}

test("titles and descriptions are unique", async ({ page, isMobile }) => {
  test.skip(isMobile);
  const seen: string[] = [];
  for (const route of routes) {
    await page.goto(route);
    seen.push(await page.title(), (await page.locator('meta[name="description"]').getAttribute("content"))!);
  }
  expect(new Set(seen).size).toBe(seen.length);
});

test("every internal link and download resolves", async ({ page, request, isMobile }) => {
  test.skip(isMobile);
  const links = new Set<string>();
  for (const route of routes) {
    await page.goto(route);
    for (const href of await page.locator("a[href]").evaluateAll((a) => a.map((x) => x.getAttribute("href")!))) links.add(href);
    for (const hash of await page.locator('a[href^="#"]').evaluateAll((a) => a.map((x) => x.getAttribute("href")!.slice(1))))
      await expect(page.locator(`[id="${hash}"]`), `${route} #${hash}`).toHaveCount(1);
    for (const rel of await page.locator('a[target="_blank"]').evaluateAll((a) => a.map((x) => x.getAttribute("rel") ?? "")))
      expect(rel).toContain("noopener");
  }
  for (const href of [...links].filter((h) => h.startsWith("/"))) expect((await request.get(href)).status(), href).toBe(200);
});

test("sitemap, robots, social image and security headers", async ({ request }) => {
  expect(await (await request.get("/sitemap.xml")).text()).toContain("/pillars/prepare");
  expect((await request.get("/robots.txt")).status()).toBe(200);
  expect((await request.get("/opengraph-image")).headers()["content-type"]).toContain("image/png");
  const headers = (await request.get("/")).headers();
  expect(headers["content-security-policy"]).toContain("default-src 'self'");
  expect(headers["x-content-type-options"]).toBe("nosniff");
  expect(headers["x-powered-by"]).toBeUndefined();
});

test("unknown addresses show the 404 page", async ({ request, page, problems }) => {
  for (const route of ["/nope", "/pillars/nope", "/resources/nope", "/youth-voices/nope", "/youth-voices/placeholder-roads"])
    expect((await request.get(route)).status(), route).toBe(404);
  await page.goto("/nope");
  await expect(page.locator("h1")).toBeVisible();
  problems.length = 0; // the 404 itself is expected
});

test("old pillar addresses still lead somewhere", async ({ page }) => {
  await page.goto("/pillars/did-you-know");
  await expect(page).toHaveURL("/did-you-know");
  await page.goto("/pillars/invest-in-us");
  await expect(page).toHaveURL("/pillars");
});
