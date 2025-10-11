"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/hooks";
import { Navbar } from "@/components/navbar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Address } from "viem";
import { useAccount } from "wagmi";
import { CONTRACT_ADDRESSES } from "@/hooks/contracts-frontend/addresses";
import * as UserManager from "@/hooks/contracts-frontend/scripts/userManager";
import * as UPT from "@/hooks/contracts-frontend/scripts/unitPointsTokens";

export default function DashboardPage() {
  const router = useRouter();
  const { user, isAuthenticated } = useAuth();
  const { address } = useAccount();
  const [registering, setRegistering] = useState(false);

  const zero: Address = "0x0000000000000000000000000000000000000000";
  const wallet: Address = (address || user?.walletAddress || zero) as Address;

  // On-chain reads via scripts
  const reg = UserManager.isUserRegistered(
    CONTRACT_ADDRESSES.userManager,
    wallet
  );
  const bal = UPT.balanceOf(CONTRACT_ADDRESSES.unitPointsTokens, wallet);

  useEffect(() => {
    if (!isAuthenticated) {
      router.push("/auth/login");
    }
  }, [isAuthenticated, user, router]);

  if (!isAuthenticated) {
    return null;
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5">
      <Navbar />
      <div className="container px-4 py-20 mx-auto animate-fade-in max-w-4xl">
        <h1 className="font-display text-4xl font-bold mb-8">Dashboard</h1>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card className="glass-surface border-primary/20">
            <CardHeader>
              <CardTitle>Registration</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <div className="text-sm text-muted-foreground">Wallet</div>
                <div className="font-mono break-all text-sm">{wallet}</div>
              </div>
              <div>
                <div className="text-sm text-muted-foreground">Status</div>
                <div className="font-semibold">
                  {reg.isLoading
                    ? "Checking..."
                    : reg.data
                    ? "Registered"
                    : "Not registered"}
                </div>
              </div>
              {!reg.data && (
                <Button
                  disabled={registering}
                  onClick={async () => {
                    try {
                      setRegistering(true);
                      await UserManager.registerUser(
                        CONTRACT_ADDRESSES.userManager
                      );
                      await reg.refetch?.();
                    } finally {
                      setRegistering(false);
                    }
                  }}
                >
                  {registering ? "Registering..." : "Register on-chain"}
                </Button>
              )}
            </CardContent>
          </Card>

          <Card className="glass-surface border-primary/20">
            <CardHeader>
              <CardTitle>UnitPoints Token</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <div className="text-sm text-muted-foreground">Contract</div>
              <div className="font-mono break-all text-sm">
                {CONTRACT_ADDRESSES.unitPointsTokens}
              </div>
              <div className="mt-4 text-sm text-muted-foreground">
                Your Balance
              </div>
              <div className="text-2xl font-bold">
                {bal.isLoading
                  ? "Loading..."
                  : bal.data
                  ? bal.data.toString()
                  : "0"}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </main>
  );
}
