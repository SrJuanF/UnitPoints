"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { useWallet } from "@/hooks";
import { shortenAddress } from "@/lib/web3-utils";
import { AuthModal } from "@/components/auth/auth-modal";
import { Dialog, DialogContent, DialogTrigger, DialogTitle } from "@/components/ui/dialog";
import { 
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Wallet, LogOut, Smartphone, Plus, ChevronDown } from "lucide-react";

export function ConnectWalletButton() {
  const { 
    address, 
    disconnect, 
    isConnected, 
    ready, 
    authenticated, 
    getWalletType, 
    user,
    wallets,
    activeWallet,
    switchWallet,
    createEmbeddedWallet
  } = useWallet();
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [isCreatingWallet, setIsCreatingWallet] = useState(false);

  // Show loading state while Privy is initializing
  if (!ready) {
    return (
      <Button disabled className="gap-2 bg-gradient-to-r from-orange-500 via-blue-500 to-yellow-500 text-white font-semibold shadow-lg opacity-75 cursor-not-allowed border-0">
        <Wallet className="h-4 w-4 animate-spin" />
        Loading Privy...
      </Button>
    );
  }

  // Handle wallet creation
  const handleCreateWallet = async () => {
    try {
      setIsCreatingWallet(true);
      await createEmbeddedWallet();
    } catch (error) {
      console.error("Failed to create wallet:", error);
    } finally {
      setIsCreatingWallet(false);
    }
  };

  // Handle wallet switching
  const handleSwitchWallet = async (walletAddress: string) => {
    try {
      await switchWallet(walletAddress);
    } catch (error) {
      console.error("Failed to switch wallet:", error);
    }
  };

  // If wallet is connected and user is authenticated
  if (isConnected && address && authenticated && user) {
    const walletType = getWalletType();
    const isEmbedded = walletType === 'embedded';
    
    // If user has multiple wallets, show dropdown
    if (wallets.length > 1) {
      return (
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button
              variant="outline"
              className="gap-2 bg-transparent hover:bg-muted"
            >
              <span className="flex items-center gap-1">
                {shortenAddress(address)}
                {isEmbedded && (
                  <Smartphone className="h-3 w-3 text-muted-foreground" />
                )}
              </span>
              <ChevronDown className="h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-56">
            <DropdownMenuLabel>Connected Wallets</DropdownMenuLabel>
            <DropdownMenuSeparator />
            {wallets.map((wallet) => {
              const isActive = wallet.address === activeWallet?.address;
              const walletIsEmbedded = wallet.walletClientType === "privy";
              
              return (
                <DropdownMenuItem
                  key={wallet.address}
                  onClick={() => !isActive && handleSwitchWallet(wallet.address)}
                  className={isActive ? "bg-muted" : ""}
                >
                  <div className="flex items-center justify-between w-full">
                    <span className="flex items-center gap-2">
                      {walletIsEmbedded ? (
                        <Smartphone className="h-4 w-4" />
                      ) : (
                        <Wallet className="h-4 w-4" />
                      )}
                      {shortenAddress(wallet.address)}
                    </span>
                    {isActive && (
                      <span className="text-xs text-muted-foreground">Active</span>
                    )}
                  </div>
                </DropdownMenuItem>
              );
            })}
            <DropdownMenuSeparator />
            <DropdownMenuItem
              onClick={handleCreateWallet}
              disabled={isCreatingWallet}
            >
              <Plus className="h-4 w-4 mr-2" />
              {isCreatingWallet ? "Creating..." : "Create New Wallet"}
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem
              onClick={disconnect}
              className="text-destructive focus:text-destructive"
            >
              <LogOut className="h-4 w-4 mr-2" />
              Disconnect All
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      );
    }

    // Single wallet connected
    return (
      <Button
        onClick={disconnect}
        variant="outline"
        className="gap-2 bg-transparent hover:bg-destructive hover:text-destructive-foreground"
      >
        <LogOut className="h-4 w-4" />
        <span className="flex items-center gap-1">
          {shortenAddress(address)}
          {isEmbedded && (
            <Smartphone className="h-3 w-3 text-muted-foreground" />
          )}
        </span>
      </Button>
    );
  }

  // If wallet is connected but user is not authenticated (should not happen much with Privy)
  if (isConnected && address && !authenticated) {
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

  // Default: not connected, show auth modal
  return (
    <Dialog open={isAuthModalOpen} onOpenChange={setIsAuthModalOpen}>
      <DialogTrigger asChild>
        <Button className="gap-2 bg-gradient-to-r from-orange-500 via-blue-500 to-yellow-500 hover:from-orange-600 hover:via-blue-600 hover:to-yellow-600 text-white font-semibold shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 border-0">
          <Wallet className="h-4 w-4" />
          Connect Wallet
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogTitle className="sr-only">Connect Wallet</DialogTitle>
        <AuthModal />
      </DialogContent>
    </Dialog>
  );
}
