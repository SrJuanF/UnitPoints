"use client";

import type React from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { AlertTriangle, Flame } from "lucide-react";
import { useState } from "react";
import { useToast } from "@/hooks";
import { useBurn } from "@/contracts-frontend";
import { getExplorerUrl } from "@/lib/web3-utils";

export function PenalizeUserCard() {
  const [address, setAddress] = useState("");
  const [amount, setAmount] = useState("");
  const [reason, setReason] = useState("");
  const { write: burn, isLoading: loading } = useBurn();
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      // TODO: Implement burn using wagmi hooks with proper parameters
      // const result = await burn({ args: [address, parseEther(amount)] });
      
      toast({
        title: "Penalty Applied",
        description: (
          <div className="space-y-2">
            <p>
              Penalized {amount} UPT from user for: {reason}
            </p>
            <p className="text-sm text-muted-foreground">
              Transaction hash: 0x... (simulated)
            </p>
          </div>
        ),
      });
      setAddress("");
      setAmount("");
      setReason("");
    } catch (error) {
      toast({
        title: "Penalty Failed",
        description:
          "Failed to penalize user. Please check your admin permissions.",
        variant: "destructive",
      });
    }
  };

  return (
    <Card className="p-6 bg-gradient-to-br from-destructive/10 to-destructive/5 border-destructive/20">
      <div className="flex items-center gap-2 mb-6">
        <AlertTriangle className="h-5 w-5 text-destructive" />
        <h3 className="font-display font-bold text-xl">Penalize User</h3>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="penalize-address">User Address</Label>
          <Input
            id="penalize-address"
            placeholder="0x..."
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            required
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="penalize-amount">Amount (UPT)</Label>
          <Input
            id="penalize-amount"
            type="number"
            placeholder="5"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            required
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="penalize-reason">Reason</Label>
          <Textarea
            id="penalize-reason"
            placeholder="Violated community guidelines..."
            value={reason}
            onChange={(e) => setReason(e.target.value)}
            rows={3}
            required
          />
        </div>

        <Button
          type="submit"
          disabled={loading}
          variant="destructive"
          className="w-full gap-2 bg-destructive hover:bg-destructive/90"
        >
          <Flame className="h-4 w-4" />
          {loading ? "Penalizing..." : "Penalize User"}
        </Button>
      </form>
    </Card>
  );
}
