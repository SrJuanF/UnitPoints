"use client"

import { Card } from "@/components/ui/card"
import { Vote, Users, CheckCircle, Clock } from "lucide-react"

const stats = [
  { label: "Active Proposals", value: "5", icon: Vote, color: "text-primary" },
  { label: "Total Voters", value: "342", icon: Users, color: "text-secondary" },
  { label: "Passed Proposals", value: "28", icon: CheckCircle, color: "text-accent" },
  { label: "Pending", value: "3", icon: Clock, color: "text-muted-foreground" },
]

export function DAOStats() {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8">
      {stats.map((stat) => {
        const Icon = stat.icon
        return (
          <Card key={stat.label} className="p-4">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-full bg-muted flex items-center justify-center">
                <Icon className={`h-5 w-5 ${stat.color}`} />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">{stat.label}</p>
                <p className="font-display font-bold text-xl">{stat.value}</p>
              </div>
            </div>
          </Card>
        )
      })}
    </div>
  )
}
