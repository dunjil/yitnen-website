import Image from "next/image";
import { FadeIn } from "./FadeIn";

type Feature = {
  tag: string;
  title: string;
  description: string;
  image: string;
  alt: string;
};

const features: Feature[] = [
  {
    tag: "Drone Inspections",
    title: "Catch faults before they become outages",
    description:
      "Automated flight plans capture thermal and visual imagery of towers, lines, and substations, flagging corrosion, vegetation encroachment, and hardware failures the moment they appear.",
    image: "/images/feature-field-inspection.png",
    alt: "Field technician inspecting grid equipment with a tablet",
  },
  {
    tag: "Community Alerts",
    title: "Turn nearby eyes into an early-warning network",
    description:
      "When a drone detects tampering or damage near a community, the system routes a protective alert to local responders and residents so people can stay safe and get clear of the area — never to arm anyone with a target.",
    image: "/images/feature-community-alerts.png",
    alt: "Drone surveillance view flagging suspicious activity near a community and grid infrastructure",
  },
  {
    tag: "Health Reports & Rollups",
    title: "One dashboard, every asset's condition",
    description:
      "Inspection results roll up automatically into asset health scores and trend reports, giving operations teams a single source of truth for prioritizing maintenance spend.",
    image: "/images/feature-health-reports.png",
    alt: "Dashboard showing grid asset health reports and analytics",
  },
];

export function FeatureSection() {
  return (
    <section id="features" className="bg-bg-sunken px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <FadeIn>
          <h2 className="max-w-2xl font-display text-3xl font-semibold text-ink sm:text-4xl">
            Everything your grid needs you to see
          </h2>
        </FadeIn>

        <div className="mt-16 flex flex-col gap-20">
          {features.map((feature, i) => (
            <div
              key={feature.title}
              className={`flex flex-col gap-10 lg:flex-row lg:items-center ${
                i % 2 === 1 ? "lg:flex-row-reverse" : ""
              }`}
            >
              <FadeIn className="lg:w-1/2">
                <div className="relative aspect-[4/3] overflow-hidden rounded-xl border border-line-subtle">
                  <Image src={feature.image} alt={feature.alt} fill className="object-cover" />
                </div>
              </FadeIn>
              <FadeIn delay={0.1} className="lg:w-1/2">
                <span className="text-label font-mono uppercase tracking-[0.1em] text-action-link">
                  {feature.tag}
                </span>
                <h3 className="mt-3 font-display text-2xl font-semibold text-ink">
                  {feature.title}
                </h3>
                <p className="mt-4 text-ink-soft">{feature.description}</p>
              </FadeIn>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
