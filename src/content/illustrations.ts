import type { StaticImageData } from "next/image";
import conversation from "@/assets/illustrations/conversation.webp";
import emptySeat from "@/assets/illustrations/empty-seat.webp";
import everydayCosts from "@/assets/illustrations/everyday-costs.webp";
import handover from "@/assets/illustrations/handover-sunrise.webp";
import raisedHand from "@/assets/illustrations/raised-hand.webp";
import raisedHands from "@/assets/illustrations/raised-hands.webp";
import studyCircle from "@/assets/illustrations/study-circle.webp";
import workshop from "@/assets/illustrations/workshop-table.webp";

export interface Illustration {
  id: string;
  src: StaticImageData;
  alt: string;
  caption: string;
}

export const illustrations = {
  emptySeat: { id: "empty-seat", src: emptySeat, alt: "A long oval council table seen from above, ringed by dark chairs, with one empty chair in gold.", caption: "One seat at the table, still empty" },
  workshop: { id: "workshop-table", src: workshop, alt: "A work table holding a sewing machine, a spanner, an open notebook, coins and a young plant in a tin.", caption: "Tools, lessons and a start" },
  everydayCosts: { id: "everyday-costs", src: everydayCosts, alt: "A fuel pump, a bag labelled parboiled rice, and a school exercise book with a pen, stacked one above the other.", caption: "Fuel, rice and school fees" },
  conversation: { id: "conversation", src: conversation, alt: "Three young people in conversation against a red background, one holding a radio handset, another a small device.", caption: "Young people talking it through" },
  raisedHands: { id: "raised-hands", src: raisedHands, alt: "Seven raised hands of different heights in deep navy.", caption: "Many hands" },
  raisedHand: { id: "raised-hand", src: raisedHand, alt: "Silhouette of a young person raising one hand high in front of a single large star on red.", caption: "Show up" },
  handover: { id: "handover-sunrise", src: handover, alt: "On a running track by the sea, a grey-haired runner passes a baton marked with a star to a young runner already sprinting ahead, as the sun rises between palm trees.", caption: "Carried forward, across generations" },
  studyCircle: { id: "study-circle", src: studyCircle, alt: "Several pairs of hands studying open notebooks around a wooden table, with pencils and a magnifying glass.", caption: "Read it together" },
} satisfies Record<string, Illustration>;

export type IllustrationKey = keyof typeof illustrations;
