"use client"

import { Card } from "@/components/ui/card"
import { Target, Heart, Zap } from "lucide-react"

const values = [
  {
    icon: Target,
    title: "Our Mission",
    description:
      "To create a fair and transparent reward system that empowers communities to recognize and incentivize positive contributions through blockchain technology.",
    color: "text-primary",
  },
  {
    icon: Heart,
    title: "Our Vision",
    description:
      "A world where every contribution matters, where communities thrive through gamified engagement, and where governance is truly decentralized and democratic.",
    color: "text-secondary",
  },
  {
    icon: Zap,
    title: "Our Values",
    description:
      "Transparency, fairness, innovation, and community-first thinking. We believe in building tools that put power back in the hands of the people.",
    color: "text-accent",
  },
]

export function MissionSection() {
  return (
    <section className="mb-16">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {values.map((value) => {
          const Icon = value.icon
          return (
            <Card key={value.title} className="p-6 hover:shadow-lg transition-shadow">
              <div className="space-y-4">
                <div className={`h-12 w-12 rounded-full bg-muted flex items-center justify-center`}>
                  <Icon className={`h-6 w-6 ${value.color}`} />
                </div>
                <h3 className="font-display font-bold text-xl">{value.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{value.description}</p>
              </div>
            </Card>
          )
        })}
      </div>
    </section>
  )
}
