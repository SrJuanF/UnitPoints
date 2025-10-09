"use client";

import { usePrivy } from "@privy-io/react-auth";
import { useAccount, useChainId } from "wagmi";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export function PrivyTest() {
  const { ready, authenticated, user, login, logout } = usePrivy();
  const { address: wagmiAddress, isConnected: wagmiConnected } = useAccount();
  const chainId = useChainId();

  if (!ready) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Privy Status</CardTitle>
        </CardHeader>
        <CardContent>
          <p>Loading Privy...</p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Privy Status</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div>
          <p><strong>Ready:</strong> {ready ? "Yes" : "No"}</p>
          <p><strong>Authenticated:</strong> {authenticated ? "Yes" : "No"}</p>
          <p><strong>User:</strong> {user ? "Logged in" : "Not logged in"}</p>
        </div>
        
        <div>
          <h3 className="font-semibold">Wagmi Status:</h3>
          <p><strong>Connected:</strong> {wagmiConnected ? "Yes" : "No"}</p>
          <p><strong>Address:</strong> {wagmiAddress || "No address"}</p>
          <p><strong>Chain ID:</strong> {chainId || "No chain"}</p>
        </div>
        
        {user && (
          <div>
            <h3 className="font-semibold">Privy User Info:</h3>
            <p><strong>User ID:</strong> {user.id}</p>
            <p><strong>Email:</strong> {user.email?.address || "No email"}</p>
            <p><strong>Wallet:</strong> {user.wallet?.address || "No wallet"}</p>
          </div>
        )}

        <div className="flex gap-2">
          {!authenticated ? (
            <Button onClick={login}>
              Login with Privy
            </Button>
          ) : (
            <Button onClick={logout} variant="outline">
              Logout
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
