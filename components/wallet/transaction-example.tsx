"use client";

import { useState } from 'react';
import { useWallet } from '@/hooks';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Send, Smartphone, ExternalLink } from 'lucide-react';

export function TransactionExample() {
  const { 
    isConnected, 
    address, 
    sendTransaction, 
    hasEmbeddedWallet, 
    getWalletType,
    ready 
  } = useWallet();
  
  const [toAddress, setToAddress] = useState('');
  const [amount, setAmount] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [txHash, setTxHash] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleSendTransaction = async () => {
    if (!toAddress || !amount) {
      setError('Please fill in all fields');
      return;
    }

    setIsLoading(true);
    setError(null);
    setTxHash(null);

    try {
      const result = await sendTransaction({
        to: toAddress,
        value: amount, // Amount in wei
      });
      
      setTxHash(result.hash);
    } catch (err: any) {
      setError(err.message || 'Transaction failed');
    } finally {
      setIsLoading(false);
    }
  };

  if (!ready) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Transaction Example</CardTitle>
          <CardDescription>Loading wallet...</CardDescription>
        </CardHeader>
      </Card>
    );
  }

  if (!isConnected) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Transaction Example</CardTitle>
          <CardDescription>Connect your wallet to send transactions</CardDescription>
        </CardHeader>
      </Card>
    );
  }

  const walletType = getWalletType();
  const isEmbedded = hasEmbeddedWallet();

  return (
    <Card className="w-full max-w-md">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Send className="h-5 w-5" />
          Send Transaction
        </CardTitle>
        <CardDescription>
          {isEmbedded ? (
            <span className="flex items-center gap-1 text-green-600">
              <Smartphone className="h-4 w-4" />
              Using Embedded Wallet
            </span>
          ) : (
            <span className="flex items-center gap-1 text-blue-600">
              <ExternalLink className="h-4 w-4" />
              Using External Wallet
            </span>
          )}
        </CardDescription>
      </CardHeader>
      
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="to">To Address</Label>
          <Input
            id="to"
            placeholder="0x..."
            value={toAddress}
            onChange={(e) => setToAddress(e.target.value)}
          />
        </div>
        
        <div className="space-y-2">
          <Label htmlFor="amount">Amount (in wei)</Label>
          <Input
            id="amount"
            type="number"
            placeholder="1000000000000000000"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
          />
          <p className="text-xs text-muted-foreground">
            1 ETH = 1000000000000000000 wei
          </p>
        </div>
        
        {error && (
          <div className="text-sm text-destructive bg-destructive/10 p-3 rounded-md">
            {error}
          </div>
        )}
        
        {txHash && (
          <div className="text-sm text-green-600 bg-green-50 p-3 rounded-md">
            <p className="font-medium">Transaction sent!</p>
            <p className="text-xs">Hash: {txHash}</p>
          </div>
        )}
        
        <Button 
          onClick={handleSendTransaction} 
          disabled={isLoading || !toAddress || !amount}
          className="w-full gap-2"
        >
          {isLoading ? (
            'Sending...'
          ) : (
            <>
              <Send className="h-4 w-4" />
              Send Transaction
            </>
          )}
        </Button>
        
        <div className="text-xs text-muted-foreground space-y-1">
          <p>Wallet Type: {walletType}</p>
          <p>Address: {address}</p>
        </div>
      </CardContent>
    </Card>
  );
}
