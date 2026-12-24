import type { SourceId } from "./sources";

export interface Fact {
  id: string;
  figure: string;
  label: string;
  detail: string;
  source: SourceId;
  locator: string;
}

export const facts: Fact[] = [
  { id: "house-seats", figure: "73", label: "seats in the House of Representatives", detail: "One for each electoral district.", source: "euEom", locator: "2023 elections" },
  { id: "senate-seats", figure: "30", label: "seats in the Senate", detail: "Two for each of the 15 counties.", source: "euEom", locator: "2023 elections; Constitution, Art. 45" },
  { id: "house-age", figure: "25", label: "the youngest age to sit in the House", detail: "For the Senate it is 30.", source: "constitution", locator: "Article 30(a)" },
  { id: "voting-age", figure: "18", label: "the age you can register and vote", detail: "Every Liberian citizen aged 18 or over has that right.", source: "constitution", locator: "Article 77(b)" },
];
