import { ArrowDown, Plus } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { connection } from "next/server";
import { InterestForm } from "@/components/interest-form";
import { Lines } from "@/components/page-opening";
import { illustrations } from "@/content/illustrations";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta("Get Involved", "Step up and show up: ways for young Liberians, mentors and institutions to take part in Project 2029.", "/get-involved");

const faqs = [
  ["Is Project 2029 a political party?", "No. It is a non-partisan civic and youth leadership initiative of YOLLAI. It does not endorse any candidate or party."],
  ["Does sending my interest make me a member or a candidate?", "No. It tells us you want to take part. It does not mean membership, selection, endorsement, funding or candidacy."],
  ["What do you do with my details?", "We ask only for what we need to reply to you. The privacy notice explains how they are handled."],
  ["I am under 18. Can I send the form?", "Please do not. Talk with a parent or guardian, and read the guides in our resource library in the meantime."],
];

export default async function GetInvolved() {
  // Read the delivery configuration at request time, not at build time.
  await connection();
  const demo = !process.env.INTEREST_WEBHOOK_URL;
  return (
    <>
      <header className="on-dark overflow-hidden bg-red text-parchment">
        <div className="wrap grid items-center gap-8 lg:grid-cols-12">
          <div className="py-14 lg:col-span-8">
            <p className="t-kicker">Get Involved</p>
            <h1 className="t-shout mt-5"><Lines lines={["Step up.", "Show up."]} /></h1>
            <p className="t-lead rise mt-7 max-w-xl text-white" style={{ "--d": "0.25s" } as React.CSSProperties}>Young Liberians, mentors and institutions each have a part. Choose yours.</p>
            <a href="#interest" className="btn btn-parchment rise mt-8" style={{ "--d": "0.35s" } as React.CSSProperties}>Express interest <ArrowDown aria-hidden="true" size={16} /></a>
          </div>
          <figure className="mx-auto w-full max-w-sm self-end lg:col-span-4">
            <Image src={illustrations.raisedHand.src} alt={illustrations.raisedHand.alt} priority sizes="(min-width: 64rem) 30vw, 24rem" className="h-auto w-full" />
            <figcaption className="t-caption py-2 font-bold uppercase tracking-widest">Illustration</figcaption>
          </figure>
        </div>
      </header>

      <section id="interest" aria-labelledby="interest-h" className="grain">
        <div className="wrap section max-w-5xl">
          <h2 id="interest-h" className="t-display mb-10 text-navy">Express your interest.</h2>
          <InterestForm demo={demo} />
        </div>
      </section>

      <section aria-labelledby="faq-h" className="bg-white">
        <div className="wrap section grid gap-10 lg:grid-cols-12">
          <h2 id="faq-h" className="t-title text-navy lg:col-span-4">Before you send it</h2>
          <div className="border-t-2 border-navy lg:col-span-8">
            {faqs.map(([q, a]) => (
              <details key={q} className="border-b-2 border-navy">
                <summary className="t-subhead flex min-h-16 cursor-pointer items-center justify-between gap-6 py-4 text-navy">{q}<Plus aria-hidden="true" className="faq-icon flex-none text-red" /></summary>
                <p className="max-w-2xl pb-6">{a}</p>
              </details>
            ))}
            <p className="mt-6"><Link href="/privacy" className="underline">Read the privacy notice</Link></p>
          </div>
        </div>
      </section>
    </>
  );
}
