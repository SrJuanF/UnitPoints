"use client"

import { useEffect, useRef, useState } from "react"
import { Card } from "@/components/ui/card"
import { Coins, Vote, ArrowLeftRight, Trophy, Shield, Zap } from "lucide-react"

const timelineSteps = [
  {
    id: "what",
    icon: Coins,
    title: "What is UnitPoints?",
    description:
      "UnitPoints (UPT) is a gamified ERC20 token on Polkadot Asset Hub. Earn rewards for contributions, participate in governance, and swap with PAS tokens.",
    features: ["ERC20 Token", "Polkadot Integration", "Gamified Rewards"],
  },
  {
    id: "earn",
    icon: Trophy,
    title: "How to Earn UPT",
    description:
      "Contribute to the community and earn UnitPoints! Complete tasks, participate in discussions, and help others to level up your profile.",
    features: ["Community Contributions", "Task Completion", "Referral Rewards"],
  },
  {
    id: "penalties",
    icon: Shield,
    title: "Rewards & Penalties",
    description:
      "Our fair system rewards positive contributions and penalizes harmful behavior. Admins can mint tokens for rewards or burn them as penalties.",
    features: ["Merit-Based System", "Transparent Rules", "Community Moderation"],
  },
  {
    id: "dao",
    icon: Vote,
    title: "DAO Voting with UPT",
    description:
      "Use your UnitPoints to vote on proposals and shape the future of the platform. One UPT equals one vote in our decentralized governance.",
    features: ["Proposal Creation", "Democratic Voting", "On-Chain Governance"],
  },
  {
    id: "swap",
    icon: ArrowLeftRight,
    title: "Swap PAS ↔ UPT",
    description:
      "Exchange your PAS tokens for UPT and vice versa. Our liquidity pool ensures fair pricing and instant swaps with minimal fees.",
    features: ["Instant Swaps", "Fair Pricing", "Low Fees"],
  },
]

export function TimelineSection() {
  const [visibleSteps, setVisibleSteps] = useState<Set<string>>(new Set())
  const [scrollProgress, setScrollProgress] = useState(0)
  const sectionRef = useRef<HTMLElement>(null)
  const stepRefs = useRef<Map<string, HTMLDivElement>>(new Map())

  useEffect(() => {
    const handleScroll = () => {
      if (!sectionRef.current) return

      const rect = sectionRef.current.getBoundingClientRect()
      const sectionTop = rect.top
      const sectionHeight = rect.height
      const viewportHeight = window.innerHeight

      // Calculate overall progress
      const progress = Math.max(0, Math.min(1, (viewportHeight - sectionTop) / (sectionHeight + viewportHeight)))
      setScrollProgress(progress)

      // Check visibility of each step
      const newVisibleSteps = new Set<string>()
      stepRefs.current.forEach((element, id) => {
        const stepRect = element.getBoundingClientRect()
        if (stepRect.top < viewportHeight * 0.8 && stepRect.bottom > viewportHeight * 0.2) {
          newVisibleSteps.add(id)
        }
      })
      setVisibleSteps(newVisibleSteps)
    }

    window.addEventListener("scroll", handleScroll)
    handleScroll()
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <section id="learn-more" ref={sectionRef} className="relative py-32 bg-gradient-to-b from-background to-primary/5">
      <div className="container px-4 mx-auto">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-20">
          <h2 className="font-display font-bold text-4xl md:text-5xl mb-4">
            Your Journey with{" "}
            <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">UnitPoints</span>
          </h2>
          <p className="text-xl text-muted-foreground text-balance">
            Discover how UnitPoints transforms community participation into tangible rewards and governance power.
          </p>
        </div>

        {/* Timeline */}
        <div className="relative max-w-5xl mx-auto">
          {/* Progress Line */}
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-1 bg-border -translate-x-1/2">
            <div
              className="absolute top-0 left-0 w-full bg-gradient-to-b from-primary via-secondary to-accent transition-all duration-300"
              style={{
                height: `${scrollProgress * 100}%`,
              }}
            />
          </div>

          {/* Timeline Steps */}
          <div className="space-y-24">
            {timelineSteps.map((step, index) => {
              const Icon = step.icon
              const isVisible = visibleSteps.has(step.id)
              const isEven = index % 2 === 0

              return (
                <div
                  key={step.id}
                  ref={(el) => {
                    if (el) stepRefs.current.set(step.id, el)
                  }}
                  className={`relative flex items-center ${isEven ? "md:flex-row" : "md:flex-row-reverse"}`}
                >
                  {/* Timeline Node */}
                  <div className="absolute left-8 md:left-1/2 -translate-x-1/2 z-10">
                    <div
                      className={`w-16 h-16 rounded-full flex items-center justify-center transition-all duration-500 ${
                        isVisible
                          ? "bg-gradient-to-br from-primary to-secondary scale-100 animate-pulse-glow"
                          : "bg-muted scale-75 opacity-50"
                      }`}
                    >
                      <Icon className={`h-8 w-8 ${isVisible ? "text-white" : "text-muted-foreground"}`} />
                    </div>
                  </div>

                  {/* Content Card */}
                  <div className={`w-full md:w-[calc(50%-4rem)] ${isEven ? "md:pr-16" : "md:pl-16"} pl-24 md:pl-0`}>
                    <Card
                      className={`p-6 transition-all duration-700 ${
                        isVisible
                          ? "opacity-100 translate-y-0"
                          : `opacity-0 ${isEven ? "translate-x-8" : "-translate-x-8"}`
                      }`}
                    >
                      <div className="space-y-4">
                        <h3 className="font-display font-bold text-2xl">{step.title}</h3>
                        <p className="text-muted-foreground leading-relaxed">{step.description}</p>
                        <div className="flex flex-wrap gap-2">
                          {step.features.map((feature) => (
                            <span
                              key={feature}
                              className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium"
                            >
                              <Zap className="h-3 w-3" />
                              {feature}
                            </span>
                          ))}
                        </div>
                      </div>
                    </Card>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
