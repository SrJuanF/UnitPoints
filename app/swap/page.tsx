import { Navbar } from "@/components/navbar"
import { SwapHeader } from "@/components/swap/swap-header"
import { SwapCard } from "@/components/swap/swap-card"
import { LiquidityStats } from "@/components/swap/liquidity-stats"
import { RecentSwaps } from "@/components/swap/recent-swaps"

export default function SwapPage() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      <div className="container px-4 py-24 mx-auto">
        <SwapHeader />
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-8">
          <div className="lg:col-span-2">
            <SwapCard />
          </div>
          <div className="space-y-6">
            <LiquidityStats />
            <RecentSwaps />
          </div>
        </div>
      </div>
    </main>
  )
}
