"use client";

import type React from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Edit, ExternalLink } from "lucide-react";
import { useState } from "react";
import { useAdmin, useToast } from "@/hooks";
import { getExplorerUrl } from "@/lib/web3-utils";

export function WriteContractCard() {
  const [address, setAddress] = useState("");
  const [amount, setAmount] = useState("");
  const [reason, setReason] = useState("");
  const [txHash, setTxHash] = useState<string | null>(null);
  const { mint, loading } = useAdmin();
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const result = await mint(address, amount);
      setTxHash(result.hash);
      toast({
        title: "Transaction Successful!",
        description: `Minted ${amount} UPT tokens to ${address}`,
      });
    } catch (error: any) {
      toast({
        title: "Transaction Failed",
        description: error.message || "Failed to mint tokens",
        variant: "destructive",
      });
    }
  };

  return (
    <Card className="p-6">
      <div className="flex items-center gap-2 mb-4">
        <Edit className="h-5 w-5 text-accent" />
        <h3 className="font-display font-bold text-xl">
          Write Contract (Mint)
        </h3>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="test-address">Recipient Address</Label>
          <Input
            id="test-address"
            placeholder="0x..."
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            required
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="test-amount">Amount (UPT)</Label>
          <Input
            id="test-amount"
            type="number"
            placeholder="10"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            required
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="test-reason">Reason</Label>
          <Textarea
            id="test-reason"
            placeholder="Test mint for hackathon demo"
            value={reason}
            onChange={(e) => setReason(e.target.value)}
            rows={2}
            required
          />
        </div>

        <Button
          type="submit"
          disabled={loading}
          className="w-full gap-2 bg-accent hover:bg-accent/90"
        >
          {loading ? "Minting..." : "Mint Tokens"}
        </Button>

        {txHash && (
          <div className="p-3 rounded-lg bg-accent/10 border border-accent/20">
            <p className="text-sm font-medium mb-2">Transaction Hash:</p>
            <div className="flex items-center gap-2">
              <code className="flex-1 text-xs font-mono break-all">
                {txHash}
              </code>
              <Button
                asChild
                variant="ghost"
                size="icon"
                className="flex-shrink-0"
              >
                <a
                  href={getExplorerUrl(txHash)}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <ExternalLink className="h-4 w-4" />
                </a>
              </Button>
            </div>
          </div>
        )}
      </form>
    </Card>
  );
}
