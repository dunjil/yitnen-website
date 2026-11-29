// Yitnen marketing landing page. Server component except <ContactForm/>.
import "./landing.css";
import { ContactForm } from "./ContactForm";

const APP_URL = "https://app.yitnen.xyz";

const Mark = ({ size = 34 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 64 64" fill="none" role="img" aria-label="Yitnen">
    <path d="M5 19V5h14 M45 5h14v14 M59 45v14H45 M19 59H5V45" stroke="#7CC4FA" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M21 19 L32 32 L43 19 M32 32 V47" stroke="#E6EDF5" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" />
    <circle cx="32" cy="32" r="4.5" fill="#4ADE80" />
  </svg>
);
const Tick = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#4ADE80" strokeWidth="2.2" aria-hidden="true"><path d="M20 6L9 17l-5-5" /></svg>
);

const CAPS = ["GIS mapping", "Drone missions", "Live telemetry", "AI imagery review", "Field tasks", "GPS personnel tracking", "Proof of work", "Incident management", "Imagery & media", "Sites & assets"];

const MODULES: [string, string, string][] = [
  ["GIS & mapping", "Every site, asset and boundary on one live map.", "M9 4L3 6v14l6-2 6 2 6-2V4l-6 2-6-2zM9 4v14M15 6v14"],
  ["Sites & assets", "A clean register of what you own and protect, and its health.", "M3 21V9l9-6 9 6v12M9 21v-6h6v6"],
  ["Drone missions", "Plan waypoints, dispatch and monitor flights in real time.", "M12 12m-2 0a2 2 0 1 0 4 0a2 2 0 1 0-4 0M4 4l5 5M20 4l-5 5M4 20l5-5M20 20l-5-5M2 4h4M18 4h4M2 20h4M18 20h4"],
  ["Live telemetry", "Altitude, battery, GPS and attitude, streaming as it flies.", "M3 12h4l3-8 4 16 3-8h4"],
  ["Imagery & media", "Every capture geotagged, hashed and tied to its mission.", "M3 5h18v14H3zM8 10a1.5 1.5 0 1 0 0-.01M21 16l-5-5-9 8"],
  ["AI imagery review", "Analyzes captured images for possible concerns; an authorized person reviews findings before action.", "M12 3l2.5 5 5.5.8-4 3.9.9 5.5L12 15.6 7.1 18.2 8 12.7 4 8.8l5.5-.8z"],
  ["Field tasks", "Assign, schedule and track work to completion.", "M9 11l3 3 8-8M20 12v7a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"],
  ["Personnel tracking", "Know which teams are on site, with GPS check-ins.", "M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11zM12 10m-2.5 0a2.5 2.5 0 1 0 5 0a2.5 2.5 0 1 0-5 0"],
  ["Proof of work", "Time, place and photo evidence for every job done.", "M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9zM14 3v6h6M9 15l2 2 4-4"],
  ["Incidents", "Log, escalate and close incidents with a full audit trail.", "M12 3l10 18H2zM12 10v4M12 17h.01"],
];

const STEPS = [
  ["01", "Map", "Register your sites and assets on the map, with the boundaries that matter."],
  ["02", "Fly", "Dispatch drone missions and field teams, and watch them live."],
  ["03", "Review", "AI can flag possible anomalies in captured imagery for an authorized person to confirm."],
  ["04", "Act", "Create an alert from a confirmed finding, notify opted-in contacts and track the response."],
];

const AUDIENCES = [
  { k: "ASSET OWNERS & UTILITIES", c: "#7CC4FA", t: "Keep critical infrastructure healthy and compliant.", pts: ["Inspect transformers, lines and substations without sending crews up first", "Catch defects early and prioritise repairs by severity", "Generate inspection reports your compliance team can file"] },
  { k: "COMMUNITIES & SECURITY ORGANISATIONS", c: "#4ADE80", t: "Review site imagery and coordinate a human-led response.", pts: ["Analyze captured drone or field images for possible concerns", "Confirm a finding before raising an alert", "Send operator-triggered SMS or WhatsApp alerts to saved, opted-in site contacts when configured"] },
];

const FACTORS = ["Number of sites and assets you monitor", "Mission and inspection frequency", "The modules your team needs", "Field team and user seats"];

