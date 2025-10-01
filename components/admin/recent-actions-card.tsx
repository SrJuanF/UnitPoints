"use client"

import { Card } from "@/components/ui/card"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Gift, Flame, ExternalLink } from "lucide-react"
import { getExplorerUrl, shortenAddress } from "@/lib/web3-utils"

const recentActions = [
  {
    id: 1,
    type: "reward",
    address: "0x1234...5678",
    amount: "50",
    reason: "Completed community task",
    time: "5 min ago",
    hash: "0xabcd...ef01",
  },
  {
    id: 2,
    type: "penalty",
    address: "0x2345...6789",
    amount: "10",
    reason: "Spam in community chat",
    time: "15 min ago",
    hash: "0xbcde...f012",
  },
  {
    id: 3,
    type: "reward",
    address: "0x3456...7890",
    amount: "100",
    reason: "Won weekly leaderboard",
    time: "1 hour ago",
    hash: "0xcdef...0123",
  },
  {
    id: 4,
    type: "reward",
    address: "0x4567...8901",
    amount: "25",
    reason: "Helped new users",
    time: "2 hours ago",
    hash: "0xdef0...1234",
  },
]

export function RecentActionsCard() {
  return (
    <Card className="p-6">
      <h3 className="font-display font-bold text-xl mb-4">Recent Actions</h3>
      <ScrollArea className="h-[400px]">
        <div className="space-y-3">
          {recentActions.map((action) => (
            <div
              key={action.id}
              className={`p-4 rounded-lg border transition-colors ${
                action.type === "reward"
                  ? "border-accent/20 bg-accent/5 hover:bg-accent/10"
                  : "border-destructive/20 bg-destructive/5 hover:bg-destructive/10"
              }`}
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-start gap-3 flex-1">
                  <div
                    className={`h-10 w-10 rounded-full flex items-center justify-center flex-shrink-0 ${
                      action.type === "reward" ? "bg-accent/20" : "bg-destructive/20"
                    }`}
                  >
                    {action.type === "reward" ? (
                      <Gift className="h-5 w-5 text-accent" />
                    ) : (
                      <Flame className="h-5 w-5 text-destructive" />
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-bold text-sm capitalize">{action.type}</span>
                      <span
                        className={`px-2 py-0.5 rounded text-xs font-medium ${
                          action.type === "reward" ? "bg-accent/20 text-accent" : "bg-destructive/20 text-destructive"
                        }`}
                      >
                        {action.amount} UPT
                      </span>
                    </div>
                    <p className="text-sm text-muted-foreground mb-1">{action.reason}</p>
                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                      <span>{shortenAddress(action.address)}</span>
                      <span>•</span>
                      <span>{action.time}</span>
                    </div>
                  </div>
                </div>
                <a
                  href={getExplorerUrl(action.hash)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary hover:text-primary/80 flex-shrink-0"
                >
                  <ExternalLink className="h-4 w-4" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </ScrollArea>
    </Card>
  )
}
