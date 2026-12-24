"use client";

import { Check, Copy } from "lucide-react";
import { useState } from "react";
import { storyCategories } from "@/content/stories";
import { counties } from "@/lib/interest";

/** A drafting tool only: nothing typed here is sent or stored. */
export function VoiceStudio() {
  const [county, setCounty] = useState<string>("Montserrado");
  const [topic, setTopic] = useState<string>(storyCategories[0]);
  const [text, setText] = useState("");
  const [status, setStatus] = useState("");

  async function copy() {
    try {
      await navigator.clipboard.writeText(`“${text.trim()}” — ${county}, on ${topic.toLowerCase()}. #Project2029`);
      setStatus("Copied. Paste it wherever you share.");
    } catch {
      setStatus("Your browser blocked copying. Select the text and copy it yourself.");
    }
  }

  return (
    <div className="grid gap-10 lg:grid-cols-2">
      <form className="space-y-5 bg-white p-6 text-ink on-light md:p-8" onSubmit={(e) => { e.preventDefault(); copy(); }}>
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="block font-semibold">County
            <select className="field mt-1" value={county} onChange={(e) => setCounty(e.target.value)}>{counties.map((c) => <option key={c}>{c}</option>)}</select>
          </label>
          <label className="block font-semibold">Topic
            <select className="field mt-1" value={topic} onChange={(e) => setTopic(e.target.value)}>{storyCategories.map((c) => <option key={c}>{c}</option>)}</select>
          </label>
        </div>
        <label className="block font-semibold">Your view
          <textarea className="field mt-1" rows={4} maxLength={200} value={text} aria-describedby="voice-count" onChange={(e) => { setText(e.target.value); setStatus(""); }} placeholder="Say the problem and what would help." />
        </label>
        <p id="voice-count" className="t-caption text-stone">{text.length} of 200 characters</p>
        <button type="submit" className="btn btn-red" disabled={!text.trim()}>
          {status.startsWith("Copied") ? <Check aria-hidden="true" size={18} /> : <Copy aria-hidden="true" size={18} />} Copy my statement
        </button>
        <p role="status" className="t-caption min-h-5">{status}</p>
      </form>
      <figure className="flex flex-col justify-between border-4 border-gold bg-parchment p-8 text-navy">
        <p className="t-kicker">{county} · {topic}</p>
        <blockquote className="t-statement my-8 break-words">{text.trim() ? `“${text.trim()}”` : "Your words will appear here."}</blockquote>
        <figcaption className="t-caption text-stone">Your own preview. It is not sent to us and has not been published.</figcaption>
      </figure>
    </div>
  );
}
