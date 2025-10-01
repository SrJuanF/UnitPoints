"use client"

import type React from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Eye, RefreshCw } from "lucide-react"
import { useState } from "react"
import { ethers } from "ethers"
import { useWeb3 } from "@/components/providers/web3-provider"
import { CONTRACT_ADDRESSES } from "@/lib/constants"
import UnitPointsTokenABI from "@/contracts/UnitPointsToken.json"
import { formatTokenAmount } from "@/lib/web3-utils"

export function ReadContractCard() {
  const [address, setAddress] = useState("")
  const [balance, setBalance] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const { provider } = useWeb3()

  const handleFetchBalance = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!provider) return

    setIsLoading(true)
    try {
      const contract = new ethers.Contract(CONTRACT_ADDRESSES.UPT_TOKEN, UnitPointsTokenABI.abi, provider)
      const bal = await contract.balanceOf(address)
      setBalance(formatTokenAmount(bal.toString()))
    } catch (error) {
      console.error("Failed to fetch balance:", error)
      setBalance("Error")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <Card className="p-6">
      <div className="flex items-center gap-2 mb-4">
        <Eye className="h-5 w-5 text-primary" />
        <h3 className="font-display font-bold text-xl">Read Contract (Balance)</h3>
      </div>

      <form onSubmit={handleFetchBalance} className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="read-address">Address to Query</Label>
          <Input
            id="read-address"
            placeholder="0x..."
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            required
          />
        </div>

        <Button type="submit" disabled={isLoading} className="w-full gap-2 bg-primary hover:bg-primary/90">
          <RefreshCw className={`h-4 w-4 ${isLoading ? "animate-spin" : ""}`} />
          {isLoading ? "Fetching..." : "Fetch Balance"}
        </Button>

        {balance !== null && (
          <div className="p-4 rounded-lg bg-primary/10 border border-primary/20">
            <p className="text-sm text-muted-foreground mb-1">Balance</p>
            <p className="font-display font-bold text-3xl text-primary">{balance} UPT</p>
          </div>
        )}
      </form>
    </Card>
  )
}
