import { ArrowDown, Plus } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { connection } from "next/server";
import { InterestForm } from "@/components/interest-form";
import { MembershipForm } from "@/components/membership-form";
import { toneClass } from "@/content/pillars";
import { PageHead } from "@/components/page-opening";
import { introduction } from "@/content/identity";
import { illustrations } from "@/content/illustrations";
import { site } from "@/content/site";
import { SHOW_DRAFTS } from "@/lib/env";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta("Get Involved", "Step up and show up: ways for young Liberians, mentors and institutions to take part in Project 2029.", "/get-involved");

/** The three choices the registration form offers. Say nothing here that the form and guidelines do not. */
const ways = [
  { name: "Member", text: "Apply to join the movement. Applications are processed under Project 2029's movement guidelines, so sending the form is not membership yet.", action: "Apply as a member" },
  { name: "Volunteer", text: "Offer your time. The form asks about your skills and when you are available.", action: "Offer to volunteer" },
  { name: "Supporter", text: "Sign up as a supporter and tell us how you want to take part.", action: "Sign up as a supporter" },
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
      <PageHead tone="red" kicker="Get Involved" title={["Step up.", "Show up."]} lead="Young Liberians, mentors and institutions each have a part. Choose yours."
        figure={(
          <figure className="mx-auto w-full max-w-xs rotate-2">
            <Image src={illustrations.raisedHand.src} alt={illustrations.raisedHand.alt} priority sizes="(min-width: 64rem) 22rem, 20rem" className="h-auto w-full" />
            <figcaption className="t-caption py-2 font-bold uppercase tracking-widest ">Illustration</figcaption>
          </figure>
        )}>
        <a href="#register" className="btn btn-tone">Join the movement <ArrowDown aria-hidden="true" size={16} /></a>
      </PageHead>

      <section aria-labelledby="ways-h">
        <div className="wrap py-14">
          <h2 id="ways-h" data-reveal="up" className="t-display text-navy">Three ways in.</h2>
          <p className="t-lead mt-4">One form covers all three. It is for people aged 18 or over.</p>
        </div>
        <ul>
          {ways.map((w, i) => (
            <li key={w.name} className={toneClass[(["navy", "green", "blue"] as const)[i]!]}>
              <div className="wrap grid items-center gap-4 py-12 lg:grid-cols-12">
                <h3 className="font-shout text-[clamp(3.75rem,10vw,9rem)] uppercase leading-[0.95] lg:col-span-7">{w.name}</h3>
                <div className="lg:col-span-5">
                  <p className="t-lead max-w-[42ch]">{w.text}</p>
                  <a href="#register" className="btn btn-tone mt-5">{w.action} <ArrowDown aria-hidden="true" size={16} /></a>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section id="register" aria-labelledby="register-h" className="border-t border-navy">
        <div className="wrap section max-w-5xl">
          <h2 id="register-h" className="t-display mb-8 text-navy">Register with us.</h2>
          <p className="t-lead">{introduction}</p>
          <p className="t-statement mb-10 mt-6 text-navy">{site.signOff}</p>
          <MembershipForm />
        </div>
      </section>

      {showInterestForm && (
        <section id="interest" aria-labelledby="interest-h" className="border-t border-navy">
          <div className="wrap section max-w-5xl">
            <h2 id="interest-h" className="t-title mb-10 text-navy">Or send a short note of interest.</h2>
            <InterestForm demo={demo} />
          </div>
        </section>
      )}

      <section aria-labelledby="faq-h" className="border-t border-navy">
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
