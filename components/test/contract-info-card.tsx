"use client"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { FileCode, ExternalLink, Copy, CheckCircle } from "lucide-react"
import { CONTRACT_ADDRESSES, NETWORK_CONFIG } from "@/lib/constants"
import { useState } from "react"

export function ContractInfoCard() {
  const [copied, setCopied] = useState(false)

  const handleCopy = () => {
    navigator.clipboard.writeText(CONTRACT_ADDRESSES.UPT_TOKEN)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <Card className="p-6">
      <div className="flex items-center gap-2 mb-4">
        <FileCode className="h-5 w-5 text-secondary" />
        <h3 className="font-display font-bold text-xl">Contract Information</h3>
      </div>

      <div className="space-y-4">
        <div>
          <label className="text-sm text-muted-foreground mb-2 block">UPT Token Contract</label>
          <div className="flex items-center gap-2">
            <code className="flex-1 px-3 py-2 rounded-lg bg-muted text-xs font-mono break-all">
              {CONTRACT_ADDRESSES.UPT_TOKEN}
            </code>
            <Button onClick={handleCopy} variant="outline" size="icon" className="flex-shrink-0 bg-transparent">
              {copied ? <CheckCircle className="h-4 w-4 text-accent" /> : <Copy className="h-4 w-4" />}
            </Button>
          </div>
        </div>

        <div className="flex gap-2">
          <Button asChild variant="outline" className="flex-1 gap-2 bg-transparent">
            <a
              href={`${NETWORK_CONFIG.explorerUrl}/address/${CONTRACT_ADDRESSES.UPT_TOKEN}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              <ExternalLink className="h-4 w-4" />
              View on Explorer
            </a>
          </Button>
        </div>

        <div className="pt-4 border-t border-border space-y-2">
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Token Name</span>
            <span className="font-medium">UnitPoints</span>
          </div>
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Symbol</span>
            <span className="font-medium">UPT</span>
          </div>
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Decimals</span>
            <span className="font-medium">18</span>
          </div>
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Type</span>
            <span className="font-medium">ERC20</span>
          </div>
        </div>
      </div>
    </Card>
  )
}
