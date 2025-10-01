import { Navbar } from "@/components/navbar"
import { GlossaryHeader } from "@/components/glossary/glossary-header"
import { GlossaryGrid } from "@/components/glossary/glossary-grid"

export default function GlossaryPage() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      <div className="container px-4 py-24 mx-auto max-w-6xl">
        <GlossaryHeader />
        <GlossaryGrid />
      </div>
    </main>
  )
}
