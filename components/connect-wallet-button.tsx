"use client"

import { Button } from "@/components/ui/button"
import { useWeb3 } from "@/components/providers/web3-provider"
import { shortenAddress } from "@/lib/web3-utils"
import { Wallet } from "lucide-react"

export function ConnectWalletButton() {
  const { account, isConnecting, connect, disconnect, isConnected } = useWeb3()

  if (isConnected && account) {
    return (
      <Button onClick={disconnect} variant="outline" className="gap-2 bg-transparent">
        <Wallet className="h-4 w-4" />
        {shortenAddress(account)}
      </Button>
    )
  }

  return (
    <Button
      onClick={connect}
      disabled={isConnecting}
      className="gap-2 bg-primary hover:bg-primary/90 text-primary-foreground"
    >
      <Wallet className="h-4 w-4" />
      {isConnecting ? "Connecting..." : "Connect MetaMask"}
    </Button>
  )
}
