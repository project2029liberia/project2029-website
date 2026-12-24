import { SHOW_DRAFTS } from "@/lib/env";
import type { IllustrationKey } from "./illustrations";
import type { ApprovalStatus } from "./types";

export const storyCategories = ["Jobs & skills", "Education", "Roads", "Health"] as const;
export type StoryCategory = (typeof storyCategories)[number];

export interface Story {
  slug: string;
  title: string;
  summary: string;
  category: StoryCategory;
  status: ApprovalStatus;
  /** Set only on published stories with recorded consent. */
  person?: { name: string; county: string; consentRecorded: string; portrait: string };
  body: string[];
  art: IllustrationKey;
  featured?: boolean;
}

const placeholderBody = [
  "[Placeholder] This is where a young Liberian's story will appear, in their own words, once it has been collected with recorded consent.",
  "[Placeholder] Include: what the issue looks like in daily life, what the person has seen or tried, and what they want decision-makers to understand.",
  "[Placeholder] Before publishing: record consent (guardian consent under 18), confirm the county, check every figure, and remove anything about named officials, candidates or parties.",
];

/** No real stories have been supplied yet. Everything here is an editorial placeholder. */
export const allStories: Story[] = [
  { slug: "placeholder-featured", title: "Featured story: headline to come", summary: "Placeholder for the lead story. Not a real person or quote.", category: "Jobs & skills", status: "placeholder", body: placeholderBody, art: "conversation", featured: true },
  { slug: "placeholder-education", title: "Education story: headline to come", summary: "Placeholder entry. Not a real person or quote.", category: "Education", status: "placeholder", body: placeholderBody, art: "studyCircle" },
  { slug: "placeholder-roads", title: "Roads story: headline to come", summary: "Placeholder entry. Not a real person or quote.", category: "Roads", status: "placeholder", body: placeholderBody, art: "handover" },
];

export const visibleStories = (includeDrafts = SHOW_DRAFTS) =>
  allStories.filter((s) => s.status !== "placeholder" || includeDrafts);
