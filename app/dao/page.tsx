import { Navbar } from "@/components/navbar"
import { DAOHeader } from "@/components/dao/dao-header"
import { CreateProposalCard } from "@/components/dao/create-proposal-card"
import { ProposalsList } from "@/components/dao/proposals-list"
import { DAOStats } from "@/components/dao/dao-stats"

export default function DAOPage() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      <div className="container px-4 py-24 mx-auto">
        <DAOHeader />
        <DAOStats />
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-8">
          <div className="lg:col-span-2">
            <ProposalsList />
          </div>
          <div>
            <CreateProposalCard />
          </div>
        </div>
      </div>
    </main>
  )
}
