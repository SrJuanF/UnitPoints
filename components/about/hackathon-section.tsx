"use client"

import { Card } from "@/components/ui/card"
import { Trophy, Lightbulb, Rocket, Code } from "lucide-react"

export function HackathonSection() {
  return (
    <section className="mb-16">
      <Card className="p-8 bg-gradient-to-br from-primary/10 via-secondary/10 to-accent/10 border-primary/20">
        <div className="space-y-6">
          <div className="flex items-center gap-3">
            <Trophy className="h-8 w-8 text-accent" />
            <h2 className="font-display font-bold text-3xl">LATIN HACK 2025</h2>
          </div>

          <div className="space-y-4">
            <p className="text-lg leading-relaxed">
              UnitPoints was born during <span className="font-bold text-primary">LATIN HACK 2025</span>, competing in
              the <span className="font-bold text-secondary">Prototipo</span> category. Our goal was to demonstrate how
              blockchain technology can revolutionize community engagement and governance.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4">
              <div className="flex items-start gap-3">
                <div className="h-10 w-10 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0">
                  <Lightbulb className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <h4 className="font-bold mb-1">The Problem</h4>
                  <p className="text-sm text-muted-foreground">
                    Centralized reward systems are fragile, unfair, and lack transparency
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="h-10 w-10 rounded-full bg-secondary/20 flex items-center justify-center flex-shrink-0">
                  <Rocket className="h-5 w-5 text-secondary" />
                </div>
                <div>
                  <h4 className="font-bold mb-1">Our Solution</h4>
                  <p className="text-sm text-muted-foreground">
                    Gamified, decentralized rewards with DAO governance on Polkadot
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="h-10 w-10 rounded-full bg-accent/20 flex items-center justify-center flex-shrink-0">
                  <Code className="h-5 w-5 text-accent" />
                </div>
                <div>
                  <h4 className="font-bold mb-1">The Impact</h4>
                  <p className="text-sm text-muted-foreground">
                    Empowering communities with fair, transparent, and engaging reward systems
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Card>
    </section>
  )
}
