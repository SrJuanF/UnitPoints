"use client"

import { useCallback, useState } from "react"
import { ethers } from "ethers"
import { useWallet } from "./use-wallet"
import { CONTRACT_ADDRESSES } from "@/lib/constants"
import SwapABI from "@/contracts/Swap.json"

export function useSwap() {
  const { signer } = useWallet()
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const getContract = useCallback(() => {
    if (!signer) return null
    return new ethers.Contract(CONTRACT_ADDRESSES.SWAP, SwapABI.abi, signer)
  }, [signer])

  const swapPASForUPT = useCallback(
    async (pasAmount: string) => {
      setIsLoading(true)
      setError(null)

      try {
        const contract = getContract()
        if (!contract) throw new Error("Wallet not connected")

        const tx = await contract.swapPASForUPT(ethers.parseUnits(pasAmount, 18), {
          value: ethers.parseUnits(pasAmount, 18),
        })
        const receipt = await tx.wait()

        return {
          hash: tx.hash,
          events: receipt.logs,
        }
      } catch (err: any) {
        setError(err.message || "Failed to swap")
        throw err
      } finally {
        setIsLoading(false)
      }
    },
    [getContract],
  )

  const swapUPTForPAS = useCallback(
    async (uptAmount: string) => {
      setIsLoading(true)
      setError(null)

      try {
        const contract = getContract()
        if (!contract) throw new Error("Wallet not connected")

        const tx = await contract.swapUPTForPAS(ethers.parseUnits(uptAmount, 18))
        const receipt = await tx.wait()

        return {
          hash: tx.hash,
          events: receipt.logs,
        }
      } catch (err: any) {
        setError(err.message || "Failed to swap")
        throw err
      } finally {
        setIsLoading(false)
      }
    },
    [getContract],
  )

  return {
    swapPASForUPT,
    swapUPTForPAS,
    isLoading,
    error,
  }
}
