import { FadeIn } from "./FadeIn";

const audiences = [
  {
    title: "Utility Operations Teams",
    description:
      "Prioritize maintenance with asset health scores and trend reports instead of paper inspection logs.",
  },
  {
    title: "Field Inspection Crews",
    description:
      "Capture and file reports offline from remote sites, syncing automatically once back in signal range.",
  },
  {
    title: "Community Liaisons",
    description:
      "Receive and route protective alerts about infrastructure tampering straight to local responders.",
  },
  {
    title: "Asset Management & Compliance",
    description:
      "Export rollup reports for regulators and leadership without rebuilding spreadsheets every quarter.",
  },
];

export function WhoItsFor() {
  return (
    <section id="who" className="bg-bg-ground px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <FadeIn>
          <h2 className="max-w-2xl font-display text-3xl font-semibold text-ink sm:text-4xl">
            Built for everyone protecting the grid
          </h2>
        </FadeIn>

        <div className="mt-14 grid gap-6 sm:grid-cols-2">
          {audiences.map((audience, i) => (
            <FadeIn key={audience.title} delay={i * 0.08}>
              <div className="h-full rounded-xl border border-line-subtle bg-bg-panel p-6 transition-colors hover:border-action-border">
                <h3 className="font-display text-lg font-semibold text-ink">
                  {audience.title}
                </h3>
                <p className="mt-2 text-sm text-ink-soft">{audience.description}</p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
