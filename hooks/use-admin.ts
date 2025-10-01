"use client"

import { useCallback, useState } from "react"
import { ethers } from "ethers"
import { useWallet } from "./use-wallet"
import { CONTRACT_ADDRESSES } from "@/lib/constants"
import UnitPointsTokenABI from "@/contracts/UnitPointsToken.json"

export function useAdmin() {
  const { signer } = useWallet()
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const getContract = useCallback(() => {
    if (!signer) return null
    return new ethers.Contract(CONTRACT_ADDRESSES.UPT_TOKEN, UnitPointsTokenABI.abi, signer)
  }, [signer])

  const rewardUser = useCallback(
    async (userAddress: string, amount: string, reason: string) => {
      setIsLoading(true)
      setError(null)

      try {
        const contract = getContract()
        if (!contract) throw new Error("Wallet not connected")

        const tx = await contract.mint(userAddress, ethers.parseUnits(amount, 18), reason)
        const receipt = await tx.wait()

        return {
          hash: tx.hash,
          events: receipt.logs,
        }
      } catch (err: any) {
        setError(err.message || "Failed to reward user")
        throw err
      } finally {
        setIsLoading(false)
      }
    },
    [getContract],
  )

  const penalizeUser = useCallback(
    async (userAddress: string, amount: string, reason: string) => {
      setIsLoading(true)
      setError(null)

      try {
        const contract = getContract()
        if (!contract) throw new Error("Wallet not connected")

        const tx = await contract.burn(userAddress, ethers.parseUnits(amount, 18), reason)
        const receipt = await tx.wait()

        return {
          hash: tx.hash,
          events: receipt.logs,
        }
      } catch (err: any) {
        setError(err.message || "Failed to penalize user")
        throw err
      } finally {
        setIsLoading(false)
      }
    },
    [getContract],
  )

  return {
    rewardUser,
    penalizeUser,
    isLoading,
    error,
  }
}
