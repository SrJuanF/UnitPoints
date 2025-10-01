import { Navbar } from "@/components/navbar"
import { AdminHeader } from "@/components/admin/admin-header"
import { RewardUserCard } from "@/components/admin/reward-user-card"
import { PenalizeUserCard } from "@/components/admin/penalize-user-card"
import { RecentActionsCard } from "@/components/admin/recent-actions-card"

export default function AdminPage() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      <div className="container px-4 py-24 mx-auto">
        <AdminHeader />
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-8">
          <RewardUserCard />
          <PenalizeUserCard />
        </div>
        <div className="mt-6">
          <RecentActionsCard />
        </div>
      </div>
    </main>
  )
}
