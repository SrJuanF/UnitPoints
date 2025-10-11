"use client";

import { usePrivy } from "@privy-io/react-auth";
import { useAccount } from "wagmi";
import { useCallback, useMemo, useEffect, useState } from "react";
import { CONTRACT_ADDRESSES } from "@/hooks/contracts-frontend/addresses";
import * as UserManager from "@/hooks/contracts-frontend/scripts/userManager";
import * as CompanyManager from "@/hooks/contracts-frontend/scripts/companyManager";

// LocalStorage keys
const COMPANY_ROLE_KEY = "unitpoints_company_role_";
const LAST_ADDRESS_KEY = "unitpoints_last_address";

/**
 * Enhanced authentication hook using Privy
 * Provides a unified interface for authentication across the application
 * Automatically detects if user is registered as a company on-chain
 */
export function useAuth() {
  const { ready, authenticated, user, login, logout: privyLogout } = usePrivy();
  const { address, isConnected } = useAccount();

  // Estado local para rol y address cacheados
  const [cachedCompanyRole, setCachedCompanyRole] = useState<boolean | null>(
    null
  );
  const [cachedAddress, setCachedAddress] = useState<string | null>(null);

  // Determinar la address a usar (prioridad: wallet conectada > cache)
  const effectiveAddress = address || cachedAddress;

  // Cargar address y rol desde localStorage al montar
  useEffect(() => {
    if (typeof window !== "undefined") {
      const storedAddress = localStorage.getItem(LAST_ADDRESS_KEY);
      if (storedAddress) {
        setCachedAddress(storedAddress);

        const storedRole = localStorage.getItem(
          `${COMPANY_ROLE_KEY}${storedAddress.toLowerCase()}`
        );
        if (storedRole !== null) {
          const isCompany = storedRole === "true";
          setCachedCompanyRole(isCompany);
          console.log(
            `💾 Loaded cached data - Address: ${storedAddress}, Role: ${
              isCompany ? "company" : "user"
            }`
          );
        }
      }
    }
  }, []);

  // Guardar address cuando se conecta
  useEffect(() => {
    if (address && typeof window !== "undefined") {
      localStorage.setItem(LAST_ADDRESS_KEY, address);
      setCachedAddress(address);
      console.log(`💾 Saved address to localStorage: ${address}`);
    }
  }, [address]);

  // On-chain: check if the connected wallet is registered via scripts
  // Always call the hook (React rules), but it will be disabled when address is undefined
  const reg = UserManager.isUserRegistered(
    CONTRACT_ADDRESSES.userManager,
    (effectiveAddress ||
      "0x0000000000000000000000000000000000000000") as `0x${string}`
  );

  // Check if wallet is registered as a company
  const companyCheck = CompanyManager.isActiveCompany(
    CONTRACT_ADDRESSES.companyManager,
    (effectiveAddress ||
      "0x0000000000000000000000000000000000000000") as `0x${string}`
  );

  // Cargar rol desde localStorage para la effective address
  useEffect(() => {
    if (effectiveAddress && typeof window !== "undefined") {
      const stored = localStorage.getItem(
        `${COMPANY_ROLE_KEY}${effectiveAddress.toLowerCase()}`
      );
      if (stored !== null) {
        const isCompany = stored === "true";
        setCachedCompanyRole(isCompany);
        console.log(
          `💾 Loaded cached company role for ${effectiveAddress}: ${isCompany}`
        );
      }
    }
  }, [effectiveAddress]);

  // Guardar rol en localStorage cuando cambia
  useEffect(() => {
    if (
      effectiveAddress &&
      companyCheck.data !== undefined &&
      typeof window !== "undefined"
    ) {
      const isCompany = companyCheck.data === true;
      localStorage.setItem(
        `${COMPANY_ROLE_KEY}${effectiveAddress.toLowerCase()}`,
        String(isCompany)
      );
      setCachedCompanyRole(isCompany);
      console.log(
        `💾 Saved company role to localStorage for ${effectiveAddress}: ${isCompany}`
      );
    }
  }, [effectiveAddress, companyCheck.data]);

  // Debug logging para tracking del estado de compañía
  useEffect(() => {
    if (effectiveAddress) {
      console.log("🔍 Auth Debug:", {
        address,
        cachedAddress,
        effectiveAddress,
        isConnected,
        companyCheckData: companyCheck.data,
        companyCheckLoading: companyCheck.isLoading,
        companyCheckError: companyCheck.error,
        cachedCompanyRole,
        authenticated,
      });
    }
  }, [
    address,
    cachedAddress,
    effectiveAddress,
    isConnected,
    companyCheck.data,
    companyCheck.isLoading,
    cachedCompanyRole,
    authenticated,
  ]);

  // Create a user object that matches the expected interface
  const authUser = useMemo(() => {
    if (!authenticated || !user) return null;

    // Extract user information from Privy user object
    const walletAddress = user.wallet?.address || effectiveAddress || null;
    const email = user.email?.address || null;
    const userId = user.id;

    // Determine user role based on on-chain company status
    let role = "user"; // default role

    // Prioridad de fuentes para determinar el rol:
    // 1. Datos de blockchain (más confiable)
    // 2. Cache de localStorage (mientras carga blockchain)
    if (effectiveAddress) {
      if (!companyCheck.isLoading && companyCheck.data !== undefined) {
        // Tenemos respuesta de blockchain - usar esto
        if (companyCheck.data === true) {
          role = "company";
          console.log("✅ User identified as COMPANY (from blockchain)");
        } else {
          console.log("👤 User identified as USER (from blockchain)");
        }
      } else if (companyCheck.isLoading && cachedCompanyRole !== null) {
        // Aún cargando pero tenemos cache - usar cache temporalmente
        if (cachedCompanyRole === true) {
          role = "company";
          console.log(
            "💾 User identified as COMPANY (from cache, loading blockchain...)"
          );
        } else {
          console.log(
            "💾 User identified as USER (from cache, loading blockchain...)"
          );
        }
      } else if (companyCheck.isLoading) {
        console.log("⏳ Still checking company status...");
      }
    }

    return {
      id: userId,
      name: email?.split("@")[0] || `User ${userId.slice(0, 8)}`,
      email,
      walletAddress,
      role,
      createdAt: user.createdAt,
      linkedAccounts: user.linkedAccounts,
    };
  }, [
    authenticated,
    user,
    effectiveAddress,
    companyCheck.data,
    companyCheck.isLoading,
    cachedCompanyRole,
  ]);

  // Enhanced logout function
  const logout = useCallback(async () => {
    try {
      // Limpiar cache de rol y address antes de logout
      if (effectiveAddress && typeof window !== "undefined") {
        localStorage.removeItem(
          `${COMPANY_ROLE_KEY}${effectiveAddress.toLowerCase()}`
        );
        localStorage.removeItem(LAST_ADDRESS_KEY);
        console.log(`🗑️ Cleared cache for ${effectiveAddress}`);
      }

      await privyLogout();
    } catch (error) {
      console.error("Logout failed:", error);
      throw error;
    }
  }, [privyLogout, effectiveAddress]);

  // Login function that opens Privy's authentication modal
  const loginWithPrivy = useCallback(async () => {
    try {
      await login();
    } catch (error) {
      console.error("Login failed:", error);
      // Don't throw - Privy handles its own errors in the UI
    }
  }, [login]);

  // Register the currently connected wallet on-chain (UserRegistry)
  const registerOnChain = useCallback(async () => {
    if (!address) {
      console.error("No wallet connected");
      throw new Error("No wallet connected");
    }
    if (!CONTRACT_ADDRESSES.userManager) {
      console.error("userManager address not configured");
      throw new Error("userManager address not configured");
    }

    try {
      await UserManager.registerUser(CONTRACT_ADDRESSES.userManager);
      try {
        await reg.refetch?.();
      } catch (refetchError) {
        console.warn("Failed to refetch registration status:", refetchError);
      }
    } catch (error) {
      console.error("On-chain registration failed:", error);
      throw error;
    }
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
      onchainRegistered: address ? Boolean(reg?.data) : false,
      checkingRegistration: address ? Boolean(reg?.isLoading) : false,
    };
  }, [
    isReady,
    isAuthenticated,
    authUser,
    user,
    address,
    reg?.data,
    reg?.isLoading,
  ]);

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

    // Company status loading
    isCheckingCompanyRole: companyCheck.isLoading,

    // Authentication actions
    login: loginWithPrivy,
    logout,
    registerOnChain,
    registeringOnChain: address ? Boolean(reg?.isFetching) : false,

    // Additional utilities
    getAuthStatus,
    signAuthMessage,
    onchainRegistered: address ? Boolean(reg?.data) : false,
    checkingRegistration: address ? Boolean(reg?.isLoading) : false,

    // Refetch functions for updating state after blockchain changes
    refetchRegistration: reg?.refetch,
    refetchCompanyStatus: companyCheck?.refetch,

    // Privy-specific data (for advanced usage)
    privyUser: user,
    privyReady: ready,
    privyAuthenticated: authenticated,
  };
}
