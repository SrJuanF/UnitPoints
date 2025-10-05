import { Navbar } from "@/components/navbar";
import { SwapHeader } from "@/components/swap/swap-header";
import { SwapCard } from "@/components/swap/swap-card";
import { LiquidityStats } from "@/components/swap/liquidity-stats";
import { RecentSwaps } from "@/components/swap/recent-swaps";
import { SwapStats } from "@/components/swap/swap-stats";

export default function SwapPage() {
  return (
    <main className="min-h-screen swap-page-bg relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-20 left-1/4 w-72 h-72 bg-primary/10 rounded-full blur-3xl animate-float" />
        <div
          className="absolute bottom-20 right-1/4 w-80 h-80 bg-secondary/10 rounded-full blur-3xl animate-float"
          style={{ animationDelay: "1s" }}
        />
        <div
          className="absolute top-1/2 left-1/6 w-64 h-64 bg-accent/8 rounded-full blur-3xl animate-float"
          style={{ animationDelay: "2s" }}
        />
      </div>

      <Navbar />
      <div className="container px-4 py-20 mx-auto max-w-7xl relative z-10">
        <div className="animate-fade-in">
          <SwapHeader />
        </div>

        <div className="animate-slide-in-up" style={{ animationDelay: "0.2s" }}>
          <SwapStats />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mt-12">
          <div
            className="lg:col-span-2 animate-slide-in-up"
            style={{ animationDelay: "0.3s" }}
          >
            <SwapCard />
          </div>
          <div className="space-y-8">
            <div
              className="animate-slide-in-right"
              style={{ animationDelay: "0.4s" }}
            >
              <LiquidityStats />
            </div>
            <div
              className="animate-slide-in-right"
              style={{ animationDelay: "0.5s" }}
            >
              <RecentSwaps />
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
