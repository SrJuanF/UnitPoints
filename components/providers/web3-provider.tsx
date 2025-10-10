"use client";
import type { ReactNode } from "react";
import { PrivyProvider } from "@privy-io/react-auth";
import { WagmiProvider } from "@privy-io/wagmi";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { config, passetHub } from "@/lib/network-config";
import { sepolia, hardhat } from "wagmi/chains";

export function Web3Provider({ children }: { children: ReactNode }) {
  const queryClient = new QueryClient();
  return (
    <PrivyProvider
      appId={process.env.NEXT_PUBLIC_PRIVY_APP_ID || "your-privy-app-id"}
      clientId={process.env.NEXT_PUBLIC_PRIVY_CLIENT_ID}
      config={{
        // Configure appearance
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
          //logo: 'https://your-domain.com/logo.png',
        },
        // Configure login methods - only email for now to avoid wallet conflicts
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
