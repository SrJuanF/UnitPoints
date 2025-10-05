// Corrected user registry hook matching your smart contracts
"use client";

import { useState, useCallback } from "react";
import { ethers } from "ethers";

// Contract ABIs - you'll need to import these from your generated typechain types
interface AuthContract {
  hasRole(account: string, role: number): Promise<boolean>;
  grantRole(account: string, role: number): Promise<any>;
  isAdmin(account: string): Promise<boolean>;
  isCompany(account: string): Promise<boolean>;
  isUser(account: string): Promise<boolean>;
  ADMIN_ROLE(): Promise<number>;
  COMPANY_ROLE(): Promise<number>;
  USER_ROLE(): Promise<number>;
}

interface UserRegistryContract {
  users(address: string): Promise<{
    name: string;
    email: string;
    registeredAt: bigint;
    exists: boolean;
  }>;
  companies(address: string): Promise<{
    name: string;
    description: string;
    registeredAt: bigint;
    exists: boolean;
  }>;
  isRegisteredUser(address: string): Promise<boolean>;
  isRegisteredCompany(address: string): Promise<boolean>;
  registerUser(name: string, email: string): Promise<any>;
  registerCompany(name: string, description: string): Promise<any>;
}

export interface UserProfile {
  name: string;
  email: string;
  registeredAt: number;
  exists: boolean;
  role: "user" | "company" | "admin" | null;
}

export interface WalletInfo {
  provider: ethers.BrowserProvider | null;
  signer: ethers.JsonRpcSigner | null;
  address: string | null;
}

export function useUserRegistry(
  wallet: WalletInfo,
  contractAddresses: { auth: string; userRegistry: string }
) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Get Auth contract instance
  const getAuthContract = useCallback(
    (needsSigner = false): AuthContract | null => {
      if (!wallet.provider) return null;
      const signerOrProvider =
        needsSigner && wallet.signer ? wallet.signer : wallet.provider;

      // You'll need to import the actual ABI from typechain
      return new ethers.Contract(
        contractAddresses.auth,
        [], // Replace with AuthABI from typechain
        signerOrProvider
      ) as unknown as AuthContract;
    },
    [wallet.provider, wallet.signer, contractAddresses.auth]
  );

  // Get UserRegistry contract instance
  const getUserRegistryContract = useCallback(
    (needsSigner = false): UserRegistryContract | null => {
      if (!wallet.provider) return null;
      const signerOrProvider =
        needsSigner && wallet.signer ? wallet.signer : wallet.provider;

      // You'll need to import the actual ABI from typechain
      return new ethers.Contract(
        contractAddresses.userRegistry,
        [], // Replace with UserRegistryABI from typechain
        signerOrProvider
      ) as unknown as UserRegistryContract;
    },
    [wallet.provider, wallet.signer, contractAddresses.userRegistry]
  );

  // Check if address is registered as user
  const isRegisteredUser = useCallback(
    async (address: string): Promise<boolean> => {
      const contract = getUserRegistryContract();
      if (!contract) return false;

      try {
        return await contract.isRegisteredUser(address);
      } catch (err: any) {
        console.error("Error checking user registration:", err);
        return false;
      }
    },
    [getUserRegistryContract]
  );

  // Check if address is registered as company
  const isRegisteredCompany = useCallback(
    async (address: string): Promise<boolean> => {
      const contract = getUserRegistryContract();
      if (!contract) return false;

      try {
        return await contract.isRegisteredCompany(address);
      } catch (err: any) {
        console.error("Error checking company registration:", err);
        return false;
      }
    },
    [getUserRegistryContract]
  );

  // Get user role from Auth contract
  const getUserRole = useCallback(
    async (address: string): Promise<"admin" | "company" | "user" | null> => {
      const authContract = getAuthContract();
      if (!authContract) return null;

      try {
        if (await authContract.isAdmin(address)) return "admin";
        if (await authContract.isCompany(address)) return "company";
        if (await authContract.isUser(address)) return "user";
        return null;
      } catch (err: any) {
        console.error("Error checking user role:", err);
        return null;
      }
    },
    [getAuthContract]
  );

  // Get complete user profile
  const getUserProfile = useCallback(
    async (address: string): Promise<UserProfile | null> => {
      const userRegistryContract = getUserRegistryContract();
      if (!userRegistryContract) return null;

      try {
        // Check if it's a user or company
        const isUser = await userRegistryContract.isRegisteredUser(address);
        const isCompany = await userRegistryContract.isRegisteredCompany(
          address
        );

        if (!isUser && !isCompany) return null;

        let profile: UserProfile;

        if (isUser) {
          const userData = await userRegistryContract.users(address);
          const role = await getUserRole(address);

          profile = {
            name: userData.name,
            email: userData.email,
            registeredAt: Number(userData.registeredAt),
            exists: userData.exists,
            role: role,
          };
        } else {
          const companyData = await userRegistryContract.companies(address);
          const role = await getUserRole(address);

          profile = {
            name: companyData.name,
            email: "", // Companies might not have email in your current contract
            registeredAt: Number(companyData.registeredAt),
            exists: companyData.exists,
            role: role,
          };
        }

        return profile;
      } catch (err: any) {
        console.error("Error fetching profile:", err);
        return null;
      }
    },
    [getUserRegistryContract, getUserRole]
  );

  // Register new user (MetaMask flow)
  const registerUser = useCallback(
    async (name: string, email: string) => {
      const contract = getUserRegistryContract(true);
      if (!contract || !wallet.signer)
        throw new Error("Contract or signer not available");

      setLoading(true);
      setError(null);

      try {
        // Estimate gas
        const gasEstimate = await contract.registerUser.estimateGas(
          name,
          email
        );
        console.log("Gas estimate for registerUser:", gasEstimate.toString());

        // Send transaction
        const tx = await contract.registerUser(name, email, {
          gasLimit: (gasEstimate * 120n) / 100n,
        });

        console.log("Register transaction sent:", tx.hash);
        const receipt = await tx.wait();
        console.log("User registered in block:", receipt.blockNumber);

        return {
          hash: tx.hash,
          blockNumber: receipt.blockNumber,
        };
      } catch (err: any) {
        const errorMessage = err.reason || err.message || "Registration failed";
        setError(errorMessage);
        console.error("Registration error:", err);
        throw new Error(errorMessage);
      } finally {
        setLoading(false);
      }
    },
    [getUserRegistryContract, wallet.signer]
  );

  // Register new company
  const registerCompany = useCallback(
    async (name: string, description: string) => {
      const contract = getUserRegistryContract(true);
      if (!contract || !wallet.signer)
        throw new Error("Contract or signer not available");

      setLoading(true);
      setError(null);

      try {
        const gasEstimate = await contract.registerCompany.estimateGas(
          name,
          description
        );

        const tx = await contract.registerCompany(name, description, {
          gasLimit: (gasEstimate * 120n) / 100n,
        });

        const receipt = await tx.wait();
        return {
          hash: tx.hash,
          blockNumber: receipt.blockNumber,
        };
      } catch (err: any) {
        const errorMessage =
          err.reason || err.message || "Company registration failed";
        setError(errorMessage);
        throw new Error(errorMessage);
      } finally {
        setLoading(false);
      }
    },
    [getUserRegistryContract, wallet.signer]
  );

  return {
    loading,
    error,
    isRegisteredUser,
    isRegisteredCompany,
    getUserRole,
    getUserProfile,
    registerUser,
    registerCompany,
  };
}
