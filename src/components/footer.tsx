import Link from "next/link";
import { navigation, site } from "@/content/site";
import { CONTACT_EMAIL } from "@/lib/env";
import { Logo, Stripes } from "./brand";
import { ContactOptions } from "./contact-options";

export function Footer() {
  return (
    <footer className="on-dark bg-navy pb-16 text-parchment">
      <Stripes className="h-3" />
      <div className="wrap grid gap-x-12 gap-y-14 py-16 lg:grid-cols-12 lg:py-24">
        <div className="space-y-10 lg:col-span-6">
          <Logo variant="stacked-dark" className="h-auto w-28" />
          <p className="t-title max-w-[14ch]">Our future. Our voices. <span className="text-gold">Our seat at the table.</span></p>
        </div>
          <nav aria-label="Footer" className="lg:col-span-6">
            <h2 className="t-kicker text-gold">Explore</h2>
            <ul className="mt-4 grid grid-cols-1 gap-x-8 border-t border-parchment/30 pt-2 min-[420px]:grid-cols-2">
              {[...navigation, { href: "/did-you-know", label: "Did You Know?" }, { href: "/privacy", label: "Privacy" }].map((item) => (
                <li key={item.href}><Link href={item.href} className="inline-flex min-h-11 items-center hover:text-gold hover:underline">{item.label}</Link></li>
              ))}
            </ul>
          </nav>
          <div className="space-y-4 border-t border-parchment/30 pt-8 lg:col-span-12 lg:grid lg:grid-cols-2 lg:gap-x-12 lg:space-y-0">
            <p className="font-semibold">{site.attribution}</p>
            <p className="lg:order-3">Project 2029 is non-partisan. {site.nonPartisan.replace("Project 2029", "It")}</p>
            <div className="lg:row-span-2">
              <p>Contact us: <a className="inline-flex min-h-11 items-center break-all underline hover:text-gold" href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a></p>
              <ContactOptions email={CONTACT_EMAIL} />
            </div>
          </div>
      </div>
    </footer>
  );
}
