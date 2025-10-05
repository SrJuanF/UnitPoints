import { ethers } from "ethers";
import { CONTRACT_ADDRESSES } from "./constants";
import UserRegistryABI from "@/contracts/UserRegistry.json";

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  walletAddress: string;
  role: "admin" | "company" | "user";
  isEmailAccount: boolean;
  isVerified: boolean;
  createdAt: string;
  updatedAt: string;
}

export class AuthContractService {
  private userRegistryContract: ethers.Contract;
  private provider: ethers.Provider | ethers.Signer;

  constructor(signerOrProvider: ethers.Signer | ethers.Provider) {
    this.provider = signerOrProvider;
    this.userRegistryContract = new ethers.Contract(
      CONTRACT_ADDRESSES.USER_REGISTRY,
      UserRegistryABI.abi,
      signerOrProvider
    );
  }

  // Check if user exists (for sign in)
  async isUserRegistered(address: string): Promise<boolean> {
    try {
      // Check both individual users and companies
      const isUser = await this.userRegistryContract.isRegisteredUser(address);
      const isCompany = await this.userRegistryContract.isRegisteredCompany(
        address
      );
      return isUser || isCompany;
    } catch (error) {
      console.error("Error checking user registration:", error);
      return false;
    }
  }

  // Get user profile (for sign in)
  async getUserProfile(address: string): Promise<UserProfile | null> {
    try {
      // Check if it's an individual user
      const isUser = await this.userRegistryContract.isRegisteredUser(address);
      if (isUser) {
        const profile = await this.userRegistryContract.users(address);
        return {
          id: address,
          name: profile.name,
          email: profile.email,
          walletAddress: address,
          role: "user",
          isEmailAccount: false,
          isVerified: true,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        };
      }

      // Check if it's a company
      const isCompany = await this.userRegistryContract.isRegisteredCompany(
        address
      );
      if (isCompany) {
        const profile = await this.userRegistryContract.companies(address);
        return {
          id: address,
          name: profile.name,
          email: profile.email,
          walletAddress: address,
          role: "company",
          isEmailAccount: false,
          isVerified: true,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        };
      }

      return null;
    } catch (error) {
      console.error("Error getting user profile:", error);
      return null;
    }
  }

  // Register new user (for sign up)
  async registerUser(
    name: string,
    email: string,
    role: "user" | "company" = "user"
  ) {
    try {
      let tx;

      if (role === "company") {
        // Register as company
        tx = await this.userRegistryContract.registerCompany(name, email);
      } else {
        // Register as individual user
        tx = await this.userRegistryContract.registerUser(name, email);
      }

      // Wait for transaction confirmation
      const receipt = await tx.wait();

      console.log("User registered successfully:", {
        transactionHash: receipt.hash,
        blockNumber: receipt.blockNumber,
        gasUsed: receipt.gasUsed.toString(),
      });

      return {
        success: true,
        transactionHash: receipt.hash,
        blockNumber: receipt.blockNumber,
        gasUsed: receipt.gasUsed.toString(),
      };
    } catch (error: any) {
      console.error("Error registering user:", error);

      // Handle specific error cases
      if (error.code === "CALL_EXCEPTION") {
        throw new Error("User already registered or invalid data");
      } else if (error.code === "INSUFFICIENT_FUNDS") {
        throw new Error("Insufficient gas fees for transaction");
      } else if (error.code === "USER_REJECTED") {
        throw new Error("Transaction rejected by user");
      } else {
        throw new Error(`Registration failed: ${error.message}`);
      }
    }
  }

  // Generate authentication message for signing
  generateAuthMessage(address: string, timestamp: number = Date.now()): string {
    return [
      "Welcome to UnitPoints!",
      "",
      "Sign this message to authenticate your wallet.",
      "",
      `Wallet: ${address}`,
      `Timestamp: ${timestamp}`,
      "",
      "This request will not trigger a blockchain transaction or cost any gas fees.",
    ].join("\n");
  }

  // Verify signature (for backend validation if needed)
  verifySignature(
    message: string,
    signature: string,
    expectedAddress: string
  ): boolean {
    try {
      const recoveredAddress = ethers.verifyMessage(message, signature);
      return recoveredAddress.toLowerCase() === expectedAddress.toLowerCase();
    } catch (error) {
      console.error("Error verifying signature:", error);
      return false;
    }
  }

  // Check contract connection health
  async isContractConnected(): Promise<boolean> {
    try {
      // Try to call a simple read function
      let provider: ethers.Provider;
      if ("getCode" in this.provider) {
        provider = this.provider;
      } else {
        provider = this.provider.provider as ethers.Provider;
      }

      const code = await provider.getCode(CONTRACT_ADDRESSES.USER_REGISTRY);
      return code !== "0x" && code !== "";
    } catch (error) {
      console.error("Contract connection check failed:", error);
      return false;
    }
  }

  // Get user count (for debugging/statistics)
  async getUserCount(): Promise<number> {
    try {
      const count = await this.userRegistryContract.getUserCount();
      return count.toNumber();
    } catch (error) {
      console.error("Error getting user count:", error);
      return 0;
    }
  }

  // Get company count (for debugging/statistics)
  async getCompanyCount(): Promise<number> {
    try {
      const count = await this.userRegistryContract.getCompanyCount();
      return count.toNumber();
    } catch (error) {
      console.error("Error getting company count:", error);
      return 0;
    }
  }
}

// Helper function to create AuthContractService instance
export function createAuthContractService(
  signerOrProvider: ethers.Signer | ethers.Provider
): AuthContractService {
  return new AuthContractService(signerOrProvider);
}
