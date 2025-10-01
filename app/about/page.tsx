import { Navbar } from "@/components/navbar"
import { AboutHeader } from "@/components/about/about-header"
import { MissionSection } from "@/components/about/mission-section"
import { TeamSection } from "@/components/about/team-section"
import { HackathonSection } from "@/components/about/hackathon-section"
import { TechStackSection } from "@/components/about/tech-stack-section"

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      <div className="container px-4 py-24 mx-auto">
        <AboutHeader />
        <MissionSection />
        <TeamSection />
        <HackathonSection />
        <TechStackSection />
      </div>
    </main>
  )
}
