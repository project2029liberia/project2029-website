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
  await page.getByRole("main").locator('a[href="/pillars/politics-is-personal"]').first().click();
  await expect(page).toHaveURL("/pillars/politics-is-personal");
  await expect(page.locator("h1")).toContainText(/politics is personal/i);
  await page.getByRole("link", { name: "All seven pillars" }).click();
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
