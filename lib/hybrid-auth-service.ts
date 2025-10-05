/**
 * Hybrid Authentication Service
 * Combines traditional email/password authentication with Web3 MetaMask integration
 */

import { ethers } from "ethers";
import { AuthApiService, UserProfile } from "./auth-api-service";

// Contract ABIs (simplified - replace with actual ABIs)
const USER_REGISTRY_ABI = [
  "function register(string memory name, string memory role) external",
  "function updateProfile(string memory name) external",
  "function getUser(address userAddress) external view returns (string memory name, string memory role, bool isActive)",
  "function isRegistered(address userAddress) external view returns (bool)",
];

const AUTH_CONTRACT_ABI = [
  "function linkWallet(address wallet, string memory email) external",
  "function getLinkedEmail(address wallet) external view returns (string memory)",
  "function isWalletLinked(address wallet) external view returns (bool)",
];

export interface ContractAddresses {
  userRegistry: string;
  auth: string;
}

export interface SignupEmailParams {
  email: string;
  password: string;
  name: string;
  role: "user" | "company";
}

export interface HybridAuthResult {
  success: boolean;
  user?: UserProfile;
  needsMetaMaskImport?: boolean;
  needsVerification?: boolean;
  privateKey?: string;
  error?: string;
  verificationRequired?: boolean;
}

export interface Web3AuthResult {
  success: boolean;
  user?: any;
  isNewUser?: boolean;
  needsRegistration?: boolean;
  error?: string;
}

/**
 * HybridAuthService Class
 * Manages both traditional and Web3 authentication flows
 */
export class HybridAuthService {
  private apiService: AuthApiService;
  private contracts: ContractAddresses;
  private provider: ethers.BrowserProvider | null = null;
  private signer: ethers.JsonRpcSigner | null = null;

  constructor(apiBaseUrl: string, contracts: ContractAddresses) {
    this.apiService = new AuthApiService(apiBaseUrl);
    this.contracts = contracts;
  }

  /**
   * Initialize Web3 provider
   */
  private async initializeWeb3(): Promise<boolean> {
    try {
      if (typeof window !== "undefined" && window.ethereum) {
        this.provider = new ethers.BrowserProvider(window.ethereum);
        this.signer = await this.provider.getSigner();
        return true;
      }
      return false;
    } catch (error) {
      console.error("Failed to initialize Web3:", error);
      return false;
    }
  }

  /**
   * Connect to MetaMask
   */
  async connectWallet(): Promise<{
    success: boolean;
    address?: string;
    error?: string;
  }> {
    try {
      if (!window.ethereum) {
        return {
          success: false,
          error: "MetaMask not detected. Please install MetaMask to continue.",
        };
      }

      const initialized = await this.initializeWeb3();
      if (!initialized || !this.signer) {
        return {
          success: false,
          error: "Failed to initialize Web3 connection",
        };
      }

      // Request account access
      await window.ethereum.request({ method: "eth_requestAccounts" });
      const address = await this.signer.getAddress();

      return {
        success: true,
        address,
      };
    } catch (error: any) {
      return {
        success: false,
        error: error.message || "Failed to connect wallet",
      };
    }
  }

  /**
   * Sign up with email and password
   */
  async signupWithEmail(params: SignupEmailParams): Promise<HybridAuthResult> {
    try {
      // Call backend API for email signup
      const response = await this.apiService.signupWithEmail({
        email: params.email,
        password: params.password,
        confirmPassword: params.password, // Assuming frontend validates this
      });

      if (!response.success) {
        return {
          success: false,
          error: response.message || "Signup failed",
        };
      }

      // Check if email verification is required
      if (response.data?.needsVerification) {
        return {
          success: true,
          needsVerification: true,
          verificationRequired: true,
          user: response.data.user,
        };
      }

      return {
        success: true,
        user: response.data?.user,
        needsMetaMaskImport: true, // Email users get auto-generated wallets
      };
    } catch (error: any) {
      return {
        success: false,
        error: error.message || "Signup failed",
      };
    }
  }

  /**
   * Verify email with code
   */
  async verifyEmail(email: string, code: string): Promise<HybridAuthResult> {
    try {
      const response = await this.apiService.verifyEmail({ email, code });

      if (!response.success) {
        return {
          success: false,
          error: response.message || "Verification failed",
        };
      }

      // Get user profile after verification
      const profileResponse = await this.apiService.getProfile();

      return {
        success: true,
        user: profileResponse.data,
        needsMetaMaskImport: true,
      };
    } catch (error: any) {
      return {
        success: false,
        error: error.message || "Verification failed",
      };
    }
  }

  /**
   * Login with MetaMask
   */
  async loginWithMetaMask(): Promise<Web3AuthResult> {
    try {
      // Connect wallet first
      const walletResult = await this.connectWallet();
      if (!walletResult.success) {
        return {
          success: false,
          error: walletResult.error,
        };
      }

      const walletAddress = walletResult.address!;

      // Check if wallet is registered in smart contract
      const userRegistryContract = new ethers.Contract(
        this.contracts.userRegistry,
        USER_REGISTRY_ABI,
        this.signer!
      );

      const isRegistered = await userRegistryContract.isRegistered(
        walletAddress
      );

      if (!isRegistered) {
        return {
          success: true,
          isNewUser: true,
          needsRegistration: true,
          user: { walletAddress },
        };
      }

      // Get user data from contract
      const userData = await userRegistryContract.getUser(walletAddress);

      return {
        success: true,
        user: {
          walletAddress,
          name: userData[0],
          role: userData[1],
          isActive: userData[2],
        },
      };
    } catch (error: any) {
      return {
        success: false,
        error: error.message || "MetaMask login failed",
      };
    }
  }

