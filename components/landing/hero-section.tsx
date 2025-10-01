"use client"

import { useEffect, useRef, useState } from "react"
import { Button } from "@/components/ui/button"
import { ArrowRight, Sparkles } from "lucide-react"
import Link from "next/link"
import { useWeb3 } from "@/components/providers/web3-provider"

export function HeroSection() {
  const { connect, isConnected } = useWeb3()
  const [scrollY, setScrollY] = useState(0)
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const handleScroll = () => {
      if (sectionRef.current) {
        const rect = sectionRef.current.getBoundingClientRect()
        const scrollProgress = Math.max(0, -rect.top / rect.height)
        setScrollY(scrollProgress)
      }
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-background via-background to-primary/5"
    >
      {/* Parallax Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div
          className="absolute top-20 left-10 w-72 h-72 bg-primary/20 rounded-full blur-3xl animate-float"
          style={{
            transform: `translateY(${scrollY * 100}px)`,
          }}
        />
        <div
          className="absolute bottom-20 right-10 w-96 h-96 bg-secondary/20 rounded-full blur-3xl animate-float"
          style={{
            transform: `translateY(${scrollY * -80}px)`,
            animationDelay: "1s",
          }}
        />
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-accent/10 rounded-full blur-3xl"
          style={{
            transform: `translate(-50%, -50%) scale(${1 + scrollY * 0.5})`,
          }}
        />
      </div>

      {/* Content */}
      <div className="container relative z-10 px-4 py-32">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          {/* Badge */}
          <div
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-sm font-medium animate-pulse-glow"
            style={{
              opacity: 1 - scrollY * 0.5,
            }}
          >
            <Sparkles className="h-4 w-4 text-primary" />
            <span>Built on Polkadot Asset Hub</span>
          </div>

          {/* Main Heading */}
          <h1
            className="font-display font-bold text-5xl md:text-7xl lg:text-8xl text-balance leading-tight"
            style={{
              transform: `translateY(${scrollY * 50}px)`,
              opacity: 1 - scrollY * 0.8,
            }}
          >
            Earn. Play.{" "}
            <span className="bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
              Govern.
            </span>
          </h1>

          {/* Tagline */}
          <p
            className="text-xl md:text-2xl text-muted-foreground text-balance max-w-2xl mx-auto"
            style={{
              transform: `translateY(${scrollY * 30}px)`,
              opacity: 1 - scrollY * 0.8,
            }}
          >
            A gamified reward platform where you earn UnitPoints for community contributions and use them for DAO
            governance.
          </p>

          {/* CTA Buttons */}
          <div
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
            style={{
              transform: `translateY(${scrollY * 20}px)`,
              opacity: 1 - scrollY * 0.8,
            }}
          >
            {isConnected ? (
              <Button asChild size="lg" className="gap-2 text-lg px-8 py-6 bg-primary hover:bg-primary/90">
                <Link href="/dashboard">
                  Go to Dashboard
                  <ArrowRight className="h-5 w-5" />
                </Link>
              </Button>
            ) : (
              <Button
                onClick={connect}
                size="lg"
                className="gap-2 text-lg px-8 py-6 bg-primary hover:bg-primary/90 text-primary-foreground"
              >
                Connect MetaMask
                <ArrowRight className="h-5 w-5" />
              </Button>
            )}
            <Button asChild size="lg" variant="outline" className="gap-2 text-lg px-8 py-6 bg-transparent">
              <Link href="#learn-more">Learn More</Link>
            </Button>
          </div>

          {/* Stats */}
          <div
            className="grid grid-cols-3 gap-8 max-w-2xl mx-auto pt-12"
            style={{
              opacity: 1 - scrollY * 0.8,
            }}
          >
            <div className="space-y-1">
              <div className="text-3xl md:text-4xl font-display font-bold text-primary">1000+</div>
              <div className="text-sm text-muted-foreground">Active Users</div>
            </div>
            <div className="space-y-1">
              <div className="text-3xl md:text-4xl font-display font-bold text-secondary">50K+</div>
              <div className="text-sm text-muted-foreground">UPT Distributed</div>
            </div>
            <div className="space-y-1">
              <div className="text-3xl md:text-4xl font-display font-bold text-accent">24/7</div>
              <div className="text-sm text-muted-foreground">Governance</div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-primary rounded-full flex items-start justify-center p-2">
          <div className="w-1 h-3 bg-primary rounded-full" />
        </div>
      </div>
    </section>
  )
}
