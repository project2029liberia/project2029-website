import type { IllustrationKey } from "./illustrations";

export type PillarTone = "red" | "green" | "blue" | "navy" | "parchment";

/** The five strategic pillars, worded as in the team's Public Identity & Positioning Framework. */
export interface Pillar {
  slug: string;
  number: string;
  title: string;
  idea: string;
  detail: string;
  activities: string[];
  tone: PillarTone;
  art: IllustrationKey;
  related: string[];
  resources: string[];
}

export const pillars: Pillar[] = [
  {
    slug: "identify", number: "01", title: "Identify",
    idea: "Discover the next generation of legislative leaders.",
    detail: "Identify emerging young Liberians across all 15 counties and the diaspora who demonstrate leadership potential, community engagement, and an interest in public service.",
    activities: ["Community outreach", "Leadership mapping", "Open expressions of interest", "County-level engagement"],
    tone: "navy", art: "emptySeat", related: ["vet", "prepare", "elect"], resources: ["who-can-stand", "legislature-at-a-glance"],
  },
  {
    slug: "vet", number: "02", title: "Vet",
    idea: "Promote integrity, credibility, and service-oriented leadership.",
    detail: "Develop transparent, fair, and consistent assessment processes to evaluate prospective leaders' qualifications, community involvement, ethical conduct, and commitment to democratic principles.",
    activities: ["Eligibility reviews", "Structured interviews", "Community feedback", "Conflict-of-interest disclosures", "Independent review procedures"],
    tone: "parchment", art: "conversation", related: ["identify", "prepare", "account"], resources: ["who-can-stand", "legislature-at-a-glance"],
  },
  {
    slug: "prepare", number: "03", title: "Prepare",
    idea: "Build the capacity to lead and legislate.",
    detail: "Equip emerging leaders with the knowledge and practical skills necessary to understand legislative responsibilities, public policy, constituent engagement, ethical leadership, and democratic governance.",
    activities: ["Legislative leadership academy", "Mentorship", "Policy workshops", "Public speaking", "Community consultations", "Governance training"],
    tone: "green", art: "workshop", related: ["vet", "elect", "account"], resources: ["bill-to-law", "public-money"],
  },
  {
    slug: "elect", number: "04", title: "Elect",
    idea: "Expand informed participation in legislative elections.",
    detail: "Promote public understanding of the electoral process, the responsibilities of legislators, and opportunities for lawful democratic participation ahead of Liberia's 2029 elections.",
    activities: ["Nonpartisan voter education", "Public candidate forums with consistent participation rules", "Election information", "Electoral rights awareness"],
    tone: "red", art: "raisedHands", related: ["prepare", "account", "identify"], resources: ["who-can-stand", "legislature-at-a-glance"],
  },
  {
    slug: "account", number: "05", title: "Account",
    idea: "Strengthen accountability beyond election day.",
    detail: "Establish mechanisms for citizens to understand legislative performance, monitor public commitments, and engage elected representatives through constructive, evidence-based dialogue.",
    activities: ["Legislative accountability platform", "Public scorecards based on verifiable indicators", "Constituent forums", "Legislative tracking", "Periodic performance reports"],
    tone: "blue", art: "everydayCosts", related: ["elect", "prepare", "identify"], resources: ["public-money", "bill-to-law"],
  },
];

export const getPillar = (slug: string) => pillars.find((p) => p.slug === slug);

/** Field colour and approved text pairing for each tone. Lives here so server and client share it. */
export const toneClass: Record<PillarTone, string> = {
  red: "bg-red text-white on-dark",
  green: "bg-green text-white on-dark",
  blue: "bg-blue text-parchment on-dark",
  navy: "bg-navy text-parchment on-dark",
  parchment: "bg-parchment text-navy",
};

/** The formation the seventy-three chairs take for each pillar, and what it shows. */
export const pillarChairs = {
  identify: { form: "crowd", label: "Seventy-three chairs facing every way, like a crowd. One is gold and marked: Your seat?" },
  vet: { form: "queue", label: "Seventy-three chairs in one winding queue. The gold chair is at the end of the line." },
  prepare: { form: "rows", label: "Rows of chairs, like a classroom, facing one gold chair at the front." },
  elect: { form: "tick", label: "Chairs arranged as a tick, like a mark on a ballot. The gold chair is at its tip." },
  account: { form: "circle", label: "Three rings of chairs around one gold chair in the middle." },
} as const;
export const chairsFor = (p: Pillar) => pillarChairs[p.slug as keyof typeof pillarChairs];
