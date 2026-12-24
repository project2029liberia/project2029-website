import type { SourceId } from "./sources";
import type { ApprovalStatus } from "./types";

export const resourceTypes = ["Civic guide", "Legislative explainer", "Fact sheet", "Article"] as const;
export type ResourceType = (typeof resourceTypes)[number];

export interface Resource {
  slug: string;
  type: ResourceType;
  title: string;
  description: string;
  status: ApprovalStatus;
  sources: SourceId[];
  sections: { heading: string; paragraphs?: string[]; points?: string[] }[];
}

export const resources: Resource[] = [
  {
    slug: "bill-to-law", type: "Legislative explainer", title: "How a bill becomes law",
    description: "From introduction in either house to the President's desk, and what you can do at each step.",
    status: "sourced", sources: ["constitution"],
    sections: [
      { heading: "Two houses, both must pass it", paragraphs: ["Liberia's Legislature has a Senate and a House of Representatives. Both must pass all legislation (Article 29). One rule to remember: revenue and other financial bills must begin in the House of Representatives; the Senate may propose or agree to changes (Article 34(d)(i))."] },
      { heading: "Committees look closely", paragraphs: ["Each house sets its own rules and establishes its own committees (Article 38). Ask which committee has a bill and whether it is hearing from the public."] },
      { heading: "The President decides", paragraphs: ["A bill passed by both houses goes to the President. If approved, it becomes law. If not, it returns with objections to the house where it began (Article 35)."] },
      { heading: "Overriding a veto, and silence", paragraphs: ["A two-thirds vote of the members in each house can override a veto. If the President does not return a bill within twenty days, it becomes law as if signed, unless the Legislature's adjournment prevents its return (Article 35)."] },
      { heading: "What you can do", points: ["Ask your representative's office for the text of the bill.", "Read it with others and write down plain questions.", "Follow it to the end: passage, signature, and the budget that pays for it."] },
    ],
  },
  {
    slug: "who-can-stand", type: "Civic guide", title: "Who can stand for the Legislature?",
    description: "Age, residency and voting rules from the Constitution, in plain English.",
    status: "sourced", sources: ["constitution"],
    sections: [
      { heading: "Age", points: ["House of Representatives: at least 25 years old (Article 30(a)).", "Senate: at least 30 years old (Article 30(a))."] },
      { heading: "Residency and tax", paragraphs: ["You must be a citizen, have been domiciled in the country or constituency you wish to represent for at least one year before the election, and be a taxpayer (Article 30)."] },
      { heading: "Terms", points: ["Representatives serve six years (Article 48).", "Senators serve nine years (Article 45)."] },
      { heading: "Voting starts at 18", paragraphs: ["Every Liberian citizen aged 18 or over has the right to be registered and to vote (Article 77(b)). You can shape the Legislature years before you can sit in it."] },
      { heading: "Before you decide", paragraphs: ["This guide is a starting point, not legal advice. Electoral law and National Elections Commission regulations set further requirements. Check them before acting."] },
    ],
  },
  {
    slug: "legislature-at-a-glance", type: "Fact sheet", title: "The Legislature at a glance",
    description: "Seats, terms and powers on one page.",
    status: "sourced", sources: ["constitution", "euEom"],
    sections: [
      { heading: "Seats", points: ["House of Representatives: 73 seats, one per electoral district.", "Senate: 30 seats, two for each of the 15 counties (Article 45)."] },
      { heading: "Terms", points: ["Representatives: six years (Article 48).", "Senators: nine years (Article 45)."] },
      { heading: "Some of its powers (Article 34)", points: ["Levy taxes, duties and other revenues, and borrow money.", "Make appropriations for government.", "Create new counties and other political sub-divisions."] },
      { heading: "Sessions", paragraphs: ["The Legislature meets in regular session once a year, beginning on the second working Monday in January (Article 32(a))."] },
    ],
  },
  {
    slug: "public-money", type: "Article", title: "Follow the money that follows you",
    description: "Why the national budget belongs in conversations about fuel, rice and school fees.",
    status: "sourced", sources: ["constitution"],
    sections: [
      { heading: "Who holds the purse", paragraphs: ["The Constitution gives the Legislature the power to levy taxes and duties, to borrow, and to make appropriations (Article 34(d)). Revenue bills start in the House of Representatives."] },
      { heading: "Why that reaches you", paragraphs: ["Duties and taxes can affect what goods cost. Appropriations decide what public services have to work with. Prices have many causes, so ask carefully: which part of this one is a public decision?"] },
      { heading: "Education", paragraphs: ["The Constitution commits the Republic to equal access to educational opportunities for all citizens, to the extent of available resources (Article 6). The budget is where “available resources” gets decided."] },
      { heading: "Three questions to carry", points: ["How much was set aside for this?", "Was it spent?", "What changed where I live?"] },
    ],
  },
];

export const getResource = (slug: string) => resources.find((r) => r.slug === slug);

export const billStages = [
  { title: "Introduced", body: "A bill begins in the Senate or the House. Money bills must begin in the House.", cite: "Arts. 29, 34(d)(i)", ask: "Get the text early." },
  { title: "Committee", body: "Each house runs its own committees under its own rules of procedure.", cite: "Art. 38", ask: "Find out which committee has it." },
  { title: "Both houses", body: "The Senate and the House of Representatives must both pass it.", cite: "Art. 29", ask: "Ask your representative where they stand." },
  { title: "President", body: "Approval makes it law. A veto can be overridden by two-thirds in each house.", cite: "Art. 35", ask: "Then follow the money and the delivery." },
];
