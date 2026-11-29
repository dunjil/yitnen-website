import type { Metadata } from "next";
import { IBM_Plex_Sans, Space_Grotesk, JetBrains_Mono } from "next/font/google";
import Landing from "@/components/landing/Landing";

const plex = IBM_Plex_Sans({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--font-plex" });
const grotesk = Space_Grotesk({ subsets: ["latin"], weight: ["500", "600", "700"], variable: "--font-grotesk" });
const mono = JetBrains_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-mono" });

export const metadata: Metadata = {
  metadataBase: new URL("https://yitnen.xyz"),
  title: "Yitnen — Eyes on every site. Action on every finding.",
  description: "The command centre for drone and field operations: map sites and assets, fly drone missions, detect anomalies with AI and dispatch field teams from one screen.",
  icons: { icon: "/landing/yitnen-mark-dark.svg" },
  openGraph: { title: "Yitnen", description: "Eyes on every site. Action on every finding.", images: ["/landing/hero.jpg"] },
};

export default function Page() {
  return (
    <main className={`${plex.variable} ${grotesk.variable} ${mono.variable}`}>
      <Landing />
    </main>
  );
}
