import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "./helpers";

test.use({ contextOptions: { reducedMotion: "reduce" } });

const feed = {
  channelId: "UC" + "a".repeat(22),
  videos: [
    { id: "aaaaaaaaaaa", title: "Sample video one", published: "" },
    { id: "bbbbbbbbbbb", title: "Sample video two", published: "" },
  ],
};
// A tiny stand-in for thumbnails and the YouTube player, so tests do not depend on Google.
const png = Buffer.from("iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==", "base64");

test.beforeEach(async ({ page }) => {
  await page.route("**/_next/image?url=https%3A%2F%2Fi.ytimg.com**", (r) => r.fulfill({ contentType: "image/png", body: png }));
  await page.route("https://www.youtube-nocookie.com/**", (r) =>
    r.fulfill({ contentType: "text/html", body: '<!doctype html><html lang="en"><title>Player stand-in</title><body><h1>Player</h1></body></html>' }),
  );
});

test("video player expands, plays on request and collapses", async ({ page }) => {
  await page.route("**/api/videos", (r) => r.fulfill({ json: feed }));
  await page.goto("/");
  const dock = page.getByRole("complementary", { name: "Latest videos" });
  const watch = dock.getByRole("button", { name: "Watch" });
  await watch.click(); // collapsed by default at test screen sizes
  await expect(dock.getByRole("button", { name: "Play Sample video one" })).toBeVisible();
  await expect(dock.locator("iframe")).toHaveCount(0);
  await dock.getByRole("button", { name: "Sample video two" }).click();
  await expect(dock.locator("iframe")).toHaveAttribute("src", /youtube-nocookie\.com\/embed\/bbbbbbbbbbb/);
  expect((await new AxeBuilder({ page }).include("aside[aria-label='Latest videos']").exclude("iframe").analyze()).violations).toEqual([]);
  await page.keyboard.press("Escape");
  await expect(dock.locator("iframe")).toHaveCount(0);
  await expect(watch).toBeFocused();
});

test("video player opens by itself only on wide screens", async ({ page, isMobile }) => {
  test.skip(isMobile);
  await page.route("**/api/videos", (r) => r.fulfill({ json: feed }));
  await page.setViewportSize({ width: 1920, height: 1000 });
  await page.goto("/");
  const dock = page.getByRole("complementary", { name: "Latest videos" });
  const close = dock.getByRole("button", { name: "Collapse video player" });
  await expect(close).toBeVisible();
  // It must sit in the margin, clear of the page's text.
  const panel = (await dock.boundingBox())!;
  const text = (await page.locator("h1").boundingBox())!;
  expect(panel.x + panel.width).toBeLessThanOrEqual(text.x);
  await page.setViewportSize({ width: 1280, height: 900 });
  await expect(close).toBeHidden();
});

test("video player says so when there is nothing to show", async ({ page }) => {
  // A connected channel with no uploads yet must not show a broken player.
  await page.route("**/api/videos", (r) => r.fulfill({ json: { channelId: feed.channelId, videos: [] } }));
  await page.goto("/");
  const dock = page.getByRole("complementary", { name: "Latest videos" });
  await dock.getByRole("button", { name: "Watch" }).click();
  await expect(dock.getByText("No videos published yet.")).toBeVisible();
});

test("video player can be dragged larger from its edge, top and keyboard", async ({ page }) => {
  await page.route("**/api/videos", (r) => r.fulfill({ json: feed }));
  await page.goto("/about");
  const dock = page.getByRole("complementary", { name: "Latest videos" });
  await dock.getByRole("button", { name: "Watch" }).click();
  const handle = dock.getByRole("separator", { name: "Resize video player" });
  const widthOf = async () => (await dock.boundingBox())!.width;
  const drag = async (x: number, y: number, dx: number, dy: number) => {
    await page.mouse.move(x, y);
    await page.mouse.down();
    await page.mouse.move(x + dx, y + dy, { steps: 6 });
    await page.mouse.up();
  };

  const start = await widthOf();
  const edge = (await handle.boundingBox())!;
  await drag(edge.x + edge.width / 2, edge.y + 20, 90, 0);
  const wider = await widthOf();
  expect(wider).toBeGreaterThan(start + 50);

  const box = (await dock.boundingBox())!;
  await drag(box.x + 40, box.y, 0, 200); // drag the top edge down to shrink again
  expect(await widthOf()).toBeCloseTo(start, 0);

  await handle.focus();
  await page.keyboard.press("ArrowRight");
  expect(await widthOf()).toBeGreaterThan(start);
  // However far it is pulled, it stays on screen.
  for (let i = 0; i < 20; i++) await page.keyboard.press("ArrowRight");
  const full = (await dock.boundingBox())!;
  expect(full.x + full.width).toBeLessThanOrEqual(page.viewportSize()!.width);
  expect(full.y).toBeGreaterThanOrEqual(0);
});
