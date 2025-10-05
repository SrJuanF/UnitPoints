import { Navbar } from "@/components/navbar";
import { AboutHeader } from "@/components/about/about-header";
import { MissionSection } from "@/components/about/mission-section";
import { TeamSection } from "@/components/about/team-section";
import { HackathonSection } from "@/components/about/hackathon-section";
import { TechStackSection } from "@/components/about/tech-stack-section";

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5 relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-16 right-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl animate-float" />
        <div
          className="absolute bottom-32 left-1/6 w-72 h-72 bg-secondary/10 rounded-full blur-3xl animate-float"
          style={{ animationDelay: "1.5s" }}
        />
        <div
          className="absolute top-1/2 right-1/6 w-64 h-64 bg-accent/8 rounded-full blur-3xl animate-float"
          style={{ animationDelay: "2.5s" }}
        />
      </div>

      <Navbar />
      <div className="container px-4 py-20 mx-auto relative z-10">
        <div className="animate-fade-in">
          <AboutHeader />
        </div>
        <div className="animate-slide-in-up" style={{ animationDelay: "0.2s" }}>
          <MissionSection />
        </div>
        <div className="animate-slide-in-up" style={{ animationDelay: "0.3s" }}>
          <TeamSection />
        </div>
        <div className="animate-slide-in-up" style={{ animationDelay: "0.4s" }}>
          <HackathonSection />
        </div>
        <div className="animate-slide-in-up" style={{ animationDelay: "0.5s" }}>
          <TechStackSection />
        </div>
      </div>
    </main>
  );
}
