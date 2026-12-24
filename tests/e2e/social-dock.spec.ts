import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "./helpers";

test.use({ contextOptions: { reducedMotion: "reduce" } });

test("social box expands to the team's accounts and collapses", async ({ page }) => {
  await page.goto("/");
  const dock = page.getByRole("complementary", { name: "Social media" });
  const follow = dock.getByRole("button", { name: "Follow us" });
  await follow.click();
  await expect(dock.getByRole("link", { name: /Facebook/ })).toHaveAttribute("href", "https://www.facebook.com/share/1CkPzF6xfC/");
  await expect(dock.getByRole("link", { name: /Instagram/ })).toHaveAttribute("href", "https://www.instagram.com/project2029_lib");
  await expect(dock.getByRole("link", { name: /YouTube/ })).toHaveAttribute("href", "https://www.youtube.com/@Project2029Liberia");
  expect((await new AxeBuilder({ page }).include("aside[aria-label='Social media']").analyze()).violations).toEqual([]);
  await page.keyboard.press("Escape");
  await expect(follow).toBeFocused();
});
