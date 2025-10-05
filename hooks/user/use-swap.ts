"use client"

import { useState, useCallback } from "react"
import { ethers } from "ethers"
import { useWallet } from "../core/use-wallet"
import SwapABI from "@/contracts/Swap.json"
import { CONTRACT_ADDRESSES } from "@/lib/constants"

export function useSwap() {
  const { provider, signer } = useWallet()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const getContract = useCallback(
    (needsSigner = false) => {
      if (!provider) return null
      const signerOrProvider = needsSigner && signer ? signer : provider
      return new ethers.Contract(CONTRACT_ADDRESSES.SWAP, SwapABI.abi, signerOrProvider)
    },
    [provider, signer],
  )

  const getExchangeRate = useCallback(async (): Promise<number> => {
    const contract = getContract()
    if (!contract) return 0

    try {
      const rate = await contract.exchangeRate()
      return Number(ethers.formatEther(rate))
    } catch (err: any) {
      console.error("[v0] Error fetching exchange rate:", err)
      return 0
    }
  }, [getContract])

  const swapTokens = useCallback(
    async (amount: string, fromToken: "UPT" | "DOT") => {
      const contract = getContract(true)
      if (!contract) throw new Error("Contract not available")

      setLoading(true)
      setError(null)

      try {
        const amountWei = ethers.parseEther(amount)

        let tx
        if (fromToken === "UPT") {
          // Estimate gas for UPT to DOT swap
          const gasEstimate = await contract.swapUPTtoDOT.estimateGas(amountWei)
          console.log("[v0] Gas estimate for swapUPTtoDOT:", gasEstimate.toString())

          tx = await contract.swapUPTtoDOT(amountWei, {
            gasLimit: (gasEstimate * 120n) / 100n,
          })
        } else {
          // Estimate gas for DOT to UPT swap
          const gasEstimate = await contract.swapDOTtoUPT.estimateGas({ value: amountWei })
          console.log("[v0] Gas estimate for swapDOTtoUPT:", gasEstimate.toString())

          tx = await contract.swapDOTtoUPT({
            value: amountWei,
            gasLimit: (gasEstimate * 120n) / 100n,
          })
        }

        console.log("[v0] Swap transaction sent:", tx.hash)

        const receipt = await tx.wait()
        console.log("[v0] Swap confirmed in block:", receipt.blockNumber)

        return {
          hash: tx.hash,
          blockNumber: receipt.blockNumber,
        }
      } catch (err: any) {
        const errorMessage = err.reason || err.message || "Swap failed"
        setError(errorMessage)
        console.error("[v0] Swap error:", err)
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
    swapTokens,
    getExchangeRate,
  }
}
