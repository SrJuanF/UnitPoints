"use client";
import type { ReactNode } from "react";
import { PrivyProvider } from "@privy-io/react-auth";
import { WagmiProvider } from "@privy-io/wagmi";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { config, passetHub } from "@/lib/network-config";
import { sepolia, hardhat } from "wagmi/chains";

export function Web3Provider({ children }: { children: ReactNode }) {
  const queryClient = new QueryClient();

  const privyAppId = process.env.NEXT_PUBLIC_PRIVY_APP_ID;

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
  return (
    <PrivyProvider
      appId={privyAppId}
      clientId={process.env.NEXT_PUBLIC_PRIVY_CLIENT_ID}
      config={{
        appearance: {
          walletChainType: "ethereum-only",
          theme: "light",
          accentColor: "#676FFF",
          showWalletLoginFirst: false,
          walletList: [
            "detected_ethereum_wallets",
            "metamask",
            "rainbow",
            "wallet_connect",
          ],
        },
        loginMethods: ["email", "wallet"],
        embeddedWallets: {
          ethereum: {
            createOnLogin: "users-without-wallets",
          },
          showWalletUIs: true,
        },
        defaultChain: passetHub,
        supportedChains: [passetHub, sepolia, hardhat],
      }}
    >
      <QueryClientProvider client={queryClient}>
        <WagmiProvider config={config}>{children}</WagmiProvider>
      </QueryClientProvider>
    </PrivyProvider>
  );
}
