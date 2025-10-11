import { HeroSection } from "@/components/landing/hero-section";
import { TimelineSection } from "@/components/landing/timeline-section";
import { CTASection } from "@/components/landing/cta-section";
import { Navbar } from "@/components/navbar";

export default function HomePage() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <HeroSection />
      <TimelineSection />
      <CTASection />
    </main>
  );
}
