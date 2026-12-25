import Link from "next/link";
import { navigation, site, socialLinks } from "@/content/site";
import { CONTACT_EMAIL } from "@/lib/env";
import { Logo, Stripes } from "./brand";
import { ChairStage } from "./chairs";
import { ContactOptions } from "./contact-options";

export function Footer() {
  return (
    <footer className="on-dark bg-navy pb-[calc(var(--bar)+4rem)] text-parchment">
      <Stripes className="h-11" />
      <div className="wrap pt-[clamp(4.5rem,10vw,9.5rem)]">
        <p className="t-shout !text-[clamp(3rem,8vw,8rem)]">{site.signOff}</p>
        <div className="mt-8"><ChairStage form="line" tone="navy" label="Seventy-three chairs in line. The last one is gold." /></div>
        <p className="t-caption mt-1 text-right">Illustration</p>
        <div className="mt-10 grid gap-12 md:grid-cols-12">
          <div className="md:col-span-2"><Logo variant="stacked-dark" className="h-auto w-32" /></div>
          <nav aria-label="Footer" className="md:col-span-5">
            <h2 className="sr-only">Explore</h2>
            <ul className="grid grid-cols-2 gap-x-8">
              {[...navigation, { href: "/did-you-know", label: "Did You Know?" }, { href: "/privacy", label: "Privacy" }].map((item) => (
                <li key={item.href}><Link href={item.href} className="inline-flex min-h-11 items-center underline decoration-transparent underline-offset-4 hover:decoration-gold">{item.label}</Link></li>
              ))}
            </ul>
          </nav>
          <div className="space-y-4 md:col-span-5">
            <p className="font-semibold">{site.attribution}</p>
            <p>Project 2029 is non-partisan. {site.nonPartisan.replace("Project 2029", "It")}</p>
            <div>
              <p>Contact us: <a className="inline-flex min-h-11 items-center break-all underline hover:text-gold" href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a></p>
              <ContactOptions email={CONTACT_EMAIL} />
            </div>
            <ul className="flex flex-wrap gap-x-6">
              {socialLinks.map((s) => (
                <li key={s.name}><a className="inline-flex min-h-11 items-center underline hover:text-gold" href={s.href} target="_blank" rel="noopener noreferrer">{s.name}<span className="sr-only"> (opens in a new tab)</span></a></li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}
