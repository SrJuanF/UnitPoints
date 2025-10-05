"use client";

import { Button } from "@/components/ui/button";
import { useWallet } from "@/hooks";
import { useAuth } from "@/hooks";
import { shortenAddress } from "@/lib/web3-utils";
import { Wallet } from "lucide-react";

export function ConnectWalletButton() {
  const { address, connect, disconnect, isConnected } = useWallet();
  const { user, isAuthenticated } = useAuth();

  // If wallet is connected and user is authenticated
  if (isConnected && address && isAuthenticated && user) {
    return (
      <Button
        onClick={disconnect}
        variant="outline"
        className="gap-2 bg-transparent"
      >
        <Wallet className="h-4 w-4" />
        {shortenAddress(address)}
      </Button>
    );
  }

  // If wallet is connected but user is not authenticated (should not happen much)
  if (isConnected && address && !isAuthenticated) {
    return (
      <Button
        onClick={disconnect}
        variant="outline"
        className="gap-2 bg-transparent"
      >
        <Wallet className="h-4 w-4" />
        {shortenAddress(address)}
      </Button>
    );
  }

  // Default: not connected, show connect button
  return (
    <Button
      onClick={connect}
      className="gap-2 bg-primary hover:bg-primary/90 text-primary-foreground"
    >
      <Wallet className="h-4 w-4" />
      Connect Wallet
    </Button>
  );
}
