"use client";

import { Button } from "@/components/ui/button";
import { AlertTriangle, Loader2 } from "lucide-react";
import { useAccount, useSwitchChain } from "wagmi";
import { passetHub } from "@/lib/network-config";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

export function SwitchNetworkButton() {
  const { chain } = useAccount();
  const { chains, switchChain, isPending } = useSwitchChain();

  // Check if we're on the wrong network
  const isWrongNetwork = chain?.id !== passetHub.id;

  if (!isWrongNetwork) {
    return null;
  }

  return (
    <Alert variant="destructive" className="mb-6">
      <AlertTriangle className="h-4 w-4" />
      <AlertTitle>Wrong Network Detected</AlertTitle>
      <AlertDescription className="flex items-center justify-between">
        <span>
          You're on <strong>{chain?.name || "Unknown Network"}</strong>. Please
          switch to <strong>Passet Hub Testnet</strong> to continue.
        </span>
        <Button
          onClick={() => switchChain({ chainId: passetHub.id })}
          disabled={isPending}
          variant="outline"
          size="sm"
          className="ml-4"
        >
          {isPending ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Switching...
            </>
          ) : (
            "Switch Network"
          )}
        </Button>
      </AlertDescription>
    </Alert>
  );
}

export function NetworkInfo() {
  const { chain } = useAccount();

  return (
    <div className="text-xs text-muted-foreground">
      {chain ? (
        <span
          className={
            chain.id === passetHub.id ? "text-green-600" : "text-red-600"
          }
        >
          {chain.id === passetHub.id ? "✓" : "⚠"} {chain.name}
        </span>
      ) : (
        <span>Not connected</span>
      )}
    </div>
  );
}
