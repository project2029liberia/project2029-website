import { NextResponse } from "next/server";
import { fieldErrors, interestSchema } from "@/lib/interest";
import { createRateLimiter } from "@/lib/rate-limit";

const allow = createRateLimiter(5, 10 * 60 * 1000);
const MAX_BYTES = 8 * 1024;

const reply = (status: number, body: Record<string, unknown>) =>
  NextResponse.json(body, { status, headers: { "Cache-Control": "no-store" } });

export async function POST(request: Request) {
  // CSRF: browsers always send Origin on cross-site POSTs; only accept our own.
  const origin = request.headers.get("origin");
  const host = request.headers.get("x-forwarded-host") ?? request.headers.get("host");
  let originHost = "";
  try {
    originHost = origin ? new URL(origin).host : "";
  } catch {}
  if (!originHost || originHost !== host) return reply(403, { error: "This request did not come from our site." });
  if (!request.headers.get("content-type")?.startsWith("application/json"))
    return reply(415, { error: "Unsupported request." });

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (!allow(ip)) return reply(429, { error: "Too many attempts. Please wait a few minutes and try again." });

  const raw = await request.text();
  if (raw.length > MAX_BYTES) return reply(413, { error: "That submission is too large." });

  let body: Record<string, unknown>;
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) throw new Error();
    body = parsed as Record<string, unknown>;
  } catch {
    return reply(400, { error: "We could not read that submission." });
  }

  // Spam trap: a hidden field people never see, and a minimum time to fill the form.
  if (body.website || typeof body.elapsedMs !== "number" || body.elapsedMs < 2000)
    return reply(400, { error: "That was too quick for us. Please check your answers and send again." });

  const result = interestSchema.safeParse(body);
  if (!result.success) return reply(422, { error: "Please check the highlighted fields.", fields: fieldErrors(result.error) });

  const endpoint = process.env.INTEREST_WEBHOOK_URL;
  if (!endpoint) return reply(200, { mode: "demo" });

  try {
    const delivered = await fetch(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...(process.env.INTEREST_WEBHOOK_TOKEN ? { Authorization: `Bearer ${process.env.INTEREST_WEBHOOK_TOKEN}` } : {}),
      },
      body: JSON.stringify({ ...result.data, submittedAt: new Date().toISOString() }),
      signal: AbortSignal.timeout(10_000),
      redirect: "error",
    });
    if (!delivered.ok) throw new Error(`Webhook responded ${delivered.status}`);
  } catch (error) {
    console.error("Interest delivery failed", error instanceof Error ? error.message : error);
    return reply(502, { error: "We could not save your details. Nothing was sent. Please try again later." });
  }
  return reply(200, { mode: "live" });
}