  /**
   * Register new MetaMask user with smart contract
   */
  async registerWithMetaMask(
    name: string,
    role: "user" | "company"
  ): Promise<Web3AuthResult> {
    try {
      if (!this.signer) {
        const initialized = await this.initializeWeb3();
        if (!initialized) {
          return {
            success: false,
            error: "Web3 not initialized",
          };
        }
      }

      const userRegistryContract = new ethers.Contract(
        this.contracts.userRegistry,
        USER_REGISTRY_ABI,
        this.signer!
      );

      // Register with smart contract
      const tx = await userRegistryContract.register(name, role);
      await tx.wait();

      const walletAddress = await this.signer!.getAddress();

      return {
        success: true,
        user: {
          walletAddress,
          name,
          role,
          isActive: true,
        },
      };
    } catch (error: any) {
      return {
        success: false,
        error: error.message || "Registration failed",
      };
    }
  }

  /**
   * Login with email and password
   */
  async loginWithEmail(
    email: string,
    password: string
  ): Promise<HybridAuthResult> {
    try {
      const response = await this.apiService.loginWithEmail({
        email,
        password,
      });

      if (!response.success) {
        return {
          success: false,
          error: response.message || "Login failed",
        };
      }

      return {
        success: true,
        user: response.data?.user,
      };
    } catch (error: any) {
      return {
        success: false,
        error: error.message || "Login failed",
      };
    }
  }

  /**
   * Import wallet to MetaMask (helper for auto-generated wallets)
   */
  async importWalletToMetaMask(privateKey: string): Promise<boolean> {
    try {
      if (!window.ethereum) {
        console.error("MetaMask not detected");
        return false;
      }

      // Note: This is a simplified version
      // In reality, users would manually import the private key
      alert(
        `To import your wallet to MetaMask:\n\n1. Open MetaMask\n2. Click "Import Account"\n3. Paste this private key: ${privateKey}\n\nKeep this private key safe!`
      );

      return true;
    } catch (error) {
      console.error("Failed to import wallet:", error);
      return false;
    }
  }

  /**
   * Get user's private key (for email users)
   */
  async getPrivateKey(
    password: string
  ): Promise<{ success: boolean; privateKey?: string; error?: string }> {
    try {
      const response = await this.apiService.getPrivateKey(password);

      if (!response.success) {
        return {
          success: false,
          error: response.message || "Failed to get private key",
        };
      }

      return {
        success: true,
        privateKey: response.data?.privateKey,
      };
    } catch (error: any) {
      return {
        success: false,
        error: error.message || "Failed to get private key",
      };
    }
  }

  /**
   * Link wallet to email account
   */
  async linkWalletToEmail(
    email: string,
    walletAddress: string
  ): Promise<boolean> {
    try {
      if (!this.signer) {
        const initialized = await this.initializeWeb3();
        if (!initialized) return false;
      }

      const authContract = new ethers.Contract(
        this.contracts.auth,
        AUTH_CONTRACT_ABI,
        this.signer!
      );

      const tx = await authContract.linkWallet(walletAddress, email);
      await tx.wait();

      return true;
    } catch (error) {
      console.error("Failed to link wallet:", error);
      return false;
    }
  }

  /**
   * Resend verification email
   */
  async resendVerificationEmail(
    email: string
  ): Promise<{ success: boolean; error?: string }> {
    try {
      const response = await this.apiService.resendVerification(email);
      return {
        success: response.success,
        error: response.success ? undefined : response.message,
      };
    } catch (error: any) {
      return {
        success: false,
        error: error.message || "Failed to resend verification",
      };
    }
  }

  /**
   * Request password reset
   */
  async requestPasswordReset(
    email: string
  ): Promise<{ success: boolean; error?: string }> {
    try {
      const response = await this.apiService.forgotPassword({ email });
      return {
        success: response.success,
        error: response.success ? undefined : response.message,
      };
    } catch (error: any) {
      return {
        success: false,
        error: error.message || "Failed to request password reset",
      };
    }
  }

  /**
   * Reset password with code
   */
  async resetPassword(
    email: string,
    code: string,
    newPassword: string
  ): Promise<{ success: boolean; error?: string }> {
    try {
      const response = await this.apiService.resetPassword({
        email,
        code,
        newPassword,
      });
      return {
        success: response.success,
        error: response.success ? undefined : response.message,
      };
    } catch (error: any) {
      return {
        success: false,
        error: error.message || "Failed to reset password",
      };
    }
  }

  /**
   * Get current user profile
   */
  async getCurrentUser(): Promise<UserProfile | null> {
    try {
      const response = await this.apiService.getProfile();
      return response.success ? response.data || null : null;
    } catch (error) {
      console.error("Failed to get current user:", error);
      return null;
    }
  }

  /**
   * Check if user is authenticated
   */
  isAuthenticated(): boolean {
    return this.apiService.isAuthenticated();
  }

  /**
   * Logout user
   */
  logout() {
    this.apiService.logout();
    this.provider = null;
    this.signer = null;
  }
}
