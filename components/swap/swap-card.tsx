"use client"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { ArrowDownUp, Settings, Info } from "lucide-react"
import { useState } from "react"
import { useToast } from "@/hooks/use-toast"

export function SwapCard() {
  const [fromAmount, setFromAmount] = useState("")
  const [toAmount, setToAmount] = useState("")
  const [fromToken, setFromToken] = useState<"PAS" | "UPT">("PAS")
  const [toToken, setToToken] = useState<"PAS" | "UPT">("UPT")
  const [isSwapping, setIsSwapping] = useState(false)
  const [isFlipping, setIsFlipping] = useState(false)
  const { toast } = useToast()

  const exchangeRate = 1.5 // 1 PAS = 1.5 UPT (mock rate)
  const fee = 0.003 // 0.3% fee

  const handleFromAmountChange = (value: string) => {
    setFromAmount(value)
    if (value && !Number.isNaN(Number.parseFloat(value))) {
      const amount = Number.parseFloat(value)
      const rate = fromToken === "PAS" ? exchangeRate : 1 / exchangeRate
      const calculated = amount * rate * (1 - fee)
      setToAmount(calculated.toFixed(6))
    } else {
      setToAmount("")
    }
  }

  const handleFlipTokens = () => {
    setIsFlipping(true)
    setTimeout(() => {
      setFromToken(toToken)
      setToToken(fromToken)
      setFromAmount(toAmount)
      setToAmount(fromAmount)
      setIsFlipping(false)
    }, 1000)
  }

  const handleSwap = async () => {
    if (!fromAmount || Number.parseFloat(fromAmount) <= 0) {
      toast({
        title: "Invalid Amount",
        description: "Please enter a valid amount to swap",
        variant: "destructive",
      })
      return
    }

    setIsSwapping(true)
    // Simulate swap transaction
    await new Promise((resolve) => setTimeout(resolve, 2500))
    setIsSwapping(false)

    toast({
      title: "Swap Successful!",
      description: `Swapped ${fromAmount} ${fromToken} for ${toAmount} ${toToken}`,
    })

    setFromAmount("")
    setToAmount("")
  }

  return (
    <Card className="p-6 bg-gradient-to-br from-primary/5 via-background to-secondary/5">
      <div className="flex items-center justify-between mb-6">
        <h2 className="font-display font-bold text-2xl">Swap Tokens</h2>
        <Button variant="ghost" size="icon" className="rounded-full">
          <Settings className="h-5 w-5" />
        </Button>
      </div>

      <div className="space-y-4">
        {/* From Token */}
        <div className="space-y-2">
          <label className="text-sm text-muted-foreground">From</label>
          <div className="relative">
            <div className="flex items-center gap-3 p-4 rounded-lg border-2 border-border bg-card">
              <div className="flex-1">
                <Input
                  type="number"
                  placeholder="0.0"
                  value={fromAmount}
                  onChange={(e) => handleFromAmountChange(e.target.value)}
                  className="border-0 bg-transparent text-2xl font-bold p-0 h-auto focus-visible:ring-0"
                />
                <p className="text-sm text-muted-foreground mt-1">Balance: 100.00 {fromToken}</p>
              </div>
              <div className="flex items-center gap-2 px-4 py-2 rounded-lg bg-muted">
                <div
                  className={`h-8 w-8 rounded-full flex items-center justify-center font-bold ${
                    fromToken === "PAS"
                      ? "bg-primary text-primary-foreground"
                      : "bg-secondary text-secondary-foreground"
                  } ${isFlipping ? "animate-coin-flip" : ""}`}
                >
                  {fromToken === "PAS" ? "P" : "U"}
                </div>
                <span className="font-bold">{fromToken}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Flip Button */}
        <div className="flex justify-center">
          <Button
            onClick={handleFlipTokens}
            disabled={isFlipping}
            variant="outline"
            size="icon"
            className="rounded-full h-12 w-12 bg-background border-2 hover:bg-muted"
          >
            <ArrowDownUp className={`h-5 w-5 ${isFlipping ? "animate-spin" : ""}`} />
          </Button>
        </div>

        {/* To Token */}
        <div className="space-y-2">
          <label className="text-sm text-muted-foreground">To</label>
          <div className="relative">
            <div className="flex items-center gap-3 p-4 rounded-lg border-2 border-border bg-card">
              <div className="flex-1">
                <Input
                  type="number"
                  placeholder="0.0"
                  value={toAmount}
                  readOnly
                  className="border-0 bg-transparent text-2xl font-bold p-0 h-auto focus-visible:ring-0"
                />
                <p className="text-sm text-muted-foreground mt-1">Balance: 50.00 {toToken}</p>
              </div>
              <div className="flex items-center gap-2 px-4 py-2 rounded-lg bg-muted">
                <div
                  className={`h-8 w-8 rounded-full flex items-center justify-center font-bold ${
                    toToken === "PAS" ? "bg-primary text-primary-foreground" : "bg-secondary text-secondary-foreground"
                  } ${isFlipping ? "animate-coin-flip" : ""}`}
                >
                  {toToken === "PAS" ? "P" : "U"}
                </div>
                <span className="font-bold">{toToken}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Swap Details */}
        {fromAmount && toAmount && (
          <div className="p-4 rounded-lg bg-muted/50 space-y-2">
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">Exchange Rate</span>
              <span className="font-medium">
                1 {fromToken} = {fromToken === "PAS" ? exchangeRate : (1 / exchangeRate).toFixed(4)} {toToken}
              </span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">Fee (0.3%)</span>
              <span className="font-medium">
                {(Number.parseFloat(fromAmount) * fee).toFixed(6)} {fromToken}
              </span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">Minimum Received</span>
              <span className="font-medium">
                {(Number.parseFloat(toAmount) * 0.99).toFixed(6)} {toToken}
              </span>
            </div>
          </div>
        )}

        {/* Swap Button */}
        <Button
          onClick={handleSwap}
          disabled={isSwapping || !fromAmount || Number.parseFloat(fromAmount) <= 0}
          className="w-full gap-2 text-lg py-6 bg-gradient-to-r from-primary to-secondary hover:opacity-90"
        >
          {isSwapping ? (
            <>
              <div className="h-5 w-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
              Swapping...
            </>
          ) : (
            <>
              <ArrowDownUp className="h-5 w-5" />
              Swap Tokens
            </>
          )}
        </Button>

        {/* Info */}
        <div className="flex items-start gap-2 p-3 rounded-lg bg-primary/10 border border-primary/20">
          <Info className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
          <p className="text-xs text-muted-foreground">
            Swaps are executed instantly on the Polkadot Asset Hub. Make sure you have enough PAS for gas fees.
          </p>
        </div>
      </div>
    </Card>
  )
}
