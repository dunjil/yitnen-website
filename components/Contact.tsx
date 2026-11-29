"use client";

import { useState } from "react";
import { FadeIn } from "./FadeIn";

export function Contact() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <section id="contact" className="bg-bg-sunken px-6 py-24">
      <div className="mx-auto max-w-2xl text-center">
        <FadeIn>
          <h2 className="font-display text-3xl font-semibold text-ink sm:text-4xl">
            See Yitnen on your own grid
          </h2>
          <p className="mt-4 text-ink-soft">
            Tell us a bit about your network and we&apos;ll set up a walkthrough with your team.
          </p>
        </FadeIn>

        <FadeIn delay={0.1}>
          {submitted ? (
            <p className="mt-10 rounded-lg border border-line-subtle bg-bg-panel p-6 text-ink-soft">
              Thanks — we&apos;ll be in touch shortly.
            </p>
          ) : (
            <form
              className="mt-10 flex flex-col gap-4 text-left"
              onSubmit={(e) => {
                e.preventDefault();
                setSubmitted(true);
              }}
            >
              <input
                type="text"
                required
                placeholder="Full name"
                className="rounded-md border border-line-strong bg-bg-panel px-4 py-3 text-ink placeholder:text-ink-muted focus:border-action-border focus:outline-none"
              />
              <input
                type="text"
                required
                placeholder="Organization"
                className="rounded-md border border-line-strong bg-bg-panel px-4 py-3 text-ink placeholder:text-ink-muted focus:border-action-border focus:outline-none"
              />
              <input
                type="email"
                required
                placeholder="Work email"
                className="rounded-md border border-line-strong bg-bg-panel px-4 py-3 text-ink placeholder:text-ink-muted focus:border-action-border focus:outline-none"
              />
              <button
                type="submit"
                className="mt-2 rounded-md bg-action px-6 py-3 font-medium text-white transition-colors hover:bg-action-hover"
              >
                Request a Demo
              </button>
            </form>
          )}
        </FadeIn>
      </div>
    </section>
  );
}
