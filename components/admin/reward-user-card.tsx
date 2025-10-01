"use client"

import type React from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Gift, Sparkles } from "lucide-react"
import { useState } from "react"
import { useAdmin } from "@/hooks/use-admin"
import { useToast } from "@/hooks/use-toast"
import { getExplorerUrl } from "@/lib/web3-utils"

export function RewardUserCard() {
  const [address, setAddress] = useState("")
  const [amount, setAmount] = useState("")
  const [reason, setReason] = useState("")
  const { rewardUser, isLoading } = useAdmin()
  const { toast } = useToast()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    try {
      const result = await rewardUser(address, amount, reason)
      toast({
        title: "Reward Successful!",
        description: (
          <div className="space-y-2">
            <p>
              Rewarded {amount} UPT to user for: {reason}
            </p>
            <a
              href={getExplorerUrl(result.hash)}
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:underline text-sm"
            >
              View Transaction
            </a>
          </div>
        ),
      })
      setAddress("")
      setAmount("")
      setReason("")
    } catch (error) {
      toast({
        title: "Reward Failed",
        description: "Failed to reward user. Please check your admin permissions.",
        variant: "destructive",
      })
    }
  }

  return (
    <Card className="p-6 bg-gradient-to-br from-accent/10 to-accent/5 border-accent/20">
      <div className="flex items-center gap-2 mb-6">
        <Gift className="h-5 w-5 text-accent" />
        <h3 className="font-display font-bold text-xl">Reward User</h3>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="reward-address">User Address</Label>
          <Input
            id="reward-address"
            placeholder="0x..."
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            required
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="reward-amount">Amount (UPT)</Label>
          <Input
            id="reward-amount"
            type="number"
            placeholder="10"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            required
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="reward-reason">Reason</Label>
          <Textarea
            id="reward-reason"
            placeholder="Completed community task..."
            value={reason}
            onChange={(e) => setReason(e.target.value)}
            rows={3}
            required
          />
        </div>

        <Button
          type="submit"
          disabled={isLoading}
          className="w-full gap-2 bg-accent hover:bg-accent/90 text-accent-foreground"
        >
          <Sparkles className="h-4 w-4" />
          {isLoading ? "Rewarding..." : "Reward User"}
        </Button>
      </form>
    </Card>
  )
}
