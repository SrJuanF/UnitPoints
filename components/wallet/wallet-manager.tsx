"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useWallet } from "@/hooks";
import { shortenAddress } from "@/lib/web3-utils";
import { Wallet, Smartphone, Plus, Trash2, CheckCircle } from "lucide-react";

export function WalletManager() {
  const { 
    wallets, 
    activeWallet, 
    switchWallet, 
    createEmbeddedWallet, 
    authenticated,
    ready 
  } = useWallet();
  const [isCreatingWallet, setIsCreatingWallet] = useState(false);

  if (!ready || !authenticated) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Wallet Manager</CardTitle>
          <CardDescription>Please connect to manage your wallets</CardDescription>
        </CardHeader>
      </Card>
    );
  }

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

  const handleSwitchWallet = async (walletAddress: string) => {
    try {
      await switchWallet(walletAddress);
    } catch (error) {
      console.error("Failed to switch wallet:", error);
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Wallet className="h-5 w-5" />
          Wallet Manager
        </CardTitle>
        <CardDescription>
          Manage your connected wallets and create new embedded wallets
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Connected Wallets */}
        <div className="space-y-2">
          <h3 className="text-sm font-medium">Connected Wallets ({wallets.length})</h3>
          {wallets.length === 0 ? (
            <p className="text-sm text-muted-foreground">No wallets connected</p>
          ) : (
            <div className="space-y-2">
              {wallets.map((wallet) => {
                const isActive = wallet.address === activeWallet?.address;
                const isEmbedded = wallet.walletClientType === "privy";
                
                return (
                  <div
                    key={wallet.address}
                    className={`flex items-center justify-between p-3 rounded-lg border ${
                      isActive ? "border-primary bg-primary/5" : "border-border"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      {isEmbedded ? (
                        <Smartphone className="h-4 w-4 text-blue-500" />
                      ) : (
                        <Wallet className="h-4 w-4 text-green-500" />
                      )}
                      <div>
                        <p className="text-sm font-medium">
                          {shortenAddress(wallet.address)}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {isEmbedded ? "Embedded Wallet" : "External Wallet"}
                        </p>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-2">
                      {isActive && (
                        <div className="flex items-center gap-1 text-xs text-primary">
                          <CheckCircle className="h-3 w-3" />
                          Active
                        </div>
                      )}
                      {!isActive && (
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => handleSwitchWallet(wallet.address)}
                        >
                          Switch
                        </Button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Create New Wallet */}
        <div className="pt-4 border-t">
          <Button
            onClick={handleCreateWallet}
            disabled={isCreatingWallet}
            className="w-full gap-2"
            variant="outline"
          >
            <Plus className="h-4 w-4" />
            {isCreatingWallet ? "Creating Wallet..." : "Create New Embedded Wallet"}
          </Button>
          <p className="text-xs text-muted-foreground mt-2 text-center">
            Embedded wallets are managed by Privy and don't require browser extensions
          </p>
        </div>
      </CardContent>
    </Card>
  );
}