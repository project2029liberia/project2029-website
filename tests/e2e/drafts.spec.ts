import AxeBuilder from "@axe-core/playwright";
import { expect, navigate, test } from "./helpers";

test.use({ contextOptions: { reducedMotion: "reduce" } });

test("drafts: Home → Youth Voices → story, marked as a placeholder", async ({ page }) => {
  await page.goto("/");
  await navigate(page, "Youth Voices");
  await page.getByRole("main").locator('a[href="/youth-voices/placeholder-featured"]').first().click();
  await expect(page).toHaveURL("/youth-voices/placeholder-featured");
  await expect(page.locator("h1")).toBeVisible();
  await expect(page.getByText(/placeholder/i).first()).toBeVisible();
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /noindex/);
  await page.reload();
  expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([]);
});

test("drafts: video viewer shows an unavailable state", async ({ page }) => {
  await page.goto("/gallery-video");
  await page.getByRole("button", { name: /Explainer video/ }).click();
  await expect(page.getByText("This video is not available yet.")).toBeVisible();
  await page.getByRole("button", { name: "Close video" }).click();
  await expect(page.locator("iframe")).toHaveCount(0);
});
