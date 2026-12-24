/**
 * approved    – wording confirmed by the Project 2029 brand guidelines (v1, approved 19 Nov 2026)
 * sourced     – factual, cites a published source; still awaiting the content approver
 * placeholder – editorial stand-in; never rendered unless NEXT_PUBLIC_SHOW_DRAFTS=true
 */
export type ApprovalStatus = "approved" | "sourced" | "placeholder";

export interface Source {
  id: string;
  title: string;
  publisher: string;
  year: number;
  url: string;
  verified: string;
}
