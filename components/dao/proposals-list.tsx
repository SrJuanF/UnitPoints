"use client"

import { ProposalCard } from "./proposal-card"

const proposals = [
  {
    id: 1,
    title: "Increase Reward Pool by 20%",
    description:
      "Proposal to increase the monthly reward pool from 10,000 UPT to 12,000 UPT to incentivize more community participation and growth.",
    author: "0x1234...5678",
    status: "active",
    votesFor: 1250,
    votesAgainst: 340,
    totalVotes: 1590,
    quorum: 2000,
    endTime: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000), // 2 days from now
    category: "Treasury",
  },
  {
    id: 2,
    title: "Add New Badge: Community Helper",
    description:
      "Create a new badge for users who consistently help others in the community. Requirements: 50+ helpful responses verified by moderators.",
    author: "0x2345...6789",
    status: "active",
    votesFor: 890,
    votesAgainst: 120,
    totalVotes: 1010,
    quorum: 2000,
    endTime: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000), // 5 days from now
    category: "Gamification",
  },
  {
    id: 3,
    title: "Reduce Swap Fees to 0.1%",
    description:
      "Lower the swap fees from 0.3% to 0.1% to encourage more trading activity and improve liquidity in the PAS/UPT pool.",
    author: "0x3456...7890",
    status: "active",
    votesFor: 2100,
    votesAgainst: 450,
    totalVotes: 2550,
    quorum: 2000,
    endTime: new Date(Date.now() + 1 * 24 * 60 * 60 * 1000), // 1 day from now
    category: "DeFi",
  },
  {
    id: 4,
    title: "Implement Weekly Leaderboard Rewards",
    description:
      "Introduce weekly rewards for top 10 leaderboard positions: 1st place gets 100 UPT, 2nd gets 75 UPT, 3rd gets 50 UPT, and 4th-10th get 25 UPT each.",
    author: "0x4567...8901",
    status: "passed",
    votesFor: 3200,
    votesAgainst: 800,
    totalVotes: 4000,
    quorum: 2000,
    endTime: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000), // 1 day ago
    category: "Gamification",
  },
  {
    id: 5,
    title: "Partner with Polkadot Ecosystem Projects",
    description:
      "Establish partnerships with 5 major Polkadot ecosystem projects to expand UnitPoints utility and cross-platform rewards.",
    author: "0x5678...9012",
    status: "active",
    votesFor: 1680,
    votesAgainst: 290,
    totalVotes: 1970,
    quorum: 2000,
    endTime: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // 7 days from now
    category: "Partnerships",
  },
]

export function ProposalsList() {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between mb-4">
        <h2 className="font-display font-bold text-2xl">Active Proposals</h2>
        <div className="flex gap-2">
          <button className="px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium">All</button>
          <button className="px-3 py-1 rounded-full bg-muted text-muted-foreground text-sm font-medium hover:bg-muted/80">
            Active
          </button>
          <button className="px-3 py-1 rounded-full bg-muted text-muted-foreground text-sm font-medium hover:bg-muted/80">
            Passed
          </button>
          <button className="px-3 py-1 rounded-full bg-muted text-muted-foreground text-sm font-medium hover:bg-muted/80">
            Rejected
          </button>
        </div>
      </div>

      <div className="space-y-4">
        {proposals.map((proposal) => (
          <ProposalCard key={proposal.id} proposal={proposal} />
        ))}
      </div>
    </div>
  )
}
