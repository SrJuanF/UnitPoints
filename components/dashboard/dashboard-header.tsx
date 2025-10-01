"use client"

import { useWeb3 } from "@/components/providers/web3-provider"
import { useToken } from "@/hooks/use-token"
import { Card } from "@/components/ui/card"
import { Coins, TrendingUp } from "lucide-react"
import { shortenAddress } from "@/lib/web3-utils"

export function DashboardHeader() {
  const { account, isConnected } = useWeb3()
  const { balance } = useToken()

  if (!isConnected) {
    return (
      <div className="text-center py-12">
        <h1 className="font-display font-bold text-4xl mb-4">Welcome to UnitPoints</h1>
        <p className="text-muted-foreground">Please connect your wallet to view your dashboard</p>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display font-bold text-4xl mb-2">
          Welcome back,{" "}
          <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
            {account ? shortenAddress(account) : "User"}
          </span>
        </h1>
        <p className="text-muted-foreground">Track your progress and manage your UnitPoints</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card className="p-6 bg-gradient-to-br from-primary/10 to-primary/5 border-primary/20">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground mb-1">Your Balance</p>
              <p className="font-display font-bold text-3xl text-primary">
                {Number.parseFloat(balance).toFixed(2)} UPT
              </p>
            </div>
            <div className="h-12 w-12 rounded-full bg-primary/20 flex items-center justify-center">
              <Coins className="h-6 w-6 text-primary" />
            </div>
          </div>
        </Card>

        <Card className="p-6 bg-gradient-to-br from-secondary/10 to-secondary/5 border-secondary/20">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground mb-1">Total Earned</p>
              <p className="font-display font-bold text-3xl text-secondary">
                {(Number.parseFloat(balance) * 1.5).toFixed(2)} UPT
              </p>
            </div>
            <div className="h-12 w-12 rounded-full bg-secondary/20 flex items-center justify-center">
              <TrendingUp className="h-6 w-6 text-secondary" />
            </div>
          </div>
        </Card>
      </div>
    </div>
  )
}
