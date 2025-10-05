// Enhanced wallet hook with MetaMask integration
"use client";

import { useState, useCallback, useEffect } from "react";
import { ethers } from "ethers";

declare global {
  interface Window {
    ethereum?: any;
  }
}

interface WalletState {
  provider: ethers.BrowserProvider | null;
  signer: ethers.JsonRpcSigner | null;
  address: string | null;
  chainId: number | null;
  isConnected: boolean;
  isConnecting: boolean;
}

export function useWallet() {
  const [wallet, setWallet] = useState<WalletState>({
    provider: null,
    signer: null,
    address: null,
    chainId: null,
    isConnected: false,
    isConnecting: false,
  });

  const [error, setError] = useState<string | null>(null);

  // Check if MetaMask is installed
  const isMetaMaskInstalled = useCallback(() => {
    return (
      typeof window !== "undefined" && typeof window.ethereum !== "undefined"
    );
  }, []);

  // Connect to MetaMask
  const connect = useCallback(async () => {
    if (!isMetaMaskInstalled()) {
      setError("MetaMask is not installed");
      return null;
    }

    setWallet((prev) => ({ ...prev, isConnecting: true }));
    setError(null);

    try {
      // Request account access
      await window.ethereum.request({
        method: "eth_requestAccounts",
      });

      // Create provider and signer
      const provider = new ethers.BrowserProvider(window.ethereum);
      const signer = await provider.getSigner();
      const address = await signer.getAddress();
      const network = await provider.getNetwork();

      const newWalletState = {
        provider,
        signer,
        address,
        chainId: Number(network.chainId),
        isConnected: true,
        isConnecting: false,
      };

      setWallet(newWalletState);
      return newWalletState;
    } catch (err: any) {
      const errorMessage = err.message || "Failed to connect wallet";
      setError(errorMessage);
      setWallet((prev) => ({ ...prev, isConnecting: false }));
      throw new Error(errorMessage);
    }
  }, [isMetaMaskInstalled]);

  // Disconnect wallet
  const disconnect = useCallback(() => {
    setWallet({
      provider: null,
      signer: null,
      address: null,
      chainId: null,
      isConnected: false,
      isConnecting: false,
    });
    setError(null);
  }, []);

  // Sign message for authentication
  const signMessage = useCallback(
    async (message: string) => {
      if (!wallet.signer) {
        throw new Error("Wallet not connected");
      }

      try {
        const signature = await wallet.signer.signMessage(message);
        return signature;
      } catch (err: any) {
        const errorMessage = err.message || "Failed to sign message";
        setError(errorMessage);
        throw new Error(errorMessage);
      }
    },
    [wallet.signer]
  );

  // Switch to specific network
  const switchNetwork = useCallback(async (chainId: number) => {
    if (!window.ethereum) throw new Error("MetaMask not available");

    try {
      await window.ethereum.request({
        method: "wallet_switchEthereumChain",
        params: [{ chainId: `0x${chainId.toString(16)}` }],
      });
    } catch (err: any) {
      // If network doesn't exist, add it
      if (err.code === 4902) {
        // Add network logic for different environments
        if (chainId === 31337) {
          // Local development network (Hardhat)
          await window.ethereum.request({
            method: "wallet_addEthereumChain",
            params: [
              {
                chainId: "0x7A69",
                chainName: "Localhost",
                rpcUrls: ["http://127.0.0.1:8545"],
                nativeCurrency: {
                  name: "ETH",
                  symbol: "ETH",
                  decimals: 18,
                },
              },
            ],
          });
        } else if (chainId === 420420422) {
          // Paseo Asset Hub TestNet
          await window.ethereum.request({
            method: "wallet_addEthereumChain",
            params: [
              {
                chainId: "0x191A4BA6",
                chainName: "Paseo Asset Hub TestNet",
                rpcUrls: ["https://paseo-asset-hub-rpc.polkadot.io"],
                nativeCurrency: {
                  name: "DOT",
                  symbol: "DOT",
                  decimals: 18,
                },
                blockExplorerUrls: [
                  "https://blockscout-passet-hub.parity-testnet.parity.io",
                ],
              },
            ],
          });
        }
      } else {
        throw err;
      }
    }
  }, []);

  // Auto-connect on page load if previously connected
  useEffect(() => {
    const autoConnect = async () => {
      if (!isMetaMaskInstalled()) return;

      try {
        const accounts = await window.ethereum.request({
          method: "eth_accounts",
        });

        if (accounts.length > 0) {
          await connect();
        }
      } catch (err) {
        console.error("Auto-connect failed:", err);
      }
    };

    autoConnect();
  }, [connect, isMetaMaskInstalled]);

  // Listen for account/network changes
  useEffect(() => {
    if (!window.ethereum) return;

    const handleAccountsChanged = (accounts: string[]) => {
      if (accounts.length === 0) {
        disconnect();
      } else {
        connect();
      }
    };

    const handleChainChanged = () => {
      // Reload page on network change for simplicity
      window.location.reload();
    };

    window.ethereum.on("accountsChanged", handleAccountsChanged);
    window.ethereum.on("chainChanged", handleChainChanged);

    return () => {
      if (window.ethereum.removeListener) {
        window.ethereum.removeListener(
          "accountsChanged",
          handleAccountsChanged
        );
        window.ethereum.removeListener("chainChanged", handleChainChanged);
      }
    };
  }, [connect, disconnect]);

  return {
    ...wallet,
    error,
    isMetaMaskInstalled: isMetaMaskInstalled(),
    connect,
    disconnect,
    switchNetwork,
    signMessage,
  };
}
