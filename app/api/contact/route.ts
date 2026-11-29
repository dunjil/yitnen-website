// POST /api/contact — receives the landing-page enquiry form.
// Delivery: forwarded to the Yitnen backend's /leads endpoint (shows up in the
// back-office console). Optionally also set CONTACT_WEBHOOK_URL (Slack/Zapier/
// Make/n8n/your CRM's inbound webhook) for a secondary notification.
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

  const enquiry = { ...clean, source: "yitnen.xyz landing", receivedAt: new Date().toISOString() };

  const apiUrl = process.env.BACKEND_API_URL;
  if (apiUrl) {
    const res = await fetch(`${apiUrl}/leads`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: clean.name,
        email: clean.email,
        organisation: clean.organisation,
        org_type: clean.orgType,
        country: clean.country,
        phone: clean.phone || undefined,
        message: clean.message || undefined,
      }),
    });
    if (!res.ok) return NextResponse.json({ error: "Could not send right now" }, { status: 502 });
  } else {
    console.warn("[contact] BACKEND_API_URL not set — enquiry not saved to the back office:", enquiry);
  }

  const hook = process.env.CONTACT_WEBHOOK_URL;
  if (hook) {
    const res = await fetch(hook, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(enquiry) });
    if (!res.ok) return NextResponse.json({ error: "Could not send right now" }, { status: 502 });
  }
  return NextResponse.json({ ok: true });
}
