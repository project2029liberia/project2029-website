import { readFile } from "node:fs/promises";
import { expect, navigate, test } from "./helpers";

test.beforeEach(async ({ page }) => { await page.goto("/"); });

test("1: Home → About → Our Pillars", async ({ page }) => {
  await navigate(page, "About Project 2029");
  await expect(page).toHaveURL("/about");
  await expect(page.locator("h1")).toContainText(/who we are/i);
  await navigate(page, "Our Pillars");
  await expect(page).toHaveURL("/pillars");
});

test("2: Home → individual pillar → back", async ({ page }) => {
  await page.getByRole("main").locator('a[href="/pillars/prepare"]').first().click();
  await expect(page).toHaveURL("/pillars/prepare");
  await expect(page.locator("h1")).toContainText(/prepare/i);
  await page.getByRole("link", { name: "All five pillars" }).click();
  await expect(page).toHaveURL("/pillars");
});

test("3: Home → Youth Voices → honest empty state and local drafting", async ({ page }) => {
  await navigate(page, "Youth Voices");
  await expect(page).toHaveURL("/youth-voices");
  await expect(page.getByText("We have not published any stories yet")).toBeVisible();
  const copy = page.getByRole("button", { name: "Copy my statement" });
  await expect(copy).toBeDisabled();
  await page.getByLabel("Your view").fill("Our road needs repair before the rains.");
  await expect(copy).toBeEnabled();
});

test("4: Home → Resources → resource detail → download and share", async ({ page, context }) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await navigate(page, "Resources");
  await page.getByRole("button", { name: "Fact sheet" }).click();
  await expect(page.getByRole("status").filter({ hasText: "1 resource" })).toBeVisible();
  await page.getByRole("button", { name: "All", exact: true }).click();
  await page.getByLabel("Search the library").fill("zzzz");
  await page.getByRole("button", { name: "Clear filters" }).click();
  await page.getByRole("link", { name: /Read online\s?: How a bill becomes law/ }).click();
  await expect(page).toHaveURL("/resources/bill-to-law");
  const download = page.waitForEvent("download");
  await page.getByRole("link", { name: /Download PDF/ }).click();
  expect((await download).suggestedFilename()).toBe("bill-to-law.pdf");
  await page.getByRole("button", { name: "Copy link" }).click();
  await expect(page.getByText("Link copied.")).toBeVisible();
  expect(await page.evaluate(() => navigator.clipboard.readText())).toContain("/resources/bill-to-law");
});

test("5: Home → Gallery & Video → filters and image viewer", async ({ page }) => {
  await navigate(page, "Gallery & Video");
  await expect(page.getByText("No videos published yet.")).toBeVisible();
  await expect(page.locator("iframe")).toHaveCount(0);
  await page.getByRole("button", { name: "Illustrations" }).click();
  await expect(page.getByRole("heading", { name: "Screening room" })).toBeHidden();
  const opener = page.getByRole("button", { name: /Open larger view/ }).first();
  await opener.focus();
  await page.keyboard.press("Enter");
  const viewer = page.getByRole("dialog", { name: "Image viewer" });
  await expect(viewer).toBeVisible();
  await expect(viewer.getByText(/\(1 of \d+\)/)).toBeVisible();
  await page.keyboard.press("ArrowRight");
  await expect(viewer.getByText(/\(2 of \d+\)/)).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(viewer).toBeHidden();
  await expect(opener).toBeFocused();
});

test("6: Home → Get Involved → registration form", async ({ page }) => {
  await navigate(page, "Get Involved");
  await page.getByRole("link", { name: "Join the movement" }).click();
  await expect(page).toHaveURL(/#register$/);
  const frame = page.locator('iframe[title*="registration form"]');
  await expect(frame).toHaveAttribute("src", /docs\.google\.com\/forms\/d\/e\/[\w-]+\/viewform\?embedded=true/);
  await expect(frame.contentFrame().getByRole("heading")).toBeVisible();
  await expect(page.getByRole("link", { name: /Open the form in a new tab/ })).toHaveAttribute("href", /viewform$/);
  // The demonstration form must not sit beside the real one.
  await expect(page.getByRole("button", { name: "Try the demo submission" })).toHaveCount(0);
});

test("statement card can be downloaded as a branded image", async ({ page }) => {
  await page.goto("/youth-voices");
  const download = page.getByRole("button", { name: "Download card" });
  await expect(download).toBeDisabled();
  await page.getByLabel("Your view").fill("Our road needs repair before the rains.");
  await expect(download).toBeEnabled();
  const [file] = await Promise.all([page.waitForEvent("download"), download.click()]);
  expect(file.suggestedFilename()).toBe("project-2029-statement.png");
  const png = await readFile(await file.path());
  expect([png.readUInt32BE(16), png.readUInt32BE(20)]).toEqual([1080, 1350]);
});

test("statement card goes to the device share sheet where there is one", async ({ page }) => {
  await page.addInitScript(() => {
    const shared: string[] = [];
    Object.assign(window, { shared });
    Object.defineProperty(navigator, "canShare", { value: () => true });
    Object.defineProperty(navigator, "share", { value: async (data: ShareData) => { shared.push(...(data.files ?? []).map((f) => f.type)); } });
  });
  await page.goto("/youth-voices");
  await page.getByLabel("Your view").fill("Our road needs repair before the rains.");
  await page.getByRole("button", { name: "Share card" }).click();
  expect(await page.evaluate(() => (window as unknown as { shared: string[] }).shared)).toEqual(["image/png"]);
});

test("fuel gauge needle sweeps from green to red", async ({ page }) => {
  await page.goto("/");
  const needle = page.locator(".gauge-needle");
  const lean = () => needle.evaluate((el) => new DOMMatrix(getComputedStyle(el).transform).b);
  expect(await lean()).toBeLessThan(0);
  await needle.scrollIntoViewIfNeeded();
  await expect.poll(lean, { timeout: 8000 }).toBeGreaterThan(0.7);

  // Hovering the picture makes it loop: red, back to green, red again. Leaving stops the loop.
  const animation = () => needle.evaluate((el) => getComputedStyle(el).animationName);
  await page.locator('svg[data-reveal="gauge"]').locator("..").hover();
  expect(await animation()).toBe("gauge-loop");
  await expect.poll(lean, { intervals: [100], timeout: 8000 }).toBeLessThan(-0.5);
  await expect.poll(lean, { intervals: [100], timeout: 8000 }).toBeGreaterThan(0.5);
  await page.mouse.move(0, 0);
  expect(await animation()).toBe("gauge");
});

test("contact address is in the footer and the privacy notice", async ({ page }) => {
  await page.goto("/privacy");
  const address = "info@project2029liberia.org";
  for (const area of [page.locator("footer"), page.locator("main")]) {
    await expect(area.getByRole("link", { name: address })).toHaveAttribute("href", `mailto:${address}`);
  }
});

test("visitors without an email app can write in Gmail or copy the address", async ({ page, context }) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.goto("/about");
  const footer = page.locator("footer");
  await expect(footer.getByRole("link", { name: /Write in Gmail/ })).toHaveAttribute("href", "https://mail.google.com/mail/?view=cm&fs=1&to=info%40project2029liberia.org");
  await footer.getByRole("button", { name: "Copy address" }).click();
  await expect(footer.getByRole("status")).toHaveText("Address copied.");
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe("info@project2029liberia.org");
});
