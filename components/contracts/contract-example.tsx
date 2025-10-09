"use client";

import { useState } from 'react'
import { useContractInteraction, useTokenUtils } from '@/hooks'
import { useBalanceOf, useTransfer, useTokenInfo } from '@/contracts-frontend'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { Coins, Send, Wallet } from 'lucide-react'

export function ContractExample() {
  const { address, isReady, canInteract, formatContractError } = useContractInteraction()
  const { formatBalance, parseAmount } = useTokenUtils()
  
  const [recipient, setRecipient] = useState('')
  const [amount, setAmount] = useState('')
  
  // Contract hooks
  const { data: balance, isLoading: balanceLoading, error: balanceError } = useBalanceOf(address)
  const { data: tokenInfo, isLoading: tokenInfoLoading } = useTokenInfo()
  const { write: transfer, isLoading: transferLoading, error: transferError } = useTransfer(
    recipient as `0x${string}`,
    amount
  )

  const handleTransfer = async () => {
    if (!canInteract || !recipient || !amount) return

    try {
      await transfer()
      // Reset form on success
      setRecipient('')
      setAmount('')
    } catch (error) {
      console.error('Transfer failed:', formatContractError(error))
    }
  }

  if (!isReady) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Wallet className="h-5 w-5" />
            Contract Example
          </CardTitle>
          <CardDescription>
            Please connect your wallet to interact with contracts
          </CardDescription>
        </CardHeader>
      </Card>
    )
  }

  return (
    <div className="space-y-6">
      {/* Token Information */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Coins className="h-5 w-5" />
            Token Information
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {tokenInfoLoading ? (
            <div>Loading token info...</div>
          ) : (
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label>Name</Label>
                <p className="text-sm text-muted-foreground">
                  {tokenInfo?.name?.data || 'N/A'}
                </p>
              </div>
              <div>
                <Label>Symbol</Label>
                <p className="text-sm text-muted-foreground">
                  {tokenInfo?.symbol?.data || 'N/A'}
                </p>
              </div>
              <div>
                <Label>Decimals</Label>
                <p className="text-sm text-muted-foreground">
                  {tokenInfo?.decimals?.data || 'N/A'}
                </p>
              </div>
              <div>
                <Label>Your Balance</Label>
                <p className="text-sm text-muted-foreground">
                  {balanceLoading ? 'Loading...' : formatBalance(balance)}
                </p>
              </div>
            </div>
          )}
          
          {balanceError && (
            <Alert variant="destructive">
              <AlertDescription>
                Error loading balance: {balanceError.message}
              </AlertDescription>
            </Alert>
          )}
        </CardContent>
      </Card>

      {/* Transfer Form */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Send className="h-5 w-5" />
            Transfer Tokens
          </CardTitle>
          <CardDescription>
            Transfer tokens to another address
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="recipient">Recipient Address</Label>
            <Input
              id="recipient"
              placeholder="0x..."
              value={recipient}
              onChange={(e) => setRecipient(e.target.value)}
            />
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="amount">Amount</Label>
            <Input
              id="amount"
              type="number"
              placeholder="100"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
            />
          </div>
          
          {transferError && (
            <Alert variant="destructive">
              <AlertDescription>
                Transfer failed: {formatContractError(transferError)}
              </AlertDescription>
            </Alert>
          )}
          
          <Button 
            onClick={handleTransfer}
            disabled={!canInteract || !recipient || !amount || transferLoading}
            className="w-full"
          >
            {transferLoading ? 'Transferring...' : 'Transfer Tokens'}
          </Button>
        </CardContent>
      </Card>

      {/* Wallet Information */}
      <Card>
        <CardHeader>
          <CardTitle>Wallet Information</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            <div>
              <Label>Address</Label>
              <p className="text-sm text-muted-foreground font-mono">
                {address}
              </p>
            </div>
            <div>
              <Label>Status</Label>
              <p className="text-sm text-muted-foreground">
                {canInteract ? 'Ready to interact' : 'Not ready'}
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
