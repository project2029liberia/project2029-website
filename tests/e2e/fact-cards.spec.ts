import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "./helpers";

test.use({ contextOptions: { reducedMotion: "reduce" } });

test("Did you know cards swap by button, arrow key and swipe", async ({ page }) => {
  await page.goto("/pillars/did-you-know");
  const deck = page.getByRole("group", { name: "Did you know?" });
  await expect(deck.getByText("seats in the House of Representatives")).toBeVisible();
  await deck.getByRole("button", { name: "Next fact" }).click();
  await expect(deck.getByText("seats in the Senate")).toBeVisible();
  await expect(deck.getByText("seats in the House of Representatives")).toBeHidden();
  await page.keyboard.press("ArrowRight");
  await expect(deck.getByText("the youngest age to sit in the House")).toBeVisible();

  // Drag across the middle of the card, clear of the sticky header.
  const item = deck.getByRole("listitem");
  await item.evaluate((el) => el.scrollIntoView({ block: "center", behavior: "instant" }));
  const card = (await item.boundingBox())!;
  const y = card.y + card.height / 2;
  await page.mouse.move(card.x + card.width - 30, y);
  await page.mouse.down();
  await page.mouse.move(card.x + 30, y);
  await page.mouse.up();
  await expect(deck.getByText("4 of 4")).toBeVisible();

  // Every colour of card must pass contrast checks.
  for (let n = 0; n < 4; n++) {
    expect((await new AxeBuilder({ page }).include("[aria-roledescription=carousel]").analyze()).violations).toEqual([]);
    await deck.getByRole("button", { name: "Next fact" }).click();
  }
  await deck.getByRole("button", { name: "Previous fact" }).click();
  await expect(deck.getByText("3 of 4")).toBeVisible();
});
