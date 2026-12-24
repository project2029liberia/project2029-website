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

test("drafts: note-of-interest form validates and confirms as a demo", async ({ page }, info) => {
  await page.setExtraHTTPHeaders({ "x-forwarded-for": `journey-${info.project.name}-${info.retry}-${info.repeatEachIndex}-${Date.now()}` });
  await page.goto("/get-involved");
  await expect(page.getByText("Demonstration form.")).toBeVisible();
  const send = page.getByRole("button", { name: "Try the demo submission" });
  await send.click();
  await expect(page.getByRole("alert").filter({ hasText: "highlighted fields" })).toBeFocused();
  await expect(page.getByText("Enter your name.")).toBeVisible();
  await expect(page.getByLabel("Your name")).toHaveAttribute("aria-invalid", "true");

  await page.getByText("Legislator or institution").click();
  await page.getByLabel("Your name").fill("Test Person");
  await page.getByLabel("Email or phone / WhatsApp").fill("test@example.org");
  await page.getByLabel("County").selectOption("Bong");
  await page.getByRole("checkbox").check();
  await send.click();
  await expect(page.getByText("Name your institution.")).toBeVisible();
  await page.getByLabel("Institution", { exact: true }).fill("Test library");
  await page.waitForTimeout(2100); // the server rejects forms filled faster than a person could
  const response = page.waitForResponse("**/api/interest");
  await send.click();
  expect((await response).status()).toBe(200);
  await expect(page.getByRole("heading", { name: "Demo complete." })).toBeVisible();
  await expect(page.getByText("you are not registered")).toBeVisible();
  expect(await page.evaluate(() => localStorage.length + sessionStorage.length)).toBe(0);
});
