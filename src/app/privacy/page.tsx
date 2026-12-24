import type { Metadata } from "next";
import { CONTACT_EMAIL } from "@/lib/env";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta("Privacy notice", "What this website collects and why.", "/privacy");

export default function Privacy() {
  return (
    <div className="wrap section max-w-3xl">
      <h1 className="t-title text-navy">Privacy notice</h1>
      <p className="mt-4 inline-block border-2 border-stone px-3 py-1 text-sm font-semibold text-stone">Draft · needs legal review before launch</p>
      <div className="prose-civic mt-8">
        <h2>What we collect</h2>
        <p>Only what you type into the expression-of-interest form: your name, one way to contact you, your county, how you want to take part, your institution (if relevant) and an optional message.</p>
        <p>This website sets no advertising or analytics cookies.</p>
        <h2>Why</h2>
        <p>To reply to you about taking part. We do not sell your details, and we do not use them for any candidate or party.</p>
        <h2>While the form is a demonstration</h2>
        <p>If the form says it is a demonstration, your answers are checked and then discarded. Nothing is saved or forwarded.</p>
        <h2>Videos and links</h2>
        <p>Videos load from YouTube&apos;s privacy-enhanced domain only after you press play. Source and share links take you to other websites with their own policies.</p>
        <h2>Your choices</h2>
        <p>You may ask to see, correct or delete what you sent. {CONTACT_EMAIL ? <>Write to <a className="underline" href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.</> : "A contact address for these requests must be confirmed before registration opens."}</p>
      </div>
    </div>
  );
}
