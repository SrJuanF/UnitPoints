"use client";

import { Button } from "@/components/ui/button";
import { usePrivy, useWallets } from '@privy-io/react-auth';
import { useLogin } from '@privy-io/react-auth';
import { useAccount, useDisconnect, useSwitchChain } from 'wagmi';
import { shortenAddress } from "@/lib/web3-utils";
import { Wallet, LogOut, ChevronDown, Network, Copy, ExternalLink, Check, User } from "lucide-react";
import { Badge } from '@/components/ui/badge';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useState } from "react";
import { useRouter } from "next/navigation";

export function ConnectWalletButton() {
  // State for copy functionality
  const [copied, setCopied] = useState(false);
  const router = useRouter();
  
  // Privy hooks
  const {wallets, ready: walletsReady} = useWallets();
  const { ready, user, authenticated, logout } = usePrivy();

  const { login } = useLogin({
    onComplete: (loginData: any) => {
      console.log('👤 LinkedAccounts:', loginData?.linkedAccounts?.length);
      
      // Verificar si hay una wallet conectada recientemente (últimos 3 minutos)
      const hasRecentWalletConnection = loginData?.linkedAccounts?.some((account: any) => {
        if (account.type === "wallet" && account.verifiedAt) {
          const verifiedTime = new Date(account.verifiedAt);
          const currentTime = new Date();
          const timeDifferenceInMinutes = (currentTime.getTime() - verifiedTime.getTime()) / (1000 * 60);
          
          console.log('🔍 Wallet verification check:', {
            type: account.type,
            verifiedAt: account.verifiedAt,
            timeDifferenceInMinutes: timeDifferenceInMinutes.toFixed(2),
            isRecent: timeDifferenceInMinutes <= 3
          });
          
          return timeDifferenceInMinutes <= 3;
        }
        return false;
      });
      
      if (hasRecentWalletConnection) {
        console.log('✅ Wallet conectada recientemente detectada!');
        // Aquí puedes agregar la lógica adicional que necesites cuando se detecte una conexión reciente
      } else {
        console.log('⏰ No se detectó creacion de wallet reciente (últimos 3 minutos)');
      }
    },
    onError: (error: any) => {
      console.error('❌ Login failed:', error);
      // Show error message
    },
  });

  // WAGMI hooks
  const { isConnected, chain } = useAccount();
  const { disconnect } = useDisconnect();
  const { chains, error: switchNetworkError, switchChain } = useSwitchChain();

  // Get wallet address from Privy wallets
  const walletAddress = wallets && wallets.length > 0 ? wallets[0].address : null;

  // Handler functions for new functionality
  const handleCopyAddress = async () => {
    if (walletAddress) {
      await navigator.clipboard.writeText(walletAddress);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleViewProfile = () => {
    router.push("/dashboard");
  };

  // Función para desconectar tanto Wagmi como Privy
  const handleDisconnect = async () => {
    try {
      // Desconectar Wagmi primero
      disconnect();
      // Luego desconectar Privy
      await logout();
    } catch (error) {
      console.error('Error during disconnect:', error);
    }
  };

  // Show loading state while Privy is initializing
  if (!ready) {
    return (
      <Button disabled className="gap-2 bg-gradient-to-r from-orange-500 via-blue-500 to-yellow-500 text-white font-semibold shadow-lg opacity-75 cursor-not-allowed border-0">
        <Wallet className="h-4 w-4 animate-spin" />
        Loading Auth...
      </Button>
    );
  }

  // If wallet is connected and user is authenticated
  if (wallets && wallets.length > 0 && walletAddress && authenticated && user) {
    return (
      <div className="flex items-center gap-3">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button
              className="gap-2 bg-gradient-to-r from-orange-500 via-blue-500 to-yellow-500 hover:from-orange-600 hover:via-blue-600 hover:to-yellow-600 text-white font-semibold shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 border-0"
            >
              <Wallet className="h-4 w-4" />
              <span className="flex items-center gap-1">
                {shortenAddress(walletAddress)}
              </span>
              <ChevronDown className="h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-100 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 shadow-xl z-60">
            {/* Network Section */}
            <DropdownMenuLabel className="flex items-center justify-between text-sm font-semibold text-slate-700 dark:text-slate-300">
              <div className="flex items-center gap-2">
                <Network className="h-4 w-4" />
                Network
              </div>
              {chain && (
                <Badge variant="secondary" className="font-mono text-xs ml-4">
                  {chain.name}
                </Badge>
              )}
            </DropdownMenuLabel>
            <div className="px-2 pb-2">
              <div className="flex flex-wrap gap-1">
                {chains.map((x) => (
                  <Button
                    disabled={!switchChain || x.id === chain?.id}
                    key={x.id}
                    onClick={() => switchChain?.({chainId: x.id})}
                    variant={x.id === chain?.id ? "default" : "outline"}
                    size="sm"
                    className={`text-xs px-2 py-1 h-7 transition-all duration-200 ${
                      x.id === chain?.id 
                        ? "bg-gradient-to-r from-orange-500 via-blue-500 to-yellow-500 text-white shadow-md" 
                        : "hover:bg-slate-100 dark:hover:bg-slate-800"
                    }`}
                  >
                    {x.name}
                  </Button>
                ))}
              </div>
            </div>
            
            {/* Error Section */}
            {switchNetworkError && (
              <div className="px-2 py-1">
                <div className="text-red-500 text-xs bg-red-50 dark:bg-red-950/20 p-2 rounded border border-red-200 dark:border-red-800">
                  Error: {switchNetworkError.message}
                </div>
              </div>
            )}

            
            {/* Copy Address and View on Explorer Section */}
            {walletAddress && (
              <>
                <DropdownMenuItem
                  onClick={handleCopyAddress}
                  className="cursor-pointer"
                >
                  {copied ? (
                    <Check className="mr-2 h-4 w-4 text-green-500" />
                  ) : (
                    <Copy className="mr-2 h-4 w-4" />
                  )}
                  <span className="flex-1">
                    {copied ? "Copied!" : "Copy Address"}
                  </span>
                  <span className="text-xs text-muted-foreground">
                    {shortenAddress(walletAddress)}
                  </span>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
              </>
            )}

            {/* Dashboard Section */}
            <DropdownMenuItem
              onClick={handleViewProfile}
              className="cursor-pointer"
            >
              <User className="mr-2 h-4 w-4" />
              Dashboard
            </DropdownMenuItem>
            
            <DropdownMenuSeparator className="bg-slate-200 dark:bg-slate-700" />
            
            {/* Disconnect Section */}
            <DropdownMenuItem
              onClick={handleDisconnect}
              className="text-destructive focus:text-destructive hover:bg-red-50 dark:hover:bg-red-950/20 transition-colors duration-200"
            >
              <LogOut className="h-4 w-4 mr-2" />
              Disconnect Wallet
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    );
  }

  // If wallet is connected but user is not authenticated (should not happen much with Privy)
  if (wallets && wallets.length > 0 && walletAddress && !authenticated) {
    return (
      <Button
        onClick={handleDisconnect}
        variant="outline"
        className="gap-2 bg-transparent"
      >
        <Wallet className="h-4 w-4" />
        {shortenAddress(walletAddress)}
      </Button>
    );
  }

  // Default: not connected, show connect button
  return (
    <Button 
      onClick={login}
      className="gap-2 bg-gradient-to-r from-orange-500 via-blue-500 to-yellow-500 hover:from-orange-600 hover:via-blue-600 hover:to-yellow-600 text-white font-semibold shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 border-0"
    >
      <Wallet className="h-4 w-4" />
      Connect Wallet
    </Button>
  );
}
