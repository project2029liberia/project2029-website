import { ArrowDown, Plus } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { connection } from "next/server";
import { InterestForm } from "@/components/interest-form";
import { MembershipForm } from "@/components/membership-form";
import { Lines } from "@/components/page-opening";
import { introduction } from "@/content/identity";
import { illustrations } from "@/content/illustrations";
import { site } from "@/content/site";
import { SHOW_DRAFTS } from "@/lib/env";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta("Get Involved", "Step up and show up: ways for young Liberians, mentors and institutions to take part in Project 2029.", "/get-involved");

/** The three choices the registration form offers. Say nothing here that the form and guidelines do not. */
const ways = [
  { name: "Member", text: "Apply to join the movement. Applications are processed under Project 2029's movement guidelines, so sending the form is not membership yet.", action: "Apply as a member", tone: "bg-navy text-parchment" },
  { name: "Volunteer", text: "Offer your time. The form asks about your skills and when you are available.", action: "Offer to volunteer", tone: "bg-green text-white" },
  { name: "Supporter", text: "Sign up as a supporter and tell us how you want to take part.", action: "Sign up as a supporter", tone: "bg-blue text-parchment" },
];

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
      <header className="on-dark overflow-hidden bg-red text-parchment">
        <div className="wrap grid items-center gap-8 lg:grid-cols-12">
          <div className="py-14 lg:col-span-8">
            <p className="t-kicker">Get Involved</p>
            <h1 className="t-shout mt-5"><Lines lines={["Step up.", "Show up."]} /></h1>
            <p className="t-lead rise mt-7 max-w-xl text-white" style={{ "--d": "0.25s" } as React.CSSProperties}>Young Liberians, mentors and institutions each have a part. Choose yours.</p>
            <a href="#register" className="btn btn-parchment rise mt-8" style={{ "--d": "0.35s" } as React.CSSProperties}>Join the movement <ArrowDown aria-hidden="true" size={16} /></a>
          </div>
          <figure className="mx-auto w-full max-w-sm self-end lg:col-span-4">
            <Image src={illustrations.raisedHand.src} alt={illustrations.raisedHand.alt} priority sizes="(min-width: 64rem) 30vw, 24rem" className="h-auto w-full" />
            <figcaption className="t-caption py-2 font-bold uppercase tracking-widest">Illustration</figcaption>
          </figure>
        </div>
      </header>

      <section aria-labelledby="ways-h" className="wrap section">
        <h2 id="ways-h" data-reveal="up" className="t-display text-navy">Three ways in.</h2>
        <p className="t-lead mt-6 max-w-xl">One form covers all three. It is for people aged 18 or over.</p>
        <ul className="mt-12 grid gap-6 lg:grid-cols-3">
          {ways.map((w, i) => (
            <li key={w.name} data-reveal="up" style={{ "--d": `${i * 0.1}s` } as React.CSSProperties} className={`on-dark flex flex-col p-8 ${w.tone}`}>
              <h3 className="t-title">{w.name}</h3>
              <p className="t-lead mb-8 mt-4">{w.text}</p>
              <a href="#register" className="link-arrow mt-auto self-start">{w.action} <ArrowDown aria-hidden="true" size={16} /></a>
            </li>
          ))}
        </ul>
      </section>

      <section id="register" aria-labelledby="register-h" className="grain">
        <div className="wrap section max-w-5xl">
          <h2 id="register-h" className="t-display mb-8 text-navy">Register with us.</h2>
          <p className="t-lead">{introduction}</p>
          <p className="t-statement mb-10 mt-6 text-navy">{site.signOff}</p>
          <MembershipForm />
        </div>
      </section>

      {showInterestForm && (
        <section id="interest" aria-labelledby="interest-h" className="bg-parchment">
          <div className="wrap section max-w-5xl">
            <h2 id="interest-h" className="t-title mb-10 text-navy">Or send a short note of interest.</h2>
            <InterestForm demo={demo} />
          </div>
        </section>
      )}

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