export default function Landing() {
  return (
    <div className="yl">
      <header>
        <div className="wrap hdr">
          <a href="#top" className="brand"><Mark /><span>yitnen</span></a>
          <nav className="nav hide-sm" aria-label="Primary">
            <a href="#platform">Platform</a><a href="#how">How it works</a><a href="#who">Who it’s for</a><a href="#pricing">Pricing</a>
          </nav>
          <div className="hdr-cta">
            <a href={APP_URL} className="signin">Sign in<span className="ar" aria-hidden="true">→</span></a>
            <a href="#contact" className="btn btn-p" style={{ height: 42, fontSize: 14 }}>Speak to our team</a>
          </div>
        </div>
      </header>

      <section id="top" className="hero">
        <div className="hero-bg" aria-hidden="true" />
        <div className="hero-shade" aria-hidden="true" />
        <div className="hero-fade" aria-hidden="true" />
        <div className="wrap hero-inner">
          <div className="hero-copy">
            <div className="in lbl pill"><span className="dot" />Spatial intelligence platform</div>
            <h1 className="in" style={{ animationDelay: ".1s" }}>Eyes on every site.<br /><span style={{ color: "#7CC4FA" }}>Action</span> on every finding.</h1>
            <p className="in" style={{ animationDelay: ".2s" }}>Yitnen brings site and asset mapping, drone missions, inspection findings and field-task coordination into one operations workspace.</p>
            <div className="in row" style={{ animationDelay: ".3s", marginTop: 36 }}>
              <a href="#contact" className="btn btn-p">Speak to our team <span aria-hidden="true">→</span></a>
              <a href="#how" className="btn">See how it works</a>
            </div>
            <div className="in mono chips" style={{ animationDelay: ".5s" }}>
              <span className="chip live"><span className="dot" />LIVE MISSION</span>
              <span className="chip">ALT 42.6 m · GPS 14 · BAT 64%</span>
              <span className="chip warn">FINDING · insulator · 0.91</span>
            </div>
          </div>
        </div>
      </section>

      <div className="marquee" aria-label="Capabilities">
        <div className="marquee-track">
          {[...CAPS, ...CAPS].map((c, i) => <span key={i} className="mono" aria-hidden={i >= CAPS.length}>{c}<i>◆</i></span>)}
        </div>
      </div>

      <section className="wrap showcase">
        <div className="rv feat">
          <div className="shot cc" role="img" aria-label="Young men from the community watching maps, drone feeds and dashboards in a community control room">
            <div className="float-card" style={{ right: "3%", bottom: "5%", width: "30%" }}>
              <div className="k" style={{ color: "#8B9BB0" }}>SITE STATUS</div>
              <div className="bars"><span style={{ flex: 8, background: "#4ADE80" }} /><span style={{ flex: 3, background: "#FBBF24" }} /><span style={{ flex: 1, background: "#F87171" }} /></div>
              <div className="mono" style={{ display: "flex", justifyContent: "space-between", marginTop: "1cqw", fontSize: "1.15cqw" }}><span style={{ color: "#4ADE80" }}>healthy</span><span style={{ color: "#FBBF24" }}>attention</span><span style={{ color: "#F87171" }}>critical</span></div>
            </div>
          </div>
          <div className="feat-text">
            <div className="lbl">Command centre</div>
            <h2>Your operation, visible at a glance.</h2>
            <p>See your asset map, active missions and configured video feeds together, with current alerts and findings alongside them.</p>
            <ul><li>— Asset map with active mission status</li><li>— Up to four configured active mission feeds side by side</li><li>— Open alerts, findings and task status at a glance</li></ul>
          </div>
        </div>

        <div className="rv feat rev">
          <div className="feat-text">
            <div className="lbl">Field teams &amp; proof of work</div>
            <h2>Every job done. Every job proven.</h2>
            <p>Inspectors get their checklist on their phone and capture geotagged, time-stamped evidence on site — so you know the work happened, where and when.</p>
            <ul><li>— Tasks assigned straight to the field</li><li>— Photo evidence tied to the asset</li><li>— Live view of who’s on site</li></ul>
          </div>
          <div className="shot field" role="img" aria-label="Field technician at a substation checking a task on his phone">
            <div className="float-card" style={{ left: "3%", bottom: "5%", width: "32%" }}>
              <div className="k" style={{ color: "#7CC4FA" }}>TASK · TX-014</div>
              <div style={{ fontWeight: 600, color: "#E6EDF5", fontSize: "1.5cqw", margin: ".3cqw 0 .8cqw" }}>Bushing inspection</div>
              <div className="check"><i />Visual check</div>
              <div className="check"><i />Thermal scan</div>
              <div className="check"><i className="todo" />Photo evidence</div>
            </div>
          </div>
        </div>

        <div className="rv feat">
          <div className="shot comm" role="img" aria-label="Aerial view of a fenced settlement with Yitnen flagging activity at the perimeter fence">
            <span className="corner" style={{ left: "3%", top: "5%", borderLeftWidth: ".25cqw", borderTopWidth: ".25cqw" }} />
            <span className="corner" style={{ right: "3%", top: "5%", borderRightWidth: ".25cqw", borderTopWidth: ".25cqw" }} />
            <span className="corner" style={{ left: "3%", bottom: "5%", borderLeftWidth: ".25cqw", borderBottomWidth: ".25cqw" }} />
            <span className="corner" style={{ right: "3%", bottom: "5%", borderRightWidth: ".25cqw", borderBottomWidth: ".25cqw" }} />
            <div className="detect"><span className="mono">IMAGE REVIEW · 1 CANDIDATE</span></div>
            <div className="float-card" style={{ left: "4.5%", top: "16%", width: "26%", animation: "none", fontSize: ".95cqw", borderColor: "rgba(251,191,36,.45)" }}>
              <div className="k" style={{ color: "#FBBF24", fontSize: ".8cqw" }}>POSSIBLE CONCERN</div>
              <div style={{ color: "#E6EDF5", fontWeight: 600, marginTop: ".3cqw" }}>Captured image needs review</div>
              <div style={{ color: "#9AA8BA" }}>Pending human confirmation</div>
            </div>
          </div>
          <div className="feat-text">
            <div className="lbl" style={{ color: "#4ADE80" }}>Community security</div>
            <h2>Review imagery. Act with confidence.</h2>
            <p>Analyze images captured during a mission or field inspection for possible concerns. An authorized person reviews and confirms each finding before creating a site alert; sending is a separate operator action to opted-in contacts.</p>
            <ul><li>— Image-based candidates, not automatic live-video detection</li><li>— Human confirmation before an alert is raised</li><li>— SMS or WhatsApp sending when providers and approved templates are configured</li></ul>
          </div>
        </div>
      </section>

      <section id="platform" className="wrap" style={{ paddingTop: 120, paddingBottom: 40 }}>
        <div className="rv" style={{ maxWidth: 720 }}>
          <div className="lbl">The platform</div>
          <h2 className="h2">Ten modules. One operating picture.</h2>
          <p className="lead">Everything between “something looks wrong” and “it’s fixed, with proof” — in a single system your team actually uses.</p>
          <p className="lead" style={{ marginTop: 10 }}>Every drone flight, asset and field report lands on the same map — that’s spatial intelligence: location-aware data turned into something your team can act on.</p>
        </div>
        <div className="modules">
          {MODULES.map(([t, d, icon]) => (
            <div key={t} className="card rv module">
              <span className="ic"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={icon} /></svg></span>
              <h3>{t}</h3><p>{d}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="how" className="wrap" style={{ paddingTop: 100, paddingBottom: 100 }}>
        <div className="rv" style={{ textAlign: "center", maxWidth: 680, margin: "0 auto" }}>
          <div className="lbl">How it works</div>
          <h2 className="h2">From map to resolution in four moves.</h2>
        </div>
        <div className="steps">
          <div className="steps-line hide-sm" aria-hidden="true"><div /></div>
          <div className="steps-grid">
            {STEPS.map(([n, t, d]) => (
              <div key={n} className="rv step"><span className="mono n">{n}</span><h3>{t}</h3><p>{d}</p></div>
            ))}
          </div>
        </div>
      </section>

      <section id="who" className="wrap" style={{ paddingTop: 40, paddingBottom: 100 }}>
        <div className="rv"><div className="lbl">Who it’s for</div><h2 className="h2" style={{ maxWidth: 760 }}>Built for anyone responsible for what happens on the ground.</h2></div>
        <div className="aud">
          {AUDIENCES.map(a => (
            <div key={a.k} className="card rv">
              <div className="mono" style={{ fontSize: 12, letterSpacing: ".12em", color: a.c }}>{a.k}</div>
              <h3>{a.t}</h3>
              <ul className="ticks">{a.pts.map(p => <li key={p}><Tick />{p}</li>)}</ul>
            </div>
          ))}
        </div>
        <div className="rv note">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#7CC4FA" strokeWidth="1.8" aria-hidden="true"><path d="M12 3l8 4v5c0 5-3.5 8-8 9-4.5-1-8-4-8-9V7z" /><path d="M9 12l2 2 4-4" /></svg>
          Missions are flown with licensed drone operators — you get the coverage without building a flight team.
        </div>
      </section>

      <section id="pricing" className="pricing">
        <div className="pricing-bg" aria-hidden="true" /><div className="pricing-shade" aria-hidden="true" />
        <div className="wrap pricing-inner">
          <div className="rv" style={{ flex: "1 1 440px" }}>
            <div className="lbl">Pricing</div>
            <h2 className="h2">Priced around your operation, not a tier chart.</h2>
            <p className="lead">Every network is different. Tell us what you need to watch over and we’ll put together a plan that fits.</p>
          </div>
          <div className="card rv price-card">
            <div className="mono" style={{ fontSize: 13, color: "#7CC4FA", letterSpacing: ".12em" }}>CUSTOM PLAN</div>
            <div style={{ fontFamily: "var(--font-grotesk)", fontSize: 40, fontWeight: 600, marginTop: 10 }}>Speak to our team</div>
            <div style={{ fontSize: 15, color: "#9AA8BA", marginTop: 8 }}>Your quote is shaped by:</div>
            <ul>{FACTORS.map(f => <li key={f}><i />{f}</li>)}</ul>
            <a href="#contact" className="btn btn-p" style={{ width: "100%", marginTop: 28 }}>Speak to our team <span aria-hidden="true">→</span></a>
          </div>
        </div>
      </section>

      <section id="contact" className="wrap contact">
        <div className="rv" style={{ flex: "1 1 360px", maxWidth: 460 }}>
          <div className="lbl">Get in touch</div>
          <h2 className="h2">Let’s talk about your sites.</h2>
          <p className="lead">Share a little about your operation and our team will reach out to walk you through the platform and pricing.</p>
          <div style={{ marginTop: 28, padding: "18px 20px", border: "1px solid #1F2B3B", borderRadius: 12, background: "#111821", fontSize: 15, color: "#9AA8BA" }}>
            Already a customer? <a href={APP_URL} style={{ fontWeight: 600 }}>Sign in to your dashboard →</a>
          </div>
        </div>
        <div className="card rv" style={{ flex: "999 1 520px", padding: 32 }}><ContactForm /></div>
      </section>

      <footer>
        <div className="wrap" style={{ paddingTop: 36, paddingBottom: 36, display: "flex", flexWrap: "wrap", gap: 20, alignItems: "center", justifyContent: "space-between", fontSize: 14, color: "#8B9BB0" }}>
          <div className="brand"><Mark size={24} /><span style={{ fontSize: 18 }}>yitnen</span><span style={{ marginLeft: 8, fontFamily: "inherit", fontWeight: 400, fontSize: 14, color: "#8B9BB0" }}>© {new Date().getFullYear()}</span></div>
          <nav aria-label="Footer" style={{ display: "flex", gap: 24, flexWrap: "wrap" }}>
            <a href="#platform" style={{ color: "#9AA8BA" }}>Platform</a><a href="#how" style={{ color: "#9AA8BA" }}>How it works</a><a href="#pricing" style={{ color: "#9AA8BA" }}>Pricing</a><a href="#contact" style={{ color: "#9AA8BA" }}>Contact</a><a href={APP_URL}>Customer sign in →</a>
          </nav>
        </div>
      </footer>
    </div>
  );
}
