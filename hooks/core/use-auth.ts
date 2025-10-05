// Enhanced auth hook for hybrid authentication
"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import { ethers } from "ethers";
import { UserProfile } from "@/lib/auth-api-service";

// Match your smart contract role constants
export const ROLES = {
  ADMIN: 1,
  COMPANY: 2,
  USER: 3,
} as const;

export type ContractRole = (typeof ROLES)[keyof typeof ROLES];
export type UserRole = "admin" | "company" | "user";

// Convert between frontend and contract roles
export const roleToContract = (role: UserRole): ContractRole => {
  switch (role) {
    case "admin":
      return ROLES.ADMIN;
    case "company":
      return ROLES.COMPANY;
    case "user":
      return ROLES.USER;
  }
};

export const roleFromContract = (contractRole: ContractRole): UserRole => {
  switch (contractRole) {
    case ROLES.ADMIN:
      return "admin";
    case ROLES.COMPANY:
      return "company";
    case ROLES.USER:
      return "user";
    default:
      return "user";
  }
};

// Extended user interface that combines UserProfile with additional auth fields
export interface User extends UserProfile {
  isEmailAccount: boolean; // true if created via email/password
}

// Helper function to create User from UserProfile
export const createUserFromProfile = (
  profile: UserProfile,
  isEmailAccount: boolean = false
): User => ({
  ...profile,
  name: profile.name || "", // Ensure name is always a string
  walletAddress: profile.walletAddress || "", // Ensure walletAddress is always a string
  isEmailAccount,
});

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  authMethod: "metamask" | "email" | null;
  accessToken: string | null;

  // Actions
  loginWithMetaMask: (user: User) => void;
  loginWithEmail: (user: User, accessToken?: string) => void;
  logout: () => void;
  updateUser: (updates: Partial<User>) => void;
  setAccessToken: (token: string | null) => void;

  // Temporary states for registration flow
  tempWalletAddress: string | null;
  setTempWalletAddress: (address: string | null) => void;

  // Helper methods
  createUserFromProfile: (
    profile: UserProfile,
    isEmailAccount?: boolean
  ) => User;
}

export const useAuth = create<AuthState>()(
  persist(
    (set, get) => ({
      user: null,
      isAuthenticated: false,
      authMethod: null,
      accessToken: null,
      tempWalletAddress: null,

      loginWithMetaMask: (user) =>
        set({
          user,
          isAuthenticated: true,
          authMethod: "metamask",
          tempWalletAddress: null,
          accessToken: null, // MetaMask doesn't use JWT tokens
        }),

      loginWithEmail: (user, accessToken) =>
        set({
          user,
          isAuthenticated: true,
          authMethod: "email",
          tempWalletAddress: null,
          accessToken: accessToken || null,
        }),

      logout: () => {
        // Clear tokens from localStorage
        if (typeof window !== "undefined") {
          localStorage.removeItem("auth_token");
          localStorage.removeItem("refresh_token");
        }

        set({
          user: null,
          isAuthenticated: false,
          authMethod: null,
          accessToken: null,
          tempWalletAddress: null,
        });
      },

      updateUser: (updates) =>
        set((state) => ({
          user: state.user ? { ...state.user, ...updates } : null,
        })),

      setAccessToken: (token) => set({ accessToken: token }),

      setTempWalletAddress: (address) => set({ tempWalletAddress: address }),

      createUserFromProfile: (profile, isEmailAccount = false) =>
        createUserFromProfile(profile, isEmailAccount),
    }),
    {
      name: "auth-storage",
      // Don't persist sensitive data like tokens
      partialize: (state) => ({
        user: state.user,
        isAuthenticated: state.isAuthenticated,
        authMethod: state.authMethod,
        // Don't persist accessToken for security
      }),
    }
  )
);
