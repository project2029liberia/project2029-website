import AxeBuilder from "@axe-core/playwright";
import type { Page } from "@playwright/test";
import { expect, routes, test } from "./helpers";

test.use({ contextOptions: { reducedMotion: "reduce" } });

const scan = async (page: Page) => {
  const { violations } = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa", "best-practice"]).analyze();
  return violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(" ")).slice(0, 6).join(" ; ")}`);
};

for (const route of routes) {
  test(`axe: ${route}`, async ({ page }) => {
    await page.goto(route);
    expect(await scan(page)).toEqual([]);
  });
}

test("axe: open viewer and form errors", async ({ page }) => {
  await page.goto("/gallery-video");
  await page.getByRole("button", { name: /Open larger view/ }).first().click();
  expect(await scan(page)).toEqual([]);
  await page.goto("/get-involved");
  await page.getByRole("button", { name: "Try the demo submission" }).click();
  expect(await scan(page)).toEqual([]);
});

test("axe: mobile menu", async ({ page, isMobile }) => {
  test.skip(!isMobile);
  await page.goto("/");
  await page.getByRole("button", { name: "Open menu" }).click();
  expect(await scan(page)).toEqual([]);
});
