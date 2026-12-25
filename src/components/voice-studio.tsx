"use client";

import { Check, Copy, Download, Share2 } from "lucide-react";
import { useEffect, useState } from "react";
import { storyCategories } from "@/content/stories";
import { counties } from "@/lib/interest";
import { drawShareCard } from "@/lib/share-card";
import { Logo } from "./brand";

/** A drafting tool only: nothing typed here is sent to us or stored. The card is drawn on the device. */
export function VoiceStudio() {
  const [county, setCounty] = useState<string>("Montserrado");
  const [topic, setTopic] = useState<string>(storyCategories[0]);
  const [text, setText] = useState("");
  const [status, setStatus] = useState("");
  const [card, setCard] = useState<{ key: string; file: File | null } | null>(null);

  // The card is drawn ahead of the click: phones only open the share sheet straight from a tap.
  const statement = text.trim();
  const key = JSON.stringify([county, topic, statement]);
  useEffect(() => {
    if (!statement) return;
    let stale = false;
    const timer = setTimeout(async () => {
      const file = await drawShareCard({ text: statement, county, topic })
        .then((blob) => new File([blob], "project-2029-statement.png", { type: "image/png" }))
        .catch(() => null);
      if (!stale) setCard({ key, file });
    }, 250);
    return () => {
      stale = true;
      clearTimeout(timer);
    };
  }, [key, statement, county, topic]);

  const current = statement && card?.key === key ? card : null;
  const file = current?.file ?? null;
  const canShare = !!file && !!navigator.canShare?.({ files: [file] });

  async function share() {
    if (!file) return;
    try {
      await navigator.share({ files: [file] });
      setStatus("");
    } catch (error) {
      if ((error as Error).name !== "AbortError") setStatus("Sharing did not work here. Download the card instead.");
    }
  }

  function download() {
    if (!file) return;
    const url = URL.createObjectURL(file);
    const link = document.createElement("a");
    link.href = url;
    link.download = file.name;
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    setStatus("Card saved. Post the image wherever you share.");
  }

  async function copy() {
    try {
      await navigator.clipboard.writeText(`“${text.trim()}” — ${county}, on ${topic.toLowerCase()}. #Project2029`);
      setStatus("Copied. Paste it wherever you share.");
    } catch {
      setStatus("Your browser blocked copying. Select the text and copy it yourself.");
    }
  }

  return (
    <div className="grid items-center gap-x-[clamp(2rem,6vw,5.5rem)] gap-y-14 lg:grid-cols-2">
      <form className="space-y-5" onSubmit={(e) => { e.preventDefault(); copy(); }}>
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
        <div className="flex flex-wrap gap-3">
          <button type="submit" className="btn btn-red" disabled={!statement}>
            {status.startsWith("Copied") ? <Check aria-hidden="true" size={18} /> : <Copy aria-hidden="true" size={18} />} Copy my statement
          </button>
          {canShare && (
            <button type="button" className="btn text-navy" onClick={share}>
              <Share2 aria-hidden="true" size={18} /> Share card
            </button>
          )}
          <button type="button" className="btn text-navy" onClick={download} disabled={!file}>
            <Download aria-hidden="true" size={18} /> Download card
          </button>
        </div>
        {current && !file && <p className="t-caption">The card image could not be made in this browser. You can still copy your words.</p>}
        <p role="status" className="t-caption min-h-5">{status}</p>
      </form>
      <figure>
        {/* A placard, ready to carry. */}
        <div className="on-dark flex min-h-[28rem] -rotate-2 flex-col gap-5 bg-red p-[clamp(1.5rem,3vw,2.25rem)] text-white">
          <blockquote className="break-words font-shout text-[clamp(1.9rem,3.6vw,3.4rem)] uppercase leading-[1.08]">{text.trim() ? `“${text.trim()}”` : "Your words will appear here."}</blockquote>
          <p className="mt-auto font-bold">{county}, {topic}</p>
          <div className="bg-navy px-5 py-4"><Logo variant="horizontal-dark" className="h-auto w-44" /></div>
        </div>
        <figcaption className="t-caption mt-9 text-stone">Your own preview. It is not sent to us and has not been published.</figcaption>
      </figure>
    </div>
  );
}
