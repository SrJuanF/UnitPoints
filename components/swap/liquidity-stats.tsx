"use client"

import { Card } from "@/components/ui/card"
import { Droplets, TrendingUp, DollarSign, Activity } from "lucide-react"

const stats = [
  {
    label: "Total Liquidity",
    value: "$125,430",
    icon: Droplets,
    color: "text-primary",
    change: "+12.5%",
  },
  {
    label: "24h Volume",
    value: "$45,230",
    icon: Activity,
    color: "text-secondary",
    change: "+8.3%",
  },
  {
    label: "PAS Reserve",
    value: "50,000",
    icon: DollarSign,
    color: "text-accent",
    change: "+5.2%",
  },
  {
    label: "UPT Reserve",
    value: "75,000",
    icon: TrendingUp,
    color: "text-primary",
    change: "+3.8%",
  },
]

export function LiquidityStats() {
  return (
    <Card className="p-6">
      <h3 className="font-display font-bold text-xl mb-4">Liquidity Pool</h3>
      <div className="space-y-4">
        {stats.map((stat) => {
          const Icon = stat.icon
          return (
            <div key={stat.label} className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-full bg-muted flex items-center justify-center">
                  <Icon className={`h-5 w-5 ${stat.color}`} />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">{stat.label}</p>
                  <p className="font-bold">{stat.value}</p>
                </div>
              </div>
              <span className="text-sm text-accent font-medium">{stat.change}</span>
            </div>
          )
        })}
      </div>
    </Card>
  )
}
