"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import { useRef } from "react";
import { FadeIn } from "./FadeIn";

export function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);
  const opacity = useTransform(scrollYProgress, [0, 1], [1, 0.3]);

  return (
    <div ref={ref} className="relative h-[90vh] min-h-[600px] overflow-hidden">
      <motion.div style={{ y, opacity }} className="absolute inset-0">
        <Image
          src="/images/hero-drone-inspection.png"
          alt="Drone inspecting a transmission tower at night"
          fill
          priority
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-bg-ground via-bg-ground/70 to-bg-ground/20" />
      </motion.div>

      <div className="relative z-10 flex h-full flex-col items-center justify-center px-6 text-center">
        <FadeIn>
          <span className="inline-block rounded-full border border-line-strong bg-bg-panel/60 px-4 py-1.5 text-label uppercase tracking-[0.1em] text-ink-label backdrop-blur">
            Grid Asset Intelligence
          </span>
        </FadeIn>
        <FadeIn delay={0.1}>
          <h1 className="mt-6 max-w-3xl font-display text-4xl font-semibold leading-tight text-ink sm:text-5xl md:text-6xl">
            See every asset.
            <br />
            Catch every risk.
          </h1>
        </FadeIn>
        <FadeIn delay={0.2}>
          <p className="mt-6 max-w-xl text-lg text-ink-soft">
            Yitnen brings drone inspections, offline field reporting, community alerts, and
            health reports into one command centre for the people protecting your grid.
          </p>
        </FadeIn>
        <FadeIn delay={0.3}>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <a
              href="#contact"
              className="rounded-md bg-action px-6 py-3 font-medium text-white transition-colors hover:bg-action-hover"
            >
              Request a Demo
            </a>
            <a
              href="https://app.yitnen.xyz"
              className="rounded-md border border-line-strong px-6 py-3 font-medium text-ink-soft transition-colors hover:border-action-border hover:text-ink"
            >
              Staff Login
            </a>
          </div>
        </FadeIn>
      </div>
    </div>
  );
}
