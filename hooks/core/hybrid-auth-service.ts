// Complete authentication service for hybrid auth
"use client"

import { ethers } from "ethers"

export interface AuthResult {
  success: boolean
  user?: {
    id: string
    email: string
    name: string
    role: "admin" | "company" | "user"
    walletAddress: string
    isEmailAccount: boolean
  }
  error?: string
  needsRegistration?: boolean
  needsMetaMaskImport?: boolean
  privateKey?: string // Only for email-created accounts
}

export interface RegistrationData {
  name: string
  email: string
  role: "user" | "company"
  password?: string // For email signup
}

export class HybridAuthService {
  private apiBaseUrl: string
  private contractAddresses: {
    auth: string
    userRegistry: string
  }

  constructor(apiBaseUrl: string, contractAddresses: { auth: string, userRegistry: string }) {
    this.apiBaseUrl = apiBaseUrl
    this.contractAddresses = contractAddresses
  }

  // MetaMask direct login flow
  async loginWithMetaMask(walletAddress: string, provider: ethers.BrowserProvider): Promise<AuthResult> {
    try {
      // Check if wallet is registered in smart contract
      const userRegistryContract = new ethers.Contract(
        this.contractAddresses.userRegistry,
        [], // UserRegistry ABI
        provider
      )

      const authContract = new ethers.Contract(
        this.contractAddresses.auth,
        [], // Auth ABI  
        provider
      )

      // Check registration status
      const isRegisteredUser = await userRegistryContract.isRegisteredUser(walletAddress)
      const isRegisteredCompany = await userRegistryContract.isRegisteredCompany(walletAddress)

      if (!isRegisteredUser && !isRegisteredCompany) {
        return {
          success: false,
          needsRegistration: true,
          error: "Wallet not registered. Please complete registration."
        }
      }

      // Get user profile and role
      let profile: any
      let role: "admin" | "company" | "user" = "user"

      if (isRegisteredUser) {
        profile = await userRegistryContract.users(walletAddress)
        if (await authContract.isAdmin(walletAddress)) role = "admin"
        else if (await authContract.isUser(walletAddress)) role = "user"
      } else {
        profile = await userRegistryContract.companies(walletAddress) 
        role = "company"
      }

      return {
        success: true,
        user: {
          id: walletAddress,
          email: profile.email || "",
          name: profile.name,
          role,
          walletAddress,
          isEmailAccount: false,
        }
      }

    } catch (error: any) {
      return {
        success: false,
        error: error.message || "MetaMask login failed"
      }
    }
  }

  // Email/Password signup with auto-generated wallet
  async signupWithEmail(data: RegistrationData): Promise<AuthResult> {
    try {
      const response = await fetch(`${this.apiBaseUrl}/auth/signup-email`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })

      const result = await response.json()

      if (!result.success) {
        return {
          success: false,
          error: result.error || "Signup failed"
        }
      }

      return {
        success: true,
        user: {
          id: result.walletAddress,
          email: data.email,
          name: data.name,
          role: data.role,
          walletAddress: result.walletAddress,
          isEmailAccount: true,
        },
        needsMetaMaskImport: true,
        privateKey: result.privateKey, // For wallet import
      }

    } catch (error: any) {
      return {
        success: false,
        error: error.message || "Network error during signup"
      }
    }
  }

  // Email/Password login
  async loginWithEmail(email: string, password: string): Promise<AuthResult> {
    try {
      const response = await fetch(`${this.apiBaseUrl}/auth/login-email`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      })

      const result = await response.json()

      if (!result.success) {
        return {
          success: false,
          error: result.error || "Invalid credentials"
        }
      }

      return {
        success: true,
        user: {
          id: result.walletAddress,
          email: result.userProfile.email,
          name: result.userProfile.name,
          role: result.userProfile.role,
          walletAddress: result.walletAddress,
          isEmailAccount: true,
        },
        privateKey: result.privateKey, // For wallet import
      }

    } catch (error: any) {
      return {
        success: false,
        error: error.message || "Network error during login"
      }
    }
  }

  // Register user with MetaMask (after connecting wallet)
  async registerWithMetaMask(
    data: RegistrationData, 
    walletAddress: string, 
    signer: ethers.JsonRpcSigner
  ): Promise<AuthResult> {
    try {
      const userRegistryContract = new ethers.Contract(
        this.contractAddresses.userRegistry,
        [], // UserRegistry ABI
        signer
      )

      const authContract = new ethers.Contract(
        this.contractAddresses.auth,
        [], // Auth ABI
        signer
      )

      let tx: any

      if (data.role === "user") {
        // Register as user
        tx = await userRegistryContract.registerUser(data.name, data.email)
        await tx.wait()
        
        // Grant user role
        const grantTx = await authContract.grantRole(walletAddress, 3) // USER_ROLE
        await grantTx.wait()
      } else {
        // Register as company
        tx = await userRegistryContract.registerCompany(data.name, data.email || "")
        await tx.wait()
        
        // Grant company role  
        const grantTx = await authContract.grantRole(walletAddress, 2) // COMPANY_ROLE
        await grantTx.wait()
      }

      return {
        success: true,
        user: {
          id: walletAddress,
          email: data.email,
          name: data.name,
          role: data.role === "user" ? "user" : "company",
          walletAddress,
          isEmailAccount: false,
        }
      }

    } catch (error: any) {
      return {
        success: false,
        error: error.message || "Registration failed"
      }
    }
  }

  // Import wallet to MetaMask (for email-created accounts)
  async importWalletToMetaMask(privateKey: string): Promise<boolean> {
    try {
      if (!window.ethereum) {
        throw new Error("MetaMask not installed")
      }

      // Guide user through wallet import
      const wallet = new ethers.Wallet(privateKey)
      
      // You could show a modal with instructions or implement programmatic import
      alert(`Please import this wallet to MetaMask:\n\nPrivate Key: ${privateKey}\nAddress: ${wallet.address}`)
      
      return true
    } catch (error) {
      console.error("Failed to import wallet:", error)
      return false
    }
  }

  // Verify email-password combination
  async verifyEmailCredentials(email: string, password: string): Promise<{ valid: boolean, walletAddress?: string }> {
    try {
      const response = await fetch(`${this.apiBaseUrl}/auth/verify-email`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      })

      const result = await response.json()
      return {
        valid: result.success,
        walletAddress: result.walletAddress
      }
    } catch (error) {
      return { valid: false }
    }
  }
}