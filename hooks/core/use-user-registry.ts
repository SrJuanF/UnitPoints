"use client"

import { useState, useCallback } from "react"
import { ethers } from "ethers"
import { useWallet } from "./use-wallet"
import UserRegistryABI from "@/contracts/UserRegistry.json"
import { CONTRACT_ADDRESSES } from "@/lib/constants"

export type UserRole = "user" | "company"

export interface UserProfile {
  isRegistered: boolean
  role: UserRole
  name: string
  email: string
  registeredAt: number
}

export function useUserRegistry() {
  const { provider, signer } = useWallet()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const getContract = useCallback(
    (needsSigner = false) => {
      if (!provider) return null
      const signerOrProvider = needsSigner && signer ? signer : provider
      return new ethers.Contract(CONTRACT_ADDRESSES.USER_REGISTRY, UserRegistryABI.abi, signerOrProvider)
    },
    [provider, signer],
  )

  const isRegistered = useCallback(
    async (address: string): Promise<boolean> => {
      const contract = getContract()
      if (!contract) return false

      try {
        return await contract.isRegistered(address)
      } catch (err: any) {
        console.error("[v0] Error checking registration:", err)
        return false
      }
    },
    [getContract],
  )

  const getUserProfile = useCallback(
    async (address: string): Promise<UserProfile | null> => {
      const contract = getContract()
      if (!contract) return null

      try {
        const profile = await contract.users(address)
        return {
          isRegistered: profile.isRegistered,
          role: profile.role === 0 ? "user" : "company",
          name: profile.name,
          email: profile.email,
          registeredAt: Number(profile.registeredAt),
        }
      } catch (err: any) {
        console.error("[v0] Error fetching profile:", err)
        return null
      }
    },
    [getContract],
  )

  const registerUser = useCallback(
    async (name: string, email: string, role: UserRole) => {
      const contract = getContract(true)
      if (!contract) throw new Error("Contract not available")

      setLoading(true)
      setError(null)

      try {
        const roleValue = role === "user" ? 0 : 1

        // Estimate gas
        const gasEstimate = await contract.registerUser.estimateGas(name, email, roleValue)
        console.log("[v0] Gas estimate for registerUser:", gasEstimate.toString())

        // Send transaction
        const tx = await contract.registerUser(name, email, roleValue, {
          gasLimit: (gasEstimate * 120n) / 100n,
        })

        console.log("[v0] Register transaction sent:", tx.hash)

        const receipt = await tx.wait()
        console.log("[v0] User registered in block:", receipt.blockNumber)

        return {
          hash: tx.hash,
          blockNumber: receipt.blockNumber,
        }
      } catch (err: any) {
        const errorMessage = err.reason || err.message || "Registration failed"
        setError(errorMessage)
        console.error("[v0] Registration error:", err)
        throw new Error(errorMessage)
      } finally {
        setLoading(false)
      }
    },
    [getContract],
  )

  const updateProfile = useCallback(
    async (name: string, email: string) => {
      const contract = getContract(true)
      if (!contract) throw new Error("Contract not available")

      setLoading(true)
      setError(null)

      try {
        // Estimate gas
        const gasEstimate = await contract.updateProfile.estimateGas(name, email)
        console.log("[v0] Gas estimate for updateProfile:", gasEstimate.toString())

        // Send transaction
        const tx = await contract.updateProfile(name, email, {
          gasLimit: (gasEstimate * 120n) / 100n,
        })

        console.log("[v0] Update profile transaction sent:", tx.hash)

        const receipt = await tx.wait()
        console.log("[v0] Profile updated in block:", receipt.blockNumber)

        return {
          hash: tx.hash,
          blockNumber: receipt.blockNumber,
        }
      } catch (err: any) {
        const errorMessage = err.reason || err.message || "Update failed"
        setError(errorMessage)
        console.error("[v0] Update profile error:", err)
        throw new Error(errorMessage)
      } finally {
        setLoading(false)
      }
    },
    [getContract],
  )

  return {
    loading,
    error,
    isRegistered,
    getUserProfile,
    registerUser,
    updateProfile,
  }
}
