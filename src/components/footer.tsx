import Link from "next/link";
import { navigation, site } from "@/content/site";
import { CONTACT_EMAIL } from "@/lib/env";
import { Logo, Stripes } from "./brand";
import { ContactOptions } from "./contact-options";

export function Footer() {
  return (
    <footer className="on-dark bg-navy text-parchment pb-16">
      <Stripes className="h-11" />
      <div className="wrap py-16">
        <p className="t-display">Our future. Our voices. <span className="text-gold">Our seat at the table.</span></p>
        <div className="mt-14 grid gap-12 border-t border-parchment/30 pt-12 md:grid-cols-12">
          <div className="md:col-span-3">
            <Logo variant="stacked-dark" className="h-auto w-32" />
          </div>
          <nav aria-label="Footer" className="md:col-span-5">
            <h2 className="t-kicker text-gold">Explore</h2>
            <ul className="mt-4 grid grid-cols-1 gap-x-8 min-[420px]:grid-cols-2">
              {[...navigation, { href: "/did-you-know", label: "Did You Know?" }, { href: "/privacy", label: "Privacy" }].map((item) => (
                <li key={item.href}><Link href={item.href} className="inline-flex min-h-11 items-center hover:text-gold hover:underline">{item.label}</Link></li>
              ))}
            </ul>
          </nav>
          <div className="space-y-4 md:col-span-4">
            <p className="font-semibold">{site.attribution}</p>
            <p>Project 2029 is non-partisan. {site.nonPartisan.replace("Project 2029", "It")}</p>
            <div>
              <p>Contact us: <a className="inline-flex min-h-11 items-center break-all underline hover:text-gold" href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a></p>
              <ContactOptions email={CONTACT_EMAIL} />
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
