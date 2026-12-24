"use client";

import { AlertCircle, ArrowRight, Check, Loader2 } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { counties, fieldErrors, interestSchema, pathways, type FieldErrors, type PathwayId } from "@/lib/interest";

const noop = () => () => {};
type Result = { mode: "demo" | "live" } | null;

export function InterestForm({ demo }: { demo: boolean }) {
  const [pathway, setPathway] = useState<PathwayId>("young");
  const [errors, setErrors] = useState<FieldErrors>({});
  const [formError, setFormError] = useState("");
  const [busy, setBusy] = useState(false);
  const [result, setResult] = useState<Result>(null);
  const hydrated = useSyncExternalStore(noop, () => true, () => false);
  const started = useRef(0);
  const summary = useRef<HTMLDivElement>(null);
  const success = useRef<HTMLDivElement>(null);
  const active = pathways.find((p) => p.id === pathway)!;

  useEffect(() => { started.current = performance.now(); }, []);
  useEffect(() => { if (result) success.current?.focus(); }, [result]);
  useEffect(() => { if (formError) summary.current?.focus(); }, [formError, errors]);

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (busy) return;
    const data = new FormData(e.currentTarget);
    const values = {
      name: String(data.get("name") ?? ""),
      contact: String(data.get("contact") ?? ""),
      county: String(data.get("county") ?? ""),
      pathway,
      organisation: String(data.get("organisation") ?? ""),
      message: String(data.get("message") ?? ""),
      consent: data.get("consent") === "on",
    };
    const parsed = interestSchema.safeParse(values);
    if (!parsed.success) {
      setErrors(fieldErrors(parsed.error));
      setFormError("Please check the highlighted fields.");
      return;
    }
    setErrors({});
    setFormError("");
    setBusy(true);
    try {
      const res = await fetch("/api/interest", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, website: String(data.get("website") ?? ""), elapsedMs: Math.round(performance.now() - started.current) }),
      });
      const body = await res.json().catch(() => ({}));
      if (res.ok && (body.mode === "demo" || body.mode === "live")) setResult({ mode: body.mode });
      else {
        setErrors(body.fields ?? {});
        setFormError(body.error ?? "Something went wrong. Nothing was sent. Please try again.");
      }
    } catch {
      setFormError("We could not reach the server. Nothing was sent. Check your connection and try again.");
    } finally {
      setBusy(false);
    }
  }

  if (result) {
    return (
      <div ref={success} tabIndex={-1} role="status" className="border-4 border-navy bg-white p-8 text-navy md:p-12">
        <svg aria-hidden="true" viewBox="0 0 80 60" className="h-16 w-20 text-red" fill="none"><path pathLength={1} d="M6 32c9 6 15 13 20 22C38 32 54 16 74 6" stroke="currentColor" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" /></svg>
        <h3 className="t-title mt-4">{result.mode === "demo" ? "Demo complete." : "We have it."}</h3>
        <p className="t-lead mt-4 text-ink">
          {result.mode === "demo"
            ? "Your answers passed our checks, but this is a demonstration. Nothing was saved or sent, and you are not registered."
            : "Your expression of interest has been received. It does not mean selection, endorsement, funding or candidacy."}
        </p>
        <button type="button" className="btn btn-navy mt-8" onClick={() => { setResult(null); started.current = performance.now(); }}>Start again</button>
      </div>
    );
  }

  const field = (name: keyof FieldErrors) => ({
    id: `f-${name}`,
    name,
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? `e-${name}` : undefined,
  });
  const error = (name: keyof FieldErrors) =>
    errors[name] && (
      <p id={`e-${name}`} className="mt-1.5 flex items-center gap-1.5 text-sm font-semibold text-red">
        <AlertCircle aria-hidden="true" size={16} className="flex-none" /> {errors[name]}
      </p>
    );

  return (
    <form noValidate method="post" action="/api/interest" onSubmit={submit} className="space-y-8">
      {demo && (
        <p className="border-l-8 border-gold bg-white p-4 font-semibold">
          Demonstration form. Registration is not open yet: nothing you enter here is saved or sent to anyone.
        </p>
      )}
      <fieldset>
        <legend className="t-subhead text-navy">How do you want to take part?</legend>
        <p className="t-caption mt-1 text-stone">These three pathways are proposed and may change.</p>
        <div className="mt-4 grid gap-3 md:grid-cols-3">
          {pathways.map((p, i) => (
            <label key={p.id} className="relative flex cursor-pointer flex-col border-2 border-navy bg-white p-5 transition-colors has-[:checked]:bg-navy has-[:checked]:text-parchment has-[:focus-visible]:outline-3 has-[:focus-visible]:outline-offset-3 has-[:focus-visible]:outline-blue">
              <input type="radio" name="pathway" value={p.id} checked={pathway === p.id} onChange={() => setPathway(p.id)} className="peer sr-only" />
              <span className="flex items-center justify-between">
                <span className="font-shout text-3xl">0{i + 1}</span>
                <Check aria-hidden="true" className={pathway === p.id ? "text-gold" : "invisible"} />
              </span>
              <span className="t-subhead mt-3">{p.label}</span>
              <span className="mt-2 text-sm">{p.blurb}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <div ref={summary} tabIndex={-1} role="alert" className={formError ? "border-2 border-red bg-white p-4 font-semibold text-red" : "sr-only"}>{formError}</div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div><label htmlFor="f-name" className="font-semibold">Your name</label><input {...field("name")} className="field mt-1" autoComplete="name" />{error("name")}</div>
        <div><label htmlFor="f-contact" className="font-semibold">Email or phone / WhatsApp</label><input {...field("contact")} className="field mt-1" />{error("contact")}</div>
        <div>
          <label htmlFor="f-county" className="font-semibold">County</label>
          <select {...field("county")} className="field mt-1" defaultValue="">
            <option value="" disabled>Choose one</option>
            {counties.map((c) => <option key={c}>{c}</option>)}
          </select>
          {error("county")}
        </div>
        {pathway === "institution" && (
          <div><label htmlFor="f-organisation" className="font-semibold">Institution</label><input {...field("organisation")} className="field mt-1" autoComplete="organization" />{error("organisation")}</div>
        )}
      </div>
      <div><label htmlFor="f-message" className="font-semibold">{active.prompt}</label><textarea {...field("message")} className="field mt-1" rows={4} maxLength={500} />{error("message")}</div>

      {/* Honeypot: hidden from people and assistive technology. */}
      <div aria-hidden="true" className="absolute -left-[9999px]"><label>Website<input name="website" tabIndex={-1} autoComplete="off" /></label></div>

      <div>
        <label className="flex items-start gap-3">
          <input type="checkbox" {...field("consent")} className="mt-1 size-6 flex-none accent-navy" />
          <span>I am 18 or older. I agree that Project 2029 may use these details to contact me about taking part, as set out in the <Link href="/privacy" className="underline">privacy notice</Link>. I understand this is not selection, endorsement, funding or candidacy.</span>
        </label>
        {error("consent")}
      </div>

      <button type="submit" className="btn btn-red w-full sm:w-auto" disabled={!hydrated || busy}>
        {busy ? <><Loader2 aria-hidden="true" size={18} className="animate-spin" /> Checking…</> : <>{demo ? "Try the demo submission" : "Send my interest"} <ArrowRight aria-hidden="true" size={18} /></>}
      </button>
      <noscript><p className="font-semibold text-red">This form needs JavaScript switched on.</p></noscript>
    </form>
  );
}
