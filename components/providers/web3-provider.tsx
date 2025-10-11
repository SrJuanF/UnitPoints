"use client";
import type { ReactNode } from "react";
import { useEffect } from "react";
import { PrivyProvider } from "@privy-io/react-auth";
import { WagmiProvider } from "@privy-io/wagmi";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { config, passetHub } from "@/lib/network-config";
import { sepolia, hardhat } from "wagmi/chains";
import { suppressPrivyWarnings } from "@/lib/suppress-privy-warnings";

export function Web3Provider({ children }: { children: ReactNode }) {
  const queryClient = new QueryClient();

  const privyAppId = process.env.NEXT_PUBLIC_PRIVY_APP_ID;

  // Suppress Privy's known console warnings
  useEffect(() => {
    suppressPrivyWarnings();
  }, []);

  // If no valid Privy app ID, render without Privy
  if (!privyAppId || privyAppId === "your-privy-app-id") {
    console.warn(
      "NEXT_PUBLIC_PRIVY_APP_ID is not set. Privy features will be disabled."
    );
    return (
      <QueryClientProvider client={queryClient}>
        <WagmiProvider config={config}>{children}</WagmiProvider>
      </QueryClientProvider>
    );
  }

  // Render PrivyProvider on both server and client
  // Privy handles SSR internally, hydration warnings are suppressed in layout
  const privyConfig = {
    appearance: {
      theme: "light" as const,
      accentColor: "#676FFF" as `#${string}`,
      logo: undefined, // Disable logo to avoid rendering issues
    },
    loginMethods: ["email", "wallet"] as ("email" | "wallet")[],
    defaultChain: passetHub,
    supportedChains: [passetHub, sepolia, hardhat],
  };

  return (
    <div suppressHydrationWarning>
      <PrivyProvider appId={privyAppId} config={privyConfig}>
        <QueryClientProvider client={queryClient}>
          <WagmiProvider config={config}>{children}</WagmiProvider>
        </QueryClientProvider>
      </PrivyProvider>
    </div>
  );
}
