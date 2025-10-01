import { Navbar } from "@/components/navbar"
import { DashboardHeader } from "@/components/dashboard/dashboard-header"
import { XPProgressCard } from "@/components/dashboard/xp-progress-card"
import { BadgesCard } from "@/components/dashboard/badges-card"
import { NotificationsCard } from "@/components/dashboard/notifications-card"
import { LeaderboardCard } from "@/components/dashboard/leaderboard-card"
import { QuickActionsCard } from "@/components/dashboard/quick-actions-card"
import { StatsCard } from "@/components/dashboard/stats-card"

export default function DashboardPage() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      <div className="container px-4 py-24 mx-auto">
        <DashboardHeader />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-8">
          {/* Left Column - Main Content */}
          <div className="lg:col-span-2 space-y-6">
            <XPProgressCard />
            <StatsCard />
            <BadgesCard />
          </div>

          {/* Right Column - Sidebar */}
          <div className="space-y-6">
            <QuickActionsCard />
            <NotificationsCard />
            <LeaderboardCard />
          </div>
        </div>
      </div>
    </main>
  )
}
