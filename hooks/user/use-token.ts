"use client";

import { useState, useEffect, useCallback } from "react";
import { ethers } from "ethers";
import { useWallet } from "../core/use-wallet";
import UnitPointsTokenABI from "@/contracts/UnitPointsToken.json";
import { CONTRACT_ADDRESSES } from "@/lib/constants";

export function useToken() {
  const { provider, signer, address } = useWallet();
  const [balance, setBalance] = useState<string>("0");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const getContract = useCallback(
    (signerOrProvider?: ethers.Signer | ethers.Provider) => {
      const tokenAddress = CONTRACT_ADDRESSES.UPT_TOKEN;

      // Validate the contract address format
      if (
        !tokenAddress ||
        tokenAddress === "0x0000000000000000000000000000000000000000" ||
        !ethers.isAddress(tokenAddress)
      ) {
        throw new Error(`Invalid token contract address: ${tokenAddress}`);
      }

      const contractProvider = signerOrProvider || signer || provider;
      if (!contractProvider) {
        throw new Error("No provider or signer available");
      }

      return new ethers.Contract(
        tokenAddress,
        UnitPointsTokenABI.abi,
        contractProvider
      );
    },
    [signer, provider]
  );

  const fetchBalance = useCallback(async () => {
    if (!address) return;

    const contract = getContract();
    if (!contract) return;

    try {
      setLoading(true);
      setError(null);

      const bal = await contract.balanceOf(address);
      const formatted = ethers.formatEther(bal);
      setBalance(formatted);
      console.log("[v0] Token balance:", formatted);
    } catch (err: any) {
      const errorMessage =
        err.reason || err.message || "Failed to fetch balance";
      setError(errorMessage);
      console.error("[v0] Error fetching balance:", err);
    } finally {
      setLoading(false);
    }
  }, [address, getContract]);

  const transfer = useCallback(
    async (to: string, amount: string) => {
      const contract = getContract(signer!);
      if (!contract) throw new Error("Contract not available");

      setLoading(true);
      setError(null);

      try {
        const amountWei = ethers.parseEther(amount);

        // Estimate gas
        const gasEstimate = await contract.transfer.estimateGas(to, amountWei);
        console.log("[v0] Gas estimate for transfer:", gasEstimate.toString());

        // Send transaction
        const tx = await contract.transfer(to, amountWei, {
          gasLimit: (gasEstimate * BigInt(120)) / BigInt(100), // Add 20% buffer
        });

        console.log("[v0] Transfer transaction sent:", tx.hash);

        const receipt = await tx.wait();
        console.log("[v0] Transfer confirmed in block:", receipt.blockNumber);

        // Refresh balance
        await fetchBalance();

        return {
          hash: tx.hash,
          blockNumber: receipt.blockNumber,
        };
      } catch (err: any) {
        const errorMessage = err.reason || err.message || "Transfer failed";
        setError(errorMessage);
        console.error("[v0] Transfer error:", err);
        throw new Error(errorMessage);
      } finally {
        setLoading(false);
      }
    },
    [getContract, fetchBalance]
  );

  // Listen for Transfer events
  useEffect(() => {
    if (!provider || !address) return;

    try {
      const tokenAddress = CONTRACT_ADDRESSES.UPT_TOKEN;
      // Validate the contract address format
      if (
        !tokenAddress ||
        tokenAddress === "0x0000000000000000000000000000000000000000" ||
        !ethers.isAddress(tokenAddress)
      ) {
        console.warn("[v0] Invalid token contract address:", tokenAddress);
        return;
      }

      const contract = new ethers.Contract(
        tokenAddress,
        UnitPointsTokenABI.abi,
        provider
      );

      const handleTransfer = (from: string, to: string, value: bigint) => {
        if (
          from.toLowerCase() === address.toLowerCase() ||
          to.toLowerCase() === address.toLowerCase()
        ) {
          console.log("[v0] Transfer event detected, refreshing balance");
          fetchBalance();
        }
      };

      contract.on("Transfer", handleTransfer);

      return () => {
        try {
          contract.off("Transfer", handleTransfer);
        } catch (err) {
          console.warn("[v0] Error removing transfer listener:", err);
        }
      };
    } catch (err) {
      console.error("[v0] Error setting up transfer listener:", err);
    }
  }, [provider, address, fetchBalance]);

  useEffect(() => {
    if (address) {
      fetchBalance();
    }
  }, [address, fetchBalance]);

  return {
    balance,
    loading,
    error,
    transfer,
    fetchBalance,
  };
}
