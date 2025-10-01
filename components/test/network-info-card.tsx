"use client"

import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Network, CheckCircle, XCircle } from "lucide-react"
import { useWeb3 } from "@/components/providers/web3-provider"
import { NETWORK_CONFIG } from "@/lib/constants"
import { useEffect, useState } from "react"

export function NetworkInfoCard() {
  const { isConnected, provider } = useWeb3()
  const [chainId, setChainId] = useState<number | null>(null)
  const [isCorrectNetwork, setIsCorrectNetwork] = useState(false)

  useEffect(() => {
    const checkNetwork = async () => {
      if (provider) {
        const network = await provider.getNetwork()
        const id = Number(network.chainId)
        setChainId(id)
        setIsCorrectNetwork(id === NETWORK_CONFIG.chainId)
      }
    }
    checkNetwork()
  }, [provider])

  return (
    <Card className="p-6">
      <div className="flex items-center gap-2 mb-4">
        <Network className="h-5 w-5 text-primary" />
        <h3 className="font-display font-bold text-xl">Network Information</h3>
      </div>

      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-sm text-muted-foreground">Status</span>
          {isConnected ? (
            <Badge className="gap-1 bg-accent/20 text-accent hover:bg-accent/30">
              <CheckCircle className="h-3 w-3" />
              Connected
            </Badge>
          ) : (
            <Badge variant="destructive" className="gap-1">
              <XCircle className="h-3 w-3" />
              Not Connected
            </Badge>
          )}
        </div>

        <div className="flex items-center justify-between">
          <span className="text-sm text-muted-foreground">Network</span>
          <span className="font-medium text-sm">{NETWORK_CONFIG.chainName}</span>
        </div>

        <div className="flex items-center justify-between">
          <span className="text-sm text-muted-foreground">Chain ID</span>
          <span className="font-medium text-sm">{chainId || NETWORK_CONFIG.chainId}</span>
        </div>

        <div className="flex items-center justify-between">
          <span className="text-sm text-muted-foreground">RPC URL</span>
          <span className="font-mono text-xs text-muted-foreground truncate max-w-[200px]">
            {NETWORK_CONFIG.rpcUrl}
          </span>
        </div>

        <div className="flex items-center justify-between">
          <span className="text-sm text-muted-foreground">Correct Network</span>
          {isCorrectNetwork ? (
            <Badge className="gap-1 bg-accent/20 text-accent hover:bg-accent/30">
              <CheckCircle className="h-3 w-3" />
              Yes
            </Badge>
          ) : (
            <Badge variant="destructive" className="gap-1">
              <XCircle className="h-3 w-3" />
              No
            </Badge>
          )}
        </div>
      </div>
    </Card>
  )
}
