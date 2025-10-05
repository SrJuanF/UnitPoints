"use client"

import { useState, useCallback } from "react"
import { ethers } from "ethers"
import { useWallet } from "../core/use-wallet"
import UnitPointsTokenABI from "@/contracts/UnitPointsToken.json"
import { CONTRACT_ADDRESSES } from "@/lib/constants"

export function useAdmin() {
  const { provider, signer } = useWallet()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const getContract = useCallback(
    (needsSigner = false) => {
      if (!provider) return null
      const signerOrProvider = needsSigner && signer ? signer : provider
      return new ethers.Contract(CONTRACT_ADDRESSES.UPT_TOKEN, UnitPointsTokenABI.abi, signerOrProvider)
    },
    [provider, signer],
  )

  const mint = useCallback(
    async (to: string, amount: string) => {
      const contract = getContract(true)
      if (!contract) throw new Error("Contract not available")

      setLoading(true)
      setError(null)

      try {
        const amountWei = ethers.parseEther(amount)

        // Estimate gas
        const gasEstimate = await contract.mint.estimateGas(to, amountWei)
        console.log("[v0] Gas estimate for mint:", gasEstimate.toString())

        // Send transaction
        const tx = await contract.mint(to, amountWei, {
          gasLimit: (gasEstimate * 120n) / 100n,
        })

        console.log("[v0] Mint transaction sent:", tx.hash)

        const receipt = await tx.wait()
        console.log("[v0] Mint confirmed in block:", receipt.blockNumber)

        return {
          hash: tx.hash,
          blockNumber: receipt.blockNumber,
        }
      } catch (err: any) {
        const errorMessage = err.reason || err.message || "Mint failed"
        setError(errorMessage)
        console.error("[v0] Mint error:", err)
        throw new Error(errorMessage)
      } finally {
        setLoading(false)
      }
    },
    [getContract],
  )

  const burn = useCallback(
    async (from: string, amount: string) => {
      const contract = getContract(true)
      if (!contract) throw new Error("Contract not available")

      setLoading(true)
      setError(null)

      try {
        const amountWei = ethers.parseEther(amount)

        // Estimate gas
        const gasEstimate = await contract.burn.estimateGas(from, amountWei)
        console.log("[v0] Gas estimate for burn:", gasEstimate.toString())

        // Send transaction
        const tx = await contract.burn(from, amountWei, {
          gasLimit: (gasEstimate * 120n) / 100n,
        })

        console.log("[v0] Burn transaction sent:", tx.hash)

        const receipt = await tx.wait()
        console.log("[v0] Burn confirmed in block:", receipt.blockNumber)

        return {
          hash: tx.hash,
          blockNumber: receipt.blockNumber,
        }
      } catch (err: any) {
        const errorMessage = err.reason || err.message || "Burn failed"
        setError(errorMessage)
        console.error("[v0] Burn error:", err)
        throw new Error(errorMessage)
      } finally {
        setLoading(false)
      }
    },
    [getContract],
  )

  const pause = useCallback(async () => {
    const contract = getContract(true)
    if (!contract) throw new Error("Contract not available")

    setLoading(true)
    setError(null)

    try {
      // Estimate gas
      const gasEstimate = await contract.pause.estimateGas()
      console.log("[v0] Gas estimate for pause:", gasEstimate.toString())

      // Send transaction
      const tx = await contract.pause({
        gasLimit: (gasEstimate * 120n) / 100n,
      })

      console.log("[v0] Pause transaction sent:", tx.hash)

      const receipt = await tx.wait()
      console.log("[v0] Contract paused in block:", receipt.blockNumber)

      return {
        hash: tx.hash,
        blockNumber: receipt.blockNumber,
      }
    } catch (err: any) {
      const errorMessage = err.reason || err.message || "Pause failed"
      setError(errorMessage)
      console.error("[v0] Pause error:", err)
      throw new Error(errorMessage)
    } finally {
      setLoading(false)
    }
  }, [getContract])

  const unpause = useCallback(async () => {
    const contract = getContract(true)
    if (!contract) throw new Error("Contract not available")

    setLoading(true)
    setError(null)

    try {
      // Estimate gas
      const gasEstimate = await contract.unpause.estimateGas()
      console.log("[v0] Gas estimate for unpause:", gasEstimate.toString())

      // Send transaction
      const tx = await contract.unpause({
        gasLimit: (gasEstimate * 120n) / 100n,
      })

      console.log("[v0] Unpause transaction sent:", tx.hash)

      const receipt = await tx.wait()
      console.log("[v0] Contract unpaused in block:", receipt.blockNumber)

      return {
        hash: tx.hash,
        blockNumber: receipt.blockNumber,
      }
    } catch (err: any) {
      const errorMessage = err.reason || err.message || "Unpause failed"
      setError(errorMessage)
      console.error("[v0] Unpause error:", err)
      throw new Error(errorMessage)
    } finally {
      setLoading(false)
    }
  }, [getContract])

  return {
    loading,
    error,
    mint,
    burn,
    pause,
    unpause,
  }
}
