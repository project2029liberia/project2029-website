import { Plus } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { connection } from "next/server";
import { Art } from "@/components/art";
import { InterestForm } from "@/components/interest-form";
import { MembershipForm } from "@/components/membership-form";
import { Stage } from "@/components/page-opening";
import { introduction } from "@/content/identity";
import { illustrations } from "@/content/illustrations";
import { SHOW_DRAFTS } from "@/lib/env";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta("Get Involved", "Step up and show up: ways for young Liberians, mentors and institutions to take part in Project 2029.", "/get-involved");

const faqs = [
  ["Is Project 2029 a political party?", "No. It is a non-partisan civic and youth leadership initiative of YOLLAI. It does not endorse any candidate or party."],
  ["Does sending the form make me a member or a candidate?", "No. It does not automatically make you a member or give you a leadership role, and it does not mean selection, endorsement, funding or candidacy."],
  ["What do you do with my details?", "They are collected through Google Forms and used for registration, communication and administration. The privacy notice explains more."],
  ["I am under 18. Can I send the form?", "Please do not. Talk with a parent or guardian, and read the guides in our resource library in the meantime."],
];

export default async function GetInvolved() {
  // Read the delivery configuration at request time, not at build time.
  await connection();
  const demo = !process.env.INTEREST_WEBHOOK_URL;
  // The site's own short form appears only once it can deliver (or on draft previews),
  // so nobody mistakes the demonstration for the real registration above it.
  const showInterestForm = !demo || SHOW_DRAFTS;
  return (
    <>
      <Stage tone="red" form="table" layout="inside" seatTag="below" label="Seventy-three chairs around one long table. The gold chair is pulled out for you, and marked: Your seat?"
        title="Step up. Show up." lead="Young Liberians, mentors and institutions each have a part. Choose yours.">
        <a href="#register" className="btn btn-navy">Join the movement</a>
      </Stage>

      <section id="register" aria-labelledby="register-h" className="bg-white">
        <div className="wrap section">
          <div className="mb-14 grid items-center gap-x-[clamp(2rem,6vw,6rem)] gap-y-9 md:grid-cols-[1.7fr_1fr]">
            <div className="grid gap-7">
              <h2 id="register-h" className="t-display text-navy">Register with us.</h2>
              <p className="t-statement">{introduction}</p>
            </div>
            <Art art={illustrations.raisedHand} sizes="(min-width: 48rem) 30vw, 20rem" className="max-md:max-w-xs" />
          </div>
          <MembershipForm />
        </div>
      </section>

      {showInterestForm && (
        <section id="interest" aria-labelledby="interest-h">
          <div className="wrap section">
            <h2 id="interest-h" className="t-title mb-10 text-navy">Or send a short note of interest.</h2>
            <InterestForm demo={demo} />
          </div>
        </section>
      )}

      <section aria-labelledby="faq-h" className="wrap section">
        <h2 id="faq-h" className="t-display text-navy">Before you send it</h2>
        <div className="mt-9 border-b-4 border-navy">
          {faqs.map(([q, a]) => (
            <details key={q} className="border-t-4 border-navy">
              <summary className="flex min-h-16 cursor-pointer items-center justify-between gap-6 py-5 font-statement text-[clamp(1.3rem,2.2vw,2rem)] font-black leading-tight text-navy hover:text-red">{q}<Plus aria-hidden="true" className="faq-icon flex-none text-red" /></summary>
              <p className="max-w-[36em] pb-7 text-lg">{a}</p>
            </details>
          ))}
        </div>
        <p className="mt-7"><Link href="/privacy" className="link-arrow text-navy">Read the privacy notice</Link></p>
      </section>
    </>
  );
}
