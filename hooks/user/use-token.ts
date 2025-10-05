"use client"

import { useState, useEffect, useCallback } from "react"
import { ethers } from "ethers"
import { useWallet } from "../core/use-wallet"
import UnitPointsTokenABI from "@/contracts/UnitPointsToken.json"
import { CONTRACT_ADDRESSES } from "@/lib/constants"

export function useToken() {
  const { provider, signer, account } = useWallet()
  const [balance, setBalance] = useState<string>("0")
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

  const fetchBalance = useCallback(async () => {
    if (!account) return

    const contract = getContract()
    if (!contract) return

    try {
      setLoading(true)
      setError(null)

      const bal = await contract.balanceOf(account)
      const formatted = ethers.formatEther(bal)
      setBalance(formatted)
      console.log("[v0] Token balance:", formatted)
    } catch (err: any) {
      const errorMessage = err.reason || err.message || "Failed to fetch balance"
      setError(errorMessage)
      console.error("[v0] Error fetching balance:", err)
    } finally {
      setLoading(false)
    }
  }, [account, getContract])

  const transfer = useCallback(
    async (to: string, amount: string) => {
      const contract = getContract(true)
      if (!contract) throw new Error("Contract not available")

      setLoading(true)
      setError(null)

      try {
        const amountWei = ethers.parseEther(amount)

        // Estimate gas
        const gasEstimate = await contract.transfer.estimateGas(to, amountWei)
        console.log("[v0] Gas estimate for transfer:", gasEstimate.toString())

        // Send transaction
        const tx = await contract.transfer(to, amountWei, {
          gasLimit: (gasEstimate * 120n) / 100n, // Add 20% buffer
        })

        console.log("[v0] Transfer transaction sent:", tx.hash)

        const receipt = await tx.wait()
        console.log("[v0] Transfer confirmed in block:", receipt.blockNumber)

        // Refresh balance
        await fetchBalance()

        return {
          hash: tx.hash,
          blockNumber: receipt.blockNumber,
        }
      } catch (err: any) {
        const errorMessage = err.reason || err.message || "Transfer failed"
        setError(errorMessage)
        console.error("[v0] Transfer error:", err)
        throw new Error(errorMessage)
      } finally {
        setLoading(false)
      }
    },
    [getContract, fetchBalance],
  )

  // Listen for Transfer events
  useEffect(() => {
    if (!provider || !account) return

    const contract = new ethers.Contract(CONTRACT_ADDRESSES.UPT_TOKEN, UnitPointsTokenABI.abi, provider)

    const handleTransfer = (from: string, to: string, value: bigint) => {
      if (from.toLowerCase() === account.toLowerCase() || to.toLowerCase() === account.toLowerCase()) {
        console.log("[v0] Transfer event detected, refreshing balance")
        fetchBalance()
      }
    }

    contract.on("Transfer", handleTransfer)

    return () => {
      contract.off("Transfer", handleTransfer)
    }
  }, [provider, account, fetchBalance])

  useEffect(() => {
    if (account) {
      fetchBalance()
    }
  }, [account, fetchBalance])

  return {
    balance,
    loading,
    error,
    transfer,
    fetchBalance,
  }
}
