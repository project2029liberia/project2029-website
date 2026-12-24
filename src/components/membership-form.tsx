import { ArrowUpRight } from "lucide-react";
import { membershipFormUrl } from "@/content/site";
import { Logo, Stripes } from "./brand";

export function MembershipForm() {
  return (
    <div>
      <p className="t-lead max-w-2xl">Apply to become a member, volunteer your time or sign up as a supporter. The form is for people aged 18 or over.</p>
      <p className="mt-4 max-w-2xl border-l-8 border-gold bg-white p-4 font-semibold">
        Sending the form does not make you a member straight away. Applications are processed under Project 2029&apos;s movement guidelines.
      </p>
      <p className="mt-4 max-w-2xl">
        The form is provided by Google, and what you enter goes to Google on Project 2029&apos;s behalf. Read our <a href="/privacy" className="underline">privacy notice</a>.
      </p>
      <a href={membershipFormUrl} target="_blank" rel="noopener noreferrer" className="btn btn-navy mt-6">
        Open the form in a new tab <ArrowUpRight aria-hidden="true" size={16} />
      </a>
      {/* Google draws the form itself; the Project 2029 identity frames it. */}
      <div className="mt-8 border-4 border-navy bg-parchment">
        <div className="on-dark flex flex-wrap items-center justify-between gap-x-8 gap-y-4 bg-navy px-6 py-6 text-parchment md:px-8">
          <Logo variant="horizontal-dark" className="h-auto w-44 flex-none" />
          <p className="t-kicker text-gold">Membership · Volunteer · Supporter</p>
        </div>
        <Stripes animate="none" className="h-6" />
        <div className="p-2 md:p-6">
          <iframe
            src={`${membershipFormUrl}?embedded=true`}
            title="Project 2029 membership, volunteer and supporter registration form"
            loading="lazy"
            className="block h-[75dvh] min-h-[36rem] w-full bg-white"
          />
        </div>
        <p className="t-statement bg-red px-6 py-4 text-center text-white">Our seat. Our future.</p>
      </div>
    </div>
  );
}
