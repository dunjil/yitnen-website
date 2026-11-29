// POST /api/contact — receives the landing-page enquiry form.
// Delivery: set CONTACT_WEBHOOK_URL (Slack/Zapier/Make/n8n/your CRM's inbound webhook) and every
// valid enquiry is POSTed there as JSON. Swap in Resend/SendGrid/HubSpot here if you prefer.
import { NextResponse } from "next/server";

const REQUIRED = ["name", "email", "organisation", "orgType", "country"] as const;
const MAX = 2000;

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try { body = await req.json(); } catch { return NextResponse.json({ error: "Invalid request" }, { status: 400 }); }

  // Honeypot filled → pretend success, drop silently.
  if (typeof body.website === "string" && body.website.trim()) return NextResponse.json({ ok: true });

  const clean: Record<string, string> = {};
  for (const k of [...REQUIRED, "phone", "message"]) {
    const v = typeof body[k] === "string" ? (body[k] as string).trim().slice(0, MAX) : "";
    clean[k] = v;
  }
  for (const k of REQUIRED) if (!clean[k]) return NextResponse.json({ error: `Missing ${k}` }, { status: 400 });
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(clean.email)) return NextResponse.json({ error: "Enter a valid email" }, { status: 400 });
  if (!body.consent) return NextResponse.json({ error: "Please tick the consent box" }, { status: 400 });

  const enquiry = { ...clean, source: "yitnen.com landing", receivedAt: new Date().toISOString() };

  const hook = process.env.CONTACT_WEBHOOK_URL;
  if (hook) {
    const res = await fetch(hook, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(enquiry) });
    if (!res.ok) return NextResponse.json({ error: "Could not send right now" }, { status: 502 });
  } else {
    console.warn("[contact] CONTACT_WEBHOOK_URL not set — enquiry only logged:", enquiry);
  }
  return NextResponse.json({ ok: true });
}
