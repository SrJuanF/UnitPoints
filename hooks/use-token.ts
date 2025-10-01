"use client"

import { useState, useEffect, useCallback } from "react"
import { ethers } from "ethers"
import { useWallet } from "./use-wallet"
import { CONTRACT_ADDRESSES } from "@/lib/constants"
import UnitPointsTokenABI from "@/contracts/UnitPointsToken.json"
import { formatTokenAmount } from "@/lib/web3-utils"

export function useToken() {
  const { account, provider, signer } = useWallet()
  const [balance, setBalance] = useState<string>("0")
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const getContract = useCallback(() => {
    if (!signer) return null
    return new ethers.Contract(CONTRACT_ADDRESSES.UPT_TOKEN, UnitPointsTokenABI.abi, signer)
  }, [signer])

  const fetchBalance = useCallback(async () => {
    if (!account || !provider) return

    setIsLoading(true)
    setError(null)

    try {
      const contract = new ethers.Contract(CONTRACT_ADDRESSES.UPT_TOKEN, UnitPointsTokenABI.abi, provider)
      const balance = await contract.balanceOf(account)
      setBalance(formatTokenAmount(balance.toString()))
    } catch (err: any) {
      setError(err.message || "Failed to fetch balance")
      console.error("Balance fetch error:", err)
    } finally {
      setIsLoading(false)
    }
  }, [account, provider])

  const transfer = useCallback(
    async (to: string, amount: string) => {
      const contract = getContract()
      if (!contract) throw new Error("Wallet not connected")

      const tx = await contract.transfer(to, ethers.parseUnits(amount, 18))
      await tx.wait()
      await fetchBalance()
      return tx.hash
    },
    [getContract, fetchBalance],
  )

  useEffect(() => {
    if (account && provider) {
      fetchBalance()
    }
  }, [account, provider, fetchBalance])

  return {
    balance,
    isLoading,
    error,
    fetchBalance,
    transfer,
  }
}
