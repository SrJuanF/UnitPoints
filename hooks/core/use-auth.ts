"use client";

import { useCallback, useState } from "react";

/**
 * Mock authentication hook for development
 * Provides mock values for all authentication-related functionality
 * This replaces the Privy implementation temporarily for testing
 */
export function useAuth() {
  // Mock state - you can modify these values as needed for testing
  const [mockAuthenticated, setMockAuthenticated] = useState(true);
  
  // Mock user object with all properties used across the application
  const mockUser = {
    id: "mock-user-123",
    name: "Usuario Demo",
    email: "demo@unitpoints.com",
    walletAddress: "0x1234567890123456789012345678901234567890",
    role: "user", // Can be "user" or "company"
    createdAt: new Date().toISOString(),
    linkedAccounts: [],
  };

  // Mock functions
  const mockLogin = useCallback(async () => {
    console.log("Mock login called");
    setMockAuthenticated(true);
  }, []);

  const mockLogout = useCallback(async () => {
    console.log("Mock logout called");
    setMockAuthenticated(false);
  }, []);

  const mockRegisterOnChain = useCallback(async () => {
    console.log("Mock registerOnChain called");
    // Simulate async operation
    await new Promise(resolve => setTimeout(resolve, 1000));
  }, []);

  const mockGetAuthStatus = useCallback(() => {
    return {
      ready: true,
      authenticated: mockAuthenticated,
      user: mockAuthenticated ? mockUser : null,
      hasWallet: true,
      hasEmail: true,
      walletType: "external" as const,
      onchainRegistered: true,
      checkingRegistration: false,
    };
  }, [mockAuthenticated]);

  const mockSignAuthMessage = useCallback(async (message: string) => {
    console.log("Mock signAuthMessage called with:", message);
    return `mock_signed_${message}_${Date.now()}`;
  }, []);

  return {
    // Core authentication state
    user: mockAuthenticated ? mockUser : null,
    isAuthenticated: mockAuthenticated,
    ready: true,

    // Authentication actions
    login: mockLogin,
    logout: mockLogout,
    registerOnChain: mockRegisterOnChain,
    registeringOnChain: false,

    // Additional utilities
    getAuthStatus: mockGetAuthStatus,
    signAuthMessage: mockSignAuthMessage,
    onchainRegistered: true,
    checkingRegistration: false,

    // Privy-specific data (for advanced usage) - mock values
    privyUser: mockAuthenticated ? mockUser : null,
    privyReady: true,
    privyAuthenticated: mockAuthenticated,
  };
}
