import { z } from "zod";

// Our Content-Security-Policy forbids eval; stop zod probing for it.
z.config({ jitless: true });

export const counties = ["Bomi", "Bong", "Gbarpolu", "Grand Bassa", "Grand Cape Mount", "Grand Gedeh", "Grand Kru", "Lofa", "Margibi", "Maryland", "Montserrado", "Nimba", "River Gee", "Rivercess", "Sinoe", "Outside Liberia"] as const;

export const pathways = [
  { id: "young", label: "Young Liberian", blurb: "You want to learn how the Legislature works and get ready to lead.", prompt: "What issue matters most where you live? (optional)" },
  { id: "mentor", label: "Mentor or elder", blurb: "You have experience and want to help carry it forward.", prompt: "What experience could you share? (optional)" },
  { id: "institution", label: "Legislator or institution", blurb: "You can open processes, share knowledge or host learning.", prompt: "How could your institution help? (optional)" },
] as const;

export type PathwayId = (typeof pathways)[number]["id"];

const contactOk = (v: string) =>
  /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v) || /^\+?[\d\s()-]{7,20}$/.test(v);

export const interestSchema = z
  .object({
    name: z.string().trim().min(2, "Enter your name.").max(80, "Keep your name under 80 characters."),
    contact: z.string().trim().max(120, "That is too long.").refine(contactOk, "Enter an email address or a phone number we can reach."),
    county: z.enum(counties, { error: "Choose your county." }),
    pathway: z.enum(["young", "mentor", "institution"], { error: "Choose how you want to take part." }),
    organisation: z.string().trim().max(120, "Keep it under 120 characters.").optional().default(""),
    message: z.string().trim().max(500, "Keep it under 500 characters.").optional().default(""),
    consent: z.literal(true, { error: "Please confirm before sending." }),
  })
  .superRefine((v, ctx) => {
    if (v.pathway === "institution" && !v.organisation)
      ctx.addIssue({ code: "custom", path: ["organisation"], message: "Name your institution." });
  });

export type InterestInput = z.input<typeof interestSchema>;
export type FieldErrors = Partial<Record<keyof InterestInput, string>>;

export function fieldErrors(error: z.ZodError): FieldErrors {
  const out: FieldErrors = {};
  for (const issue of error.issues) {
    const key = issue.path[0] as keyof InterestInput;
    out[key] ??= issue.message;
  }
  return out;
}
