import { SHOW_DRAFTS } from "@/lib/env";
import type { ApprovalStatus } from "./types";

export interface Video {
  id: string;
  title: string;
  description: string;
  status: ApprovalStatus;
  /** 11-character YouTube id. Without one the viewer shows an unavailable state. */
  youtubeId?: string;
}

export interface Photo {
  id: string;
  src: string;
  alt: string;
  caption: string;
  place: string;
  date: string;
  consentRecorded: string;
  width: number;
  height: number;
}

export const allVideos: Video[] = [
  { id: "placeholder-video", title: "Explainer video: title to come", description: "Placeholder. No video has been produced or supplied yet.", status: "placeholder" },
];

/** Add consented photographs here (files in /public/photos). None supplied yet. */
export const photos: Photo[] = [];

export const visibleVideos = (includeDrafts = SHOW_DRAFTS) =>
  allVideos.filter((v) => v.status !== "placeholder" || includeDrafts);
