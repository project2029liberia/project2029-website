import { expect, overflow, routes, test } from "./helpers";

test("mobile drawer locks scroll, traps focus and closes with Escape", async ({ page, isMobile }) => {
  test.skip(!isMobile);
  await page.goto("/");
  const open = page.getByRole("button", { name: "Open menu" });
  await open.click();
  const drawer = page.getByRole("dialog", { name: "Menu" });
  await expect(drawer).toBeVisible();
  await expect(open).toHaveAttribute("aria-expanded", "true");
  await expect(page.getByRole("button", { name: "Close menu" })).toBeFocused();
  await page.mouse.wheel(0, 800);
  await page.waitForTimeout(300);
  expect(await page.evaluate(() => window.scrollY)).toBe(0);
  for (let i = 0; i < 14; i++) {
    await page.keyboard.press("Tab");
    expect(await page.evaluate(() => !document.activeElement || document.activeElement === document.body || !!document.activeElement.closest("dialog"))).toBe(true);
  }
  await page.keyboard.press("Escape");
  await expect(drawer).toBeHidden();
  await expect(open).toBeFocused();
});

test("skip link is the first tab stop and moves to the content", async ({ page }) => {
  await page.goto("/about");
  await page.keyboard.press("Tab");
  const skip = page.getByRole("link", { name: /skip to/i });
  await expect(skip).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/#main$/);
});

test("bill stages work from the keyboard", async ({ page }) => {
  await page.goto("/resources");
  const first = page.getByRole("tab", { name: /Introduced/ });
  await first.focus();
  await page.keyboard.press("ArrowRight");
  await expect(page.getByRole("tab", { name: /Committee/ })).toHaveAttribute("aria-selected", "true");
  await page.keyboard.press("End");
  await expect(page.getByRole("tab", { name: /President/ })).toBeFocused();
});

test("FAQ answers open", async ({ page }) => {
  await page.goto("/get-involved");
  const faq = page.locator("details").first();
  await faq.locator("summary").click();
  await expect(faq).toHaveAttribute("open", "");
});

test("content is visible without JavaScript", async ({ browser, isMobile, baseURL }) => {
  test.skip(isMobile);
  const context = await browser.newContext({ javaScriptEnabled: false, baseURL });
  const page = await context.newPage();
  await page.goto("/");
  const end = page.getByRole("heading", { name: /your turn/i });
  await end.scrollIntoViewIfNeeded();
  await expect(end).toBeVisible();
  await context.close();
});

test("no sideways scrolling or clipped headings from 360px to 1920px", async ({ page, isMobile }) => {
  test.skip(isMobile);
  test.setTimeout(240_000);
  const problems: string[] = [];
  for (const width of [360, 390, 430, 768, 1024, 1280, 1440, 1920]) {
    await page.setViewportSize({ width, height: 900 });
    for (const route of routes) {
      await page.goto(route);
      await page.evaluate(() => document.fonts.ready);
      if ((await overflow(page)) > 0) problems.push(`${width} ${route}: page overflow`);
      const clipped = await page.locator("h1, h2, h3").evaluateAll((hs) =>
        hs.filter((h) => {
          const range = document.createRange();
          range.selectNodeContents(h);
          const r = range.getBoundingClientRect();
          return r.width > 0 && !h.closest(".sr-only") && (r.right > window.innerWidth + 1 || r.left < -1);
        }).map((h) => h.textContent),
      );
      if (clipped.length) problems.push(`${width} ${route}: ${clipped.join(" | ")}`);
    }
  }
  expect(problems).toEqual([]);
});

test("headline lines stay separate when motion is reduced", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  const tops = await page.locator("h1 > span").evaluateAll((s) => s.map((x) => Math.round(x.getBoundingClientRect().top)));
  expect(new Set(tops).size).toBe(tops.length);
});

test("header does not jitter near the top of a page", async ({ page }) => {
  await page.goto("/resources");
  for (let y = 0; y <= 80; y += 4) {
    await page.evaluate((v) => window.scrollTo(0, v), y);
    await page.waitForTimeout(50);
    const flips = await page.evaluate(async () => {
      const bar = document.querySelector("header > div")!;
      let changes = 0;
      let last = bar.className;
      const observer = new MutationObserver(() => { if (bar.className !== last) { changes++; last = bar.className; } });
      observer.observe(bar, { attributes: true });
      await new Promise((r) => setTimeout(r, 250));
      observer.disconnect();
      return changes;
    });
    expect(flips, `scroll position ${y}`).toBe(0);
  }
});

test("home story advances with scrolling, rewinds, and jumps by chapter", async ({ page }) => {
  await page.goto("/");
  const story = page.getByRole("region", { name: "The story" });
  await expect(story).toHaveAttribute("data-scene", "0");
  await story.getByRole("button", { name: "Your turn" }).click();
  await expect(story).toHaveAttribute("data-scene", "5", { timeout: 8000 });
  await page.evaluate(() => window.scrollTo(0, 0));
  await expect(story).toHaveAttribute("data-scene", "0", { timeout: 8000 });
});

test("about story advances by chapter and skips to the mission", async ({ page }) => {
  await page.goto("/about");
  const story = page.getByRole("region", { name: "The story" });
  await story.getByRole("button", { name: "Your part" }).click();
  await expect(story).toHaveAttribute("data-scene", "5", { timeout: 8000 });
  await story.getByRole("link", { name: "Find your part" }).click();
  await expect(page.getByRole("heading", { name: "Every generation has a part." })).toBeInViewport();
});

test("pillar story reaches each pillar and links to it", async ({ page }) => {
  await page.goto("/pillars");
  const story = page.getByRole("region", { name: "The story" });
  await story.getByRole("button", { name: "Account" }).click();
  await expect(story).toHaveAttribute("data-scene", "5", { timeout: 8000 });
  await story.getByRole("link", { name: "Open the Account pillar" }).click();
  await expect(page).toHaveURL("/pillars/account");
});

test("story marks the chapter being read", async ({ page }) => {
  await page.goto("/");
  const story = page.getByRole("region", { name: "The story" });
  await expect(story.getByRole("button", { name: "Home" })).toHaveAttribute("aria-current", "step");
  await story.getByRole("button", { name: "Voice" }).click();
  await expect(story.getByRole("button", { name: "Voice" })).toHaveAttribute("aria-current", "step");
  await expect(story.getByRole("heading", { name: /says it/i })).toBeInViewport();
});

test("get involved explains the three ways in and leads to the form", async ({ page }) => {
  await page.goto("/get-involved");
  for (const name of ["Member", "Volunteer", "Supporter"]) await expect(page.getByRole("heading", { name, exact: true })).toBeVisible();
  await page.getByRole("link", { name: "Offer to volunteer" }).click();
  await expect(page).toHaveURL(/#register$/);
});
