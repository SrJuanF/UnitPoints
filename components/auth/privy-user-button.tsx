"use client";

import { useAuth } from "@/hooks";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Wallet, LogOut, User, Copy, ExternalLink, Check } from "lucide-react";
import { useState } from "react";
import { useRouter } from "next/navigation";

export function PrivyUserButton() {
  const router = useRouter();
  const { user, isAuthenticated, logout, privyUser } = useAuth();
  const [copied, setCopied] = useState(false);

  if (!isAuthenticated || !user) {
    return null;
  }

  const walletAddress = user.walletAddress || privyUser?.wallet?.address;
  const email = user.email || privyUser?.email?.address;
  const displayName = user.name || email?.split("@")[0] || "User";

  const shortAddress = walletAddress
    ? `${walletAddress.slice(0, 6)}...${walletAddress.slice(-4)}`
    : null;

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

  const handleLogout = async () => {
    await logout();
    router.push("/");
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="outline"
          className="gap-2 h-10 hover:bg-primary/10 hover:text-primary hover:border-primary/50 transition-all duration-200"
        >
          <Wallet className="h-4 w-4" />
          {shortAddress && (
            <span className="font-mono text-sm font-medium">
              {shortAddress}
            </span>
          )}
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-64">
        <DropdownMenuLabel className="font-normal">
          <div className="flex flex-col space-y-1">
            <p className="text-sm font-medium leading-none">{displayName}</p>
            {email && (
              <p className="text-xs leading-none text-muted-foreground">
                {email}
              </p>
            )}
          </div>
        </DropdownMenuLabel>
        <DropdownMenuSeparator />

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
                {shortAddress}
              </span>
            </DropdownMenuItem>
            <DropdownMenuItem
              onClick={() =>
                window.open(
                  `https://etherscan.io/address/${walletAddress}`,
                  "_blank"
                )
              }
              className="cursor-pointer"
            >
              <ExternalLink className="mr-2 h-4 w-4" />
              View on Explorer
            </DropdownMenuItem>
            <DropdownMenuSeparator />
          </>
        )}

        <DropdownMenuItem
          onClick={handleViewProfile}
          className="cursor-pointer"
        >
          <User className="mr-2 h-4 w-4" />
          Dashboard
        </DropdownMenuItem>

        <DropdownMenuSeparator />

        <DropdownMenuItem
          onClick={handleLogout}
          className="cursor-pointer text-red-600 focus:text-red-600"
        >
          <LogOut className="mr-2 h-4 w-4" />
          Sign Out
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

export function PrivyLoginButton() {
  const router = useRouter();

  return (
    <Button onClick={() => router.push("/auth/login")} className="gap-2">
      <Wallet className="h-4 w-4" />
      Sign In
    </Button>
  );
}
