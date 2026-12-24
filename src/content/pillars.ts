import type { IllustrationKey } from "./illustrations";

export type PillarTone = "red" | "green" | "blue" | "navy" | "parchment";

export interface Pillar {
  slug: string;
  number: string;
  title: string;
  idea: string;
  explanation: string[];
  question: string;
  actions: string[];
  tone: PillarTone;
  art: IllustrationKey | "seats" | "figure";
  related: string[];
  resources: string[];
}

export const pillars: Pillar[] = [
  {
    slug: "seat-at-the-table", number: "01", title: "Seat at the Table",
    idea: "Young people are missing where decisions are made.",
    explanation: [
      "Laws, budgets and public priorities are settled by the people in the room. When young Liberians are not there, their experience of school, work and daily costs has to arrive second-hand.",
      "This pillar is about presence: knowing which rooms exist, how people get into them, and being ready when the time comes.",
    ],
    question: "Who is in the room when your future is discussed?",
    actions: ["Learn the age and residency rules for standing for the Legislature.", "Find out who represents your district and your county.", "Read one bill that affects your community and note your questions."],
    tone: "navy", art: "emptySeat", related: ["youth-voices-matter", "join-register-show-up", "did-you-know"], resources: ["who-can-stand", "legislature-at-a-glance"],
  },
  {
    slug: "invest-in-us", number: "02", title: "Invest in Us",
    idea: "Investing in young people builds the country.",
    explanation: [
      "Skills, schooling and a first fair chance are not favours. They are how a country grows the people who will run it.",
      "Leadership needs preparation too: reading a budget, asking a clear question, listening to people who disagree with you, and learning from those who have done the work before.",
    ],
    question: "What would change if we prepared leaders before we needed them?",
    actions: ["Teach someone a skill you already have.", "Ask an experienced person in your community to talk you through how a decision was made.", "Practise saying your community's priority in two minutes."],
    tone: "green", art: "workshop", related: ["politics-is-personal", "seat-at-the-table", "its-in-your-hands"], resources: ["public-money", "bill-to-law"],
  },
  {
    slug: "politics-is-personal", number: "03", title: "Politics is Personal",
    idea: "Policy shows up in fuel, rice and school fees.",
    explanation: [
      "The Legislature has the power to levy taxes and duties and to appropriate public money. Those choices reach the pump, the market stall and the classroom.",
      "You do not need to follow party arguments to follow your own money. Start with the thing you pay for every week and ask which public decision touches it.",
    ],
    question: "Which price in your week is shaped by a public decision?",
    actions: ["Write down three costs your household feels most.", "Find out which legislative committee covers one of them.", "Ask what the national budget sets aside for it."],
    tone: "blue", art: "everydayCosts", related: ["invest-in-us", "did-you-know", "youth-voices-matter"], resources: ["public-money", "bill-to-law"],
  },
  {
    slug: "youth-voices-matter", number: "04", title: "Youth Voices Matter",
    idea: "Young Liberians have something to say.",
    explanation: [
      "Market sellers, students, riders, farmers and first-time voters all hold knowledge about what their communities need.",
      "We publish a young person's words or image only with their recorded consent, and with guardian consent for anyone under 18. Real voices, or none.",
    ],
    question: "What does your community know that decision-makers need to hear?",
    actions: ["Listen to three people your age before you speak for them.", "Put one local issue into 200 characters.", "Share it with respect: name the problem, not a person."],
    tone: "parchment", art: "conversation", related: ["seat-at-the-table", "its-in-your-hands", "politics-is-personal"], resources: ["bill-to-law", "who-can-stand"],
  },
  {
    slug: "its-in-your-hands", number: "05", title: "It's in Your Hands",
    idea: "Your vote and your voice are power.",
    explanation: [
      "One vote seems small. Until they add up.",
      "Power is not only for election day. It is in turning up, asking a clear question, following what your representative does and remembering it.",
    ],
    question: "What will you do with yours?",
    actions: ["If you are 18 or over, make sure you are registered to vote when registration opens.", "Follow one public promise through the year.", "Bring a friend who thinks it makes no difference."],
    tone: "red", art: "raisedHands", related: ["join-register-show-up", "youth-voices-matter", "did-you-know"], resources: ["who-can-stand", "public-money"],
  },
  {
    slug: "did-you-know", number: "06", title: "Did You Know?",
    idea: "Facts that make the case.",
    explanation: [
      "A good argument starts with a number you can check. Every figure we publish carries its source and year.",
      "If we cannot source it, we do not print it. If you find one that is wrong, tell us so we can correct it.",
    ],
    question: "How many seats are there, and who can hold one?",
    actions: ["Check a figure before you repeat it.", "Read Articles 29 to 49 of the Constitution on the Legislature.", "Share one fact with its source, not without it."],
    tone: "navy", art: "figure", related: ["seat-at-the-table", "politics-is-personal", "its-in-your-hands"], resources: ["legislature-at-a-glance", "who-can-stand"],
  },
  {
    slug: "join-register-show-up", number: "07", title: "Join, Register, Show Up",
    idea: "Join the work. Register to vote. Show up.",
    explanation: [
      "Ideas move when people do. Young Liberians, mentors and institutions each have a part.",
      "Telling us you are interested does not mean selection, endorsement, funding or candidacy. It means you want to take part.",
    ],
    question: "Are you in?",
    actions: ["Tell us how you want to take part.", "Invite an elder to mentor, or offer to mentor yourself.", "Show up to a public meeting in your community."],
    tone: "red", art: "raisedHand", related: ["its-in-your-hands", "seat-at-the-table", "invest-in-us"], resources: ["who-can-stand", "bill-to-law"],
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
