import { describe, expect, it } from "vitest";
import { facts } from "@/content/facts";
import { pillars, chairsFor } from "@/content/pillars";
import { boxFor, CHAIRS, seats, type Form } from "@/lib/chairs";

const forms: Form[] = ["word:SEAT?", "word:2029", ...facts.map((f) => `word:${f.figure}` as Form), ...pillars.map((p) => chairsFor(p).form), "stairs", "bubble", "book", "eye", "table", "lock", "line"];

describe("chair formations", () => {
  it("has one chair for every House seat in the sourced figure", () => {
    expect(String(CHAIRS)).toBe(facts.find((f) => f.id === "house-seats")!.figure);
  });
  it.each(forms)("%s uses every chair and keeps them inside the picture", (form) => {
    for (const box of [boxFor(form), boxFor(form, true)]) {
      const all = seats(form, box);
      expect(all).toHaveLength(CHAIRS);
      for (const p of all) {
        expect(p.x - p.s / 2).toBeGreaterThanOrEqual(0);
        expect(p.x + p.s / 2).toBeLessThanOrEqual(box[0]);
        expect(p.y - p.s / 2).toBeGreaterThanOrEqual(0);
        expect(p.y + p.s / 2).toBeLessThanOrEqual(box[1]);
      }
    }
  });
});
