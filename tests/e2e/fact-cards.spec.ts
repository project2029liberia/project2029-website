import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "./helpers";

test.use({ contextOptions: { reducedMotion: "reduce" } });

test("Did you know deck shuffles by drag, click, button and arrow key", async ({ page }) => {
  await page.goto("/pillars/did-you-know");
  // The original figures stay where they were; the deck is its own section.
  await expect(page.getByRole("region", { name: "Sourced figures" }).getByRole("listitem")).toHaveCount(4);
  const deck = page.getByRole("group", { name: "Did you know? cards" });
  const count = (n: number) => expect(deck.getByText(`${n} of 4`)).toBeVisible();
  const card = deck.getByRole("listitem"); // only the top card is exposed
  await expect(card).toContainText("seats in the House of Representatives");

  await card.evaluate((el) => el.scrollIntoView({ block: "center", behavior: "instant" }));
  const drag = async (by: number) => {
    const box = (await card.boundingBox())!;
    const x = box.x + box.width / 2;
    const y = box.y + box.height / 2;
    await page.mouse.move(x, y);
    await page.mouse.down();
    await page.mouse.move(x + by, y, { steps: 5 });
    await page.mouse.up();
  };
  await drag(40); // too short: snaps back
  await count(1);
  await drag(-150);
  await count(2);
  await expect(card).toContainText("seats in the Senate");
  await card.click({ position: { x: 40, y: 120 } });
  await count(3);
  await deck.getByRole("button", { name: "Next fact" }).click();
  await count(4);
  await page.keyboard.press("ArrowRight");
  await count(1);
  await deck.getByRole("button", { name: "Previous fact" }).click();
  await count(4);

  // Every colour of card must pass contrast checks.
  for (let n = 0; n < 4; n++) {
    expect((await new AxeBuilder({ page }).include("[aria-roledescription=carousel]").analyze()).violations).toEqual([]);
    await deck.getByRole("button", { name: "Next fact" }).click();
  }
});
