"use client";

import { useAuth } from "@/hooks/core/use-auth";
import { useAccount } from "wagmi";
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function AuthDebugPage() {
  const auth = useAuth();
  const { address, isConnected } = useAccount();
  const [localStorageData, setLocalStorageData] = useState<
    Record<string, string>
  >({});

  useEffect(() => {
    // Leer localStorage
    if (typeof window !== "undefined") {
      const data: Record<string, string> = {};
      Object.keys(localStorage).forEach((key) => {
        if (key.startsWith("unitpoints_")) {
          data[key] = localStorage.getItem(key) || "";
        }
      });
      setLocalStorageData(data);
    }
  }, [address, auth.user?.role]);

  const clearCache = () => {
    if (typeof window !== "undefined") {
      Object.keys(localStorage).forEach((key) => {
        if (key.startsWith("unitpoints_")) {
          localStorage.removeItem(key);
        }
      });
      window.location.reload();
    }
  };

  return (
    <div className="container mx-auto p-8 space-y-6">
      <h1 className="text-3xl font-bold">🐛 Auth Debug Panel</h1>

      <Card>
        <CardHeader>
          <CardTitle>Wallet Status</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2 font-mono text-sm">
          <div>
            <strong>Connected:</strong> {isConnected ? "✅ Yes" : "❌ No"}
          </div>
          <div>
            <strong>Address (wagmi):</strong> {address || "❌ Not connected"}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Auth Status</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2 font-mono text-sm">
          <div>
            <strong>Authenticated:</strong>{" "}
            {auth.isAuthenticated ? "✅ Yes" : "❌ No"}
          </div>
          <div>
            <strong>Ready:</strong> {auth.ready ? "✅ Yes" : "❌ No"}
          </div>
          <div>
            <strong>User ID:</strong> {auth.user?.id || "❌ No user"}
          </div>
          <div>
            <strong>Wallet Address (auth):</strong>{" "}
            {auth.user?.walletAddress || "❌ No wallet"}
          </div>
          <div className="text-lg">
            <strong>Role:</strong>
            <span
              className={
                auth.user?.role === "company"
                  ? "text-green-600"
                  : "text-blue-600"
              }
            >
              {" "}
              {auth.user?.role
                ? `🎯 ${auth.user.role.toUpperCase()}`
                : "❌ No role"}
            </span>
          </div>
          <div>
            <strong>Checking Company Role:</strong>{" "}
            {auth.isCheckingCompanyRole ? "⏳ Loading..." : "✅ Done"}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>LocalStorage Cache</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2 font-mono text-sm">
          {Object.keys(localStorageData).length === 0 ? (
            <div className="text-gray-500">No cache found</div>
          ) : (
            Object.entries(localStorageData).map(([key, value]) => (
              <div key={key} className="bg-gray-100 p-2 rounded">
                <div className="font-bold text-xs text-gray-600">{key}</div>
                <div className="text-sm">{value}</div>
              </div>
            ))
          )}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Actions</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <Button
            onClick={() => window.location.reload()}
            variant="outline"
            className="w-full"
          >
            🔄 Reload Page
          </Button>

          <Button onClick={clearCache} variant="destructive" className="w-full">
            🗑️ Clear All Cache & Reload
          </Button>

          <Button
            onClick={() => {
              console.table(localStorageData);
              console.log("Auth Object:", auth);
              console.log("Wallet:", { address, isConnected });
            }}
            variant="secondary"
            className="w-full"
          >
            📋 Log to Console
          </Button>

          <Button
            onClick={() => auth.refetchCompanyStatus?.()}
            variant="secondary"
            className="w-full"
          >
            🔄 Force Refetch Company Status
          </Button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Expected Behavior</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2 text-sm">
          <div>
            ✅ <strong>First Login:</strong> Wallet connects → Blockchain
            verifies → Role saved to localStorage
          </div>
          <div>
            ✅ <strong>Page Reload:</strong> Cache loads → Role appears
            instantly → Blockchain verifies in background
          </div>
          <div>
            ✅ <strong>After Activity Creation:</strong> Role persists after F5
          </div>
          <div>
            ❌ <strong>If wallet disconnects:</strong> Should use cached address
            & role
          </div>
          <div>
            🔧 <strong>If role wrong:</strong> Clear cache button forces fresh
            check
          </div>
        </CardContent>
      </Card>

      <Card className="bg-yellow-50">
        <CardHeader>
          <CardTitle>Troubleshooting</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2 text-sm">
          <div>
            <strong>Problem:</strong> Role changes to "user" after reload
          </div>
          <div>
            <strong>Check:</strong>
            <ol className="list-decimal list-inside ml-4 space-y-1">
              <li>
                Is "Address (wagmi)" showing your wallet? If not, wallet
                disconnected
              </li>
              <li>
                Is localStorage showing your address and role? If not, cache
                failed
              </li>
              <li>Open browser console - look for 💾 and ✅ logs</li>
              <li>Try "Clear All Cache & Reload" button</li>
            </ol>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
