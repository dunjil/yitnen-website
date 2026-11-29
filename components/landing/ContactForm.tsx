"use client";
import { FormEvent, useState } from "react";
import { CountryCombobox } from "@/components/landing/CountryCombobox";
import { PhoneField } from "@/components/landing/PhoneField";
import type { Country } from "@/lib/countries";

type State = "idle" | "sending" | "sent" | "error";

export function ContactForm() {
  const [state, setState] = useState<State>("idle");
  const [error, setError] = useState("");
  const [selectedCountry, setSelectedCountry] = useState<Country | null>(null);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    const data = Object.fromEntries(new FormData(e.currentTarget).entries());
    if (!data.country) {
      setError("Select a country or choose one in the phone field");
      setState("error");
      return;
    }

    setState("sending");
    try {
      const res = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });
      if (!res.ok) throw new Error((await res.json().catch(() => ({}))).error || "Something went wrong");
      setState("sent");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
      setState("error");
    }
  }

  if (state === "sent") {
    return (
      <div style={{ minHeight: 420, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", textAlign: "center", gap: 16 }}>
        <span style={{ width: 64, height: 64, borderRadius: "50%", background: "rgba(74,222,128,.1)", border: "1px solid rgba(74,222,128,.35)", display: "grid", placeItems: "center" }}>
          <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="#4ADE80" strokeWidth="2.2" aria-hidden="true"><path d="M20 6L9 17l-5-5" /></svg>
        </span>
        <h3 style={{ fontSize: 28 }}>Thanks — we’ve got it.</h3>
        <p style={{ margin: 0, fontSize: 16, lineHeight: "26px", color: "#9AA8BA", maxWidth: 380 }}>Our team will be in touch shortly to set up a conversation.</p>
        <button type="button" className="btn" onClick={() => setState("idle")}>Send another enquiry</button>
      </div>
    );
  }

  return (
    <form className="form" onSubmit={onSubmit} noValidate={false}>
      {/* honeypot: bots fill it, people never see it. Field name/id avoid "website"/"url" so
          browser autofill doesn't populate it for real visitors. */}
      <label className="hp" aria-hidden="true">
        Leave this field blank
        <input name="hp_contact_token" id="hp_contact_token" tabIndex={-1} autoComplete="off" />
      </label>
      <label>Full name<input className="inp" name="name" required autoComplete="name" /></label>
      <label>Work email<input className="inp" type="email" name="email" required autoComplete="email" /></label>
      <label>Organisation<input className="inp" name="organisation" required autoComplete="organization" /></label>
      <label>Phone (optional)
        <PhoneField
          name="phone"
          selectedCountry={selectedCountry ?? undefined}
          onCountryChange={setSelectedCountry}
        />
      </label>
      <label>Organisation type
        <select className="inp" name="orgType" required defaultValue="">
          <option value="" disabled>Select…</option>
          <option>Utility / power distribution</option><option>Infrastructure or asset owner</option>
          <option>Community or security organisation</option><option>Government / public agency</option>
          <option>Drone operator</option><option>Other</option>
        </select>
      </label>
      <label>Country
        <CountryCombobox
          name="country"
          required
          selectedCountry={selectedCountry}
          onCountryChange={setSelectedCountry}
        />
      </label>
      <label className="full">What do you need to monitor?<textarea className="inp" name="message" rows={4} placeholder="e.g. 40 transformers across 6 sites, monthly inspections" /></label>
      <label className="full consent"><input type="checkbox" name="consent" required style={{ width: 18, height: 18, marginTop: 1, accentColor: "#1F6FC0" }} />I agree to be contacted by Yitnen about my enquiry.</label>
      {state === "error" && <div role="alert" className="full" style={{ color: "#FCA5A5", fontSize: 14 }}>{error} — please try again.</div>}
      <button type="submit" className="btn btn-p full" style={{ height: 52, fontSize: 16 }} disabled={state === "sending"}>
        {state === "sending" ? "Sending…" : "Send enquiry"}
      </button>
    </form>
  );
}
