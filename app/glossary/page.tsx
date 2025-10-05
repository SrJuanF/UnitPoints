import { Navbar } from "@/components/navbar";
import { GlossaryHeader } from "@/components/glossary/glossary-header";
import { GlossaryGrid } from "@/components/glossary/glossary-grid";

export default function GlossaryPage() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5 relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute inset-0 opacity-15">
        <div className="absolute top-24 left-1/4 w-80 h-80 bg-primary/8 rounded-full blur-3xl animate-float" />
        <div
          className="absolute bottom-24 right-1/5 w-72 h-72 bg-secondary/8 rounded-full blur-3xl animate-float"
          style={{ animationDelay: "1s" }}
        />
        <div
          className="absolute top-1/2 left-1/6 w-60 h-60 bg-accent/6 rounded-full blur-3xl animate-float"
          style={{ animationDelay: "2s" }}
        />
      </div>

      <Navbar />
      <div className="container px-4 py-20 mx-auto max-w-6xl relative z-10">
        <div className="animate-fade-in">
          <GlossaryHeader />
        </div>
        <div className="animate-slide-in-up" style={{ animationDelay: "0.2s" }}>
          <GlossaryGrid />
        </div>
      </div>
    </main>
  );
}
