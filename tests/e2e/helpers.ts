import { expect, test as base, type Page } from "@playwright/test";

/** Every test fails on console errors, page errors and broken requests. */
export const test = base.extend<{ problems: string[] }>({
  problems: [
    async ({ page }, use) => {
      const problems: string[] = [];
      page.on("console", (m) => m.type() === "error" && problems.push(m.text()));
      page.on("pageerror", (e) => problems.push(e.message));
      page.on("response", (r) => r.status() >= 400 && problems.push(`${r.status()} ${r.url()}`));
      // Stand in for the embedded Google Form so tests do not depend on Google.
      await page.route("https://docs.google.com/**", (route) =>
        route.fulfill({ contentType: "text/html", body: '<!doctype html><html lang="en"><title>Form stand-in</title><body><h1>Form stand-in</h1></body></html>' }),
      );
      await use(problems);
      expect(problems, "browser errors or failed requests").toEqual([]);
    },
    { auto: true },
  ],
});
export { expect };

export const routes = [
  "/", "/about", "/pillars",
  ...["seat-at-the-table", "invest-in-us", "politics-is-personal", "youth-voices-matter", "its-in-your-hands", "did-you-know", "join-register-show-up"].map((s) => `/pillars/${s}`),
  "/youth-voices", "/resources",
  ...["bill-to-law", "who-can-stand", "legislature-at-a-glance", "public-money"].map((s) => `/resources/${s}`),
  "/gallery-video", "/get-involved", "/privacy",
];

/** Use the real navigation: the bar on wide screens, the drawer on small ones. */
export async function navigate(page: Page, label: string) {
  const menu = page.getByRole("button", { name: "Open menu" });
  if (await menu.isVisible()) {
    await menu.click();
    await page.getByRole("navigation", { name: "Mobile" }).getByRole("link", { name: label }).click();
    await expect(page.getByRole("dialog", { name: "Menu" })).toBeHidden();
  } else if (label === "Get Involved") {
    await page.getByRole("banner").getByRole("link", { name: label }).click();
  } else {
    await page.getByRole("navigation", { name: "Main" }).getByRole("link", { name: label }).click();
  }
}

export const overflow = (page: Page) => page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
