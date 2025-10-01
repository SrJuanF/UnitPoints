"use client"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { ArrowRight, Github, Twitter } from "lucide-react"
import Link from "next/link"
import { useWeb3 } from "@/components/providers/web3-provider"

export function CTASection() {
  const { connect, isConnected } = useWeb3()

  return (
    <section className="py-32 bg-gradient-to-t from-background to-primary/5">
      <div className="container px-4 mx-auto">
        <Card className="max-w-4xl mx-auto p-8 md:p-12 bg-gradient-to-br from-primary/10 via-secondary/10 to-accent/10 border-primary/20">
          <div className="text-center space-y-6">
            <h2 className="font-display font-bold text-4xl md:text-5xl text-balance">
              Ready to Start Earning{" "}
              <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                UnitPoints?
              </span>
            </h2>
            <p className="text-xl text-muted-foreground text-balance max-w-2xl mx-auto">
              Join our community today and start earning rewards for your contributions. Connect your MetaMask wallet to
              get started.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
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
                <Link href="/test">View Test Page</Link>
              </Button>
            </div>

            {/* Social Links */}
            <div className="flex items-center justify-center gap-4 pt-8">
              <Button variant="ghost" size="icon" className="rounded-full">
                <Github className="h-5 w-5" />
              </Button>
              <Button variant="ghost" size="icon" className="rounded-full">
                <Twitter className="h-5 w-5" />
              </Button>
            </div>
          </div>
        </Card>

        {/* Footer */}
        <div className="text-center mt-16 text-sm text-muted-foreground">
          <p>Built for LATIN HACK 2025 • Powered by Polkadot Asset Hub</p>
        </div>
      </div>
    </section>
  )
}
