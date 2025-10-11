"use client";

import { usePrivy } from "@privy-io/react-auth";
import { useAccount } from "wagmi";
import { useCallback, useMemo } from "react";
import { CONTRACT_ADDRESSES } from "@/hooks/contracts-frontend/addresses";
import * as UserManager from "@/hooks/contracts-frontend/scripts/userManager";

/**
 * Enhanced authentication hook using Privy
 * Provides a unified interface for authentication across the application
 * Maintains compatibility with existing components while leveraging Privy's features
 */
export function useAuth() {
  const { ready, authenticated, user, login, logout: privyLogout } = usePrivy();
  const { address } = useAccount();
  // On-chain: check if the connected wallet is registered via scripts
  const reg = address
    ? UserManager.isUserRegistered(
        CONTRACT_ADDRESSES.userManager,
        address as `0x${string}`
      )
    : ({} as any);

  // Create a user object that matches the expected interface
  const authUser = useMemo(() => {
    if (!authenticated || !user) return null;

    // Extract user information from Privy user object
    const walletAddress = user.wallet?.address || address || null;
    const email = user.email?.address || null;
    const userId = user.id;

    // Determine user role based on available data
    // This can be enhanced with actual role management from your backend
    let role = "user"; // default role

    // You can implement role detection logic here based on:
    // - User metadata from Privy
    // - Backend API calls
    // - Smart contract queries
    // For now, we'll use a simple default

    return {
      id: userId,
      name: email?.split("@")[0] || `User ${userId.slice(0, 8)}`, // Generate name from email or ID
      email,
      walletAddress,
      role,
      // Add any additional user properties your app expects
      createdAt: user.createdAt,
      linkedAccounts: user.linkedAccounts,
    };
  }, [authenticated, user, address]);

  // Enhanced logout function
  const logout = useCallback(async () => {
    try {
      await privyLogout();
    } catch (error) {
      console.error("Logout failed:", error);
      throw error;
    }
  }, [privyLogout]);

  // Login function that opens Privy's authentication modal
  const loginWithPrivy = useCallback(async () => {
    try {
      await login();
    } catch (error) {
      console.error("Login failed:", error);
      throw error;
    }
  }, [login]);

  // Register the currently connected wallet on-chain (UserRegistry)
  const registerOnChain = useCallback(async () => {
    if (!address) throw new Error("No wallet connected");
    if (!CONTRACT_ADDRESSES.userManager)
      throw new Error("userManager address not configured");

    await UserManager.registerUser(CONTRACT_ADDRESSES.userManager);
    try {
      await reg.refetch?.();
    } catch {}
  }, [address, reg?.refetch]);

  // Check if user is authenticated
  const isAuthenticated = authenticated && !!user;

  // Check if Privy is ready
  const isReady = ready;

  // Get authentication status
  const getAuthStatus = useCallback(() => {
    return {
      ready: isReady,
      authenticated: isAuthenticated,
      user: authUser,
      hasWallet: !!user?.wallet?.address,
      hasEmail: !!user?.email?.address,
      walletType:
        user?.wallet?.walletClientType === "privy" ? "embedded" : "external",
      onchainRegistered: Boolean(reg?.data),
      checkingRegistration: Boolean(reg?.isLoading),
    };
  }, [isReady, isAuthenticated, authUser, user, reg?.data, reg?.isLoading]);

  // Sign message for authentication (if needed for backend verification)
  const signAuthMessage = useCallback(
    async (message: string) => {
      if (!user?.wallet) {
        throw new Error("No wallet connected for signing");
      }

      try {
        // This would use Privy's signing functionality
        // For now, we'll return a placeholder
        console.log("Signing auth message:", message);
        return `signed_${message}_${Date.now()}`;
      } catch (error) {
        console.error("Failed to sign message:", error);
        throw error;
      }
    },
    [user]
  );

  return {
    // Core authentication state
    user: authUser,
    isAuthenticated,
    ready: isReady,

    // Authentication actions
    login: loginWithPrivy,
    logout,
    registerOnChain,
    registeringOnChain: Boolean(reg?.isFetching),

    // Additional utilities
    getAuthStatus,
    signAuthMessage,
    onchainRegistered: Boolean(reg?.data),
    checkingRegistration: Boolean(reg?.isLoading),

    // Privy-specific data (for advanced usage)
    privyUser: user,
    privyReady: ready,
    privyAuthenticated: authenticated,
  };
}
