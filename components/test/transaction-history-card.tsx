"use client"

import { Card } from "@/components/ui/card"
import { ScrollArea } from "@/components/ui/scroll-area"
import { History, ExternalLink, CheckCircle } from "lucide-react"
import { getExplorerUrl, shortenAddress } from "@/lib/web3-utils"

const mockTransactions = [
  {
    id: 1,
    type: "Mint",
    hash: "0xabcd...ef01",
    from: "0x0000...0000",
    to: "0x1234...5678",
    amount: "50",
    time: "2 min ago",
    status: "success",
  },
  {
    id: 2,
    type: "Transfer",
    hash: "0xbcde...f012",
    from: "0x1234...5678",
    to: "0x2345...6789",
    amount: "10",
    time: "5 min ago",
    status: "success",
  },
  {
    id: 3,
    type: "Mint",
    hash: "0xcdef...0123",
    from: "0x0000...0000",
    to: "0x3456...7890",
    amount: "100",
    time: "10 min ago",
    status: "success",
  },
]

export function TransactionHistoryCard() {
  return (
    <Card className="p-6">
      <div className="flex items-center gap-2 mb-4">
        <History className="h-5 w-5 text-secondary" />
        <h3 className="font-display font-bold text-xl">Transaction History</h3>
      </div>

      <ScrollArea className="h-[300px]">
        <div className="space-y-3">
          {mockTransactions.map((tx) => (
            <div key={tx.id} className="p-4 rounded-lg border border-border hover:bg-muted/50 transition-colors">
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1 space-y-2">
                  <div className="flex items-center gap-2">
                    <span className="px-2 py-1 rounded bg-primary/10 text-primary text-xs font-medium">{tx.type}</span>
                    <span className="flex items-center gap-1 text-xs text-accent">
                      <CheckCircle className="h-3 w-3" />
                      {tx.status}
                    </span>
                  </div>
                  <div className="space-y-1 text-sm">
                    <div className="flex items-center gap-2">
                      <span className="text-muted-foreground">From:</span>
                      <code className="font-mono text-xs">{shortenAddress(tx.from)}</code>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-muted-foreground">To:</span>
                      <code className="font-mono text-xs">{shortenAddress(tx.to)}</code>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-muted-foreground">Amount:</span>
                      <span className="font-bold">{tx.amount} UPT</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <span>{tx.time}</span>
                    <span>•</span>
                    <code className="font-mono">{tx.hash}</code>
                  </div>
                </div>
                <a
                  href={getExplorerUrl(tx.hash)}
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
