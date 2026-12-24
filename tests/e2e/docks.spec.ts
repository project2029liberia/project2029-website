import { expect, test } from "./helpers";

for (const path of ["/about", "/pillars", "/pillars/did-you-know", "/youth-voices", "/resources", "/gallery-video", "/get-involved", "/privacy"]) {
  test(`Watch and Follow us are on ${path}`, async ({ page }) => {
    await page.goto(path);
    for (const name of ["Watch", "Follow us"]) {
      await expect(page.getByRole("button", { name })).toBeInViewport();
    }
  });
}

// Motion is left on: the fault only appeared once the page transition had run.
test("Watch and Follow us stay on screen after navigating home", async ({ page }) => {
  await page.goto("/about");
  await page.locator('header a[href="/"]').first().click();
  await expect(page).toHaveURL("/");
  for (const name of ["Watch", "Follow us"]) {
    await expect(page.getByRole("button", { name })).toBeInViewport();
  }
});
