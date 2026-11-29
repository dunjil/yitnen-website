import { Nav } from "@/components/Nav";
import { Hero } from "@/components/Hero";
import { FeatureSection } from "@/components/FeatureSection";
import { WhoItsFor } from "@/components/WhoItsFor";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <main>
      <Nav />
      <Hero />
      <FeatureSection />
      <WhoItsFor />
      <Contact />
      <Footer />
    </main>
  );
}
