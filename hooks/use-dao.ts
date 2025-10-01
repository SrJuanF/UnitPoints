"use client"

import { useCallback, useState } from "react"
import { ethers } from "ethers"
import { useWallet } from "./use-wallet"
import { CONTRACT_ADDRESSES } from "@/lib/constants"
import DAOABI from "@/contracts/DAO.json"

export function useDAO() {
  const { signer } = useWallet()
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const getContract = useCallback(() => {
    if (!signer) return null
    return new ethers.Contract(CONTRACT_ADDRESSES.DAO, DAOABI.abi, signer)
  }, [signer])

  const createProposal = useCallback(
    async (title: string, description: string, duration: number) => {
      setIsLoading(true)
      setError(null)

      try {
        const contract = getContract()
        if (!contract) throw new Error("Wallet not connected")

        const tx = await contract.createProposal(title, description, duration)
        const receipt = await tx.wait()

        return {
          hash: tx.hash,
          events: receipt.logs,
        }
      } catch (err: any) {
        setError(err.message || "Failed to create proposal")
        throw err
      } finally {
        setIsLoading(false)
      }
    },
    [getContract],
  )

  const vote = useCallback(
    async (proposalId: number, support: boolean) => {
      setIsLoading(true)
      setError(null)

      try {
        const contract = getContract()
        if (!contract) throw new Error("Wallet not connected")

        const tx = await contract.vote(proposalId, support)
        const receipt = await tx.wait()

        return {
          hash: tx.hash,
          events: receipt.logs,
        }
      } catch (err: any) {
        setError(err.message || "Failed to vote")
        throw err
      } finally {
        setIsLoading(false)
      }
    },
    [getContract],
  )

  return {
    createProposal,
    vote,
    isLoading,
    error,
  }
}
