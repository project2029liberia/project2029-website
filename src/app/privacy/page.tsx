import type { Metadata } from "next";
import { ContactOptions } from "@/components/contact-options";
import { Stage } from "@/components/page-opening";
import { CONTACT_EMAIL } from "@/lib/env";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta("Privacy notice", "What this website collects and why.", "/privacy");

export default function Privacy() {
  return (
    <>
      <Stage long tone="parchment" form="lock" label="Seventy-three chairs in the shape of a padlock. The gold chair is the keyhole." title="Privacy notice" lead="Draft. Needs legal review before launch." />
      <div className="bg-white">
      <div className="wrap section">
      <div className="prose-civic max-w-[46rem] text-lg">
        <h2 className="!mt-0">The registration form</h2>
        <p>The membership, volunteer and supporter form on the Get Involved page is a Google Form. It asks for your name, email address, phone and WhatsApp numbers, counties of origin and residence, occupation, how you want to take part, your skills and availability, and related consents.</p>
        <p>Project 2029 uses your answers for registration, communication and organisational administration. Google processes them as the provider of the form, under its own privacy policy, and may set its own cookies when the form loads.</p>
        <h2>This website</h2>
        <p>This website sets no advertising or analytics cookies. We do not sell your details, and we do not use them for any candidate or party.</p>
        <p>If a short note-of-interest form is shown and says it is a demonstration, your answers are checked and then discarded.</p>
        <h2>Videos and links</h2>
        <p>Videos load from YouTube&apos;s privacy-enhanced domain only after you press play. Source and share links take you to other websites with their own policies.</p>
        <h2>Your choices</h2>
        <p>You may ask to see, correct or delete what you sent. Write to <a className="underline" href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.</p>
        <ContactOptions email={CONTACT_EMAIL} />
      </div>
      </div>
      </div>
    </>
  );
}
