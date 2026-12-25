import type { Page } from "@playwright/test";
import { expect, navigate, test } from "./helpers";

const canvas = (page: Page) => page.locator("body > canvas");
const settled = async (page: Page) => expect(canvas(page)).toBeHidden({ timeout: 8000 });
/** Exactly one visible picture holds the chairs once they have come to rest. */
const holders = (page: Page) => page.locator("[data-chairs]:visible:not([data-away])");

test("the chairs walk to the next page and come to rest there", async ({ page }) => {
  await page.goto("/");
  await expect(holders(page)).toHaveCount(1);
  await navigate(page, "Youth Voices");
  await expect(page).toHaveURL("/youth-voices");
  await expect(canvas(page)).toBeVisible();
  await settled(page);
  await expect(holders(page)).toHaveCount(1);
  await expect(holders(page)).toHaveAttribute("data-chairs", "bubble");
});

test("scrolling Home moves the chairs through all five pillars", async ({ page }) => {
  await page.goto("/");
  for (const [slug, form] of [["identify", "crowd"], ["vet", "queue"], ["prepare", "rows"], ["elect", "tick"], ["account", "circle"]]) {
    await page.locator(`section[aria-labelledby="${slug}-h"]`).evaluate((el) => {
      let top = el.parentElement!.getBoundingClientRect().top + window.scrollY - document.querySelector("header")!.offsetHeight;
      for (let s = el.previousElementSibling as HTMLElement | null; s; s = s.previousElementSibling as HTMLElement | null) top += s.offsetHeight;
      window.scrollTo({ top, behavior: "instant" });
    });
    await expect(holders(page)).toHaveAttribute("data-chairs", form!, { timeout: 8000 });
    await settled(page);
    await expect(page.locator(`#${slug}-h`)).toBeInViewport();
  }
});

test("a pillar that has been slid over comes back when focus returns to it", async ({ page }) => {
  await page.goto("/");
  const links = page.getByRole("link", { name: /^Open pillar/ });
  await links.nth(3).focus();
  await links.nth(1).focus();
  const onTop = () => links.nth(1).evaluate((el) => {
    const r = el.getBoundingClientRect();
    return el.contains(document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2));
  });
  await expect.poll(onTop).toBe(true);
});

test("the gold seat can be dragged, or moved with the arrow keys, and goes home", async ({ page }) => {
  await page.goto("/gallery-video");
  const seat = page.getByRole("button", { name: /^The gold seat/ }).first();
  const box = (await seat.boundingBox())!;
  await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
  await page.mouse.down();
  await page.mouse.move(box.x - 60, box.y + 40, { steps: 8 });
  await expect(canvas(page)).toBeVisible();
  await page.mouse.up();
  await settled(page);
  await seat.focus();
  await page.keyboard.press("ArrowLeft");
  await expect(canvas(page)).toBeVisible();
  await settled(page);
});

test("choosing a figure respells it in chairs", async ({ page }) => {
  await page.goto("/did-you-know");
  const choice = page.getByRole("group", { name: "Choose a figure" });
  await choice.getByRole("button", { name: /^18/ }).click();
  await expect(choice.getByRole("button", { name: /^18/ })).toHaveAttribute("aria-pressed", "true");
  await expect(page.getByRole("img", { name: /^The number 18/ })).toHaveCount(1);
  await expect(page.locator("main > header")).toContainText("the age you can register and vote");
  await settled(page);
});

test("with reduced motion nothing travels and every picture is complete", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await page.locator("#elect-h").scrollIntoViewIfNeeded();
  await page.waitForTimeout(300);
  await expect(canvas(page)).toBeHidden();
  await expect(page.locator("[data-away]")).toHaveCount(0);
});

test("phone bar and Home buttons do not cover each other", async ({ page, isMobile }) => {
  test.skip(!isMobile);
  for (const [width, height] of [[320, 640], [360, 740], [390, 844], [820, 1180]] as const) {
    await page.setViewportSize({ width, height });
    await page.goto("/");
    const bar = (await page.getByRole("button", { name: "Watch" }).boundingBox())!;
    for (const name of ["Explore the Project", "Get Involved"]) {
      const button = (await page.getByRole("main").getByRole("link", { name }).first().boundingBox())!;
      expect(button.y + button.height, `${name} at ${width}x${height}`).toBeLessThanOrEqual(bar.y);
    }
  }
});
