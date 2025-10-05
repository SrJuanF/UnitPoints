"use client"

import { useState, useEffect, useCallback } from "react"
import { ethers } from "ethers"
import { useWallet } from "../core/use-wallet"
import DAOABI from "@/contracts/DAO.json"
import { CONTRACT_ADDRESSES } from "@/lib/constants"

export interface Proposal {
  id: number
  eventId: number
  description: string
  proposer: string
  forVotes: number
  againstVotes: number
  executed: boolean
  deadline: number
  createdAt: number
}

export function useDAO() {
  const { provider, signer, account } = useWallet()
  const [proposals, setProposals] = useState<Proposal[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const getContract = useCallback(
    (needsSigner = false) => {
      if (!provider) return null
      const signerOrProvider = needsSigner && signer ? signer : provider
      return new ethers.Contract(CONTRACT_ADDRESSES.DAO, DAOABI.abi, signerOrProvider)
    },
    [provider, signer],
  )

  const fetchProposals = useCallback(
    async (eventId?: number) => {
      const contract = getContract()
      if (!contract) return

      try {
        setLoading(true)
        setError(null)

        const proposalCount = await contract.proposalCount()
        console.log("[v0] Total proposals:", proposalCount.toString())

        const proposalsData: Proposal[] = []
        for (let i = 0; i < proposalCount; i++) {
          const proposal = await contract.proposals(i)

          // Filter by eventId if provided
          if (eventId !== undefined && Number(proposal.eventId) !== eventId) {
            continue
          }

          proposalsData.push({
            id: i,
            eventId: Number(proposal.eventId),
            description: proposal.description,
            proposer: proposal.proposer,
            forVotes: Number(ethers.formatEther(proposal.forVotes)),
            againstVotes: Number(ethers.formatEther(proposal.againstVotes)),
            executed: proposal.executed,
            deadline: Number(proposal.deadline),
            createdAt: Number(proposal.createdAt),
          })
        }

        setProposals(proposalsData)
        console.log("[v0] Fetched proposals:", proposalsData.length)
      } catch (err: any) {
        const errorMessage = err.reason || err.message || "Failed to fetch proposals"
        setError(errorMessage)
        console.error("[v0] Error fetching proposals:", err)
      } finally {
        setLoading(false)
      }
    },
    [getContract],
  )

  const createProposal = useCallback(
    async (eventId: number, description: string) => {
      const contract = getContract(true)
      if (!contract) throw new Error("Contract not available")

      setLoading(true)
      setError(null)

      try {
        // Estimate gas
        const gasEstimate = await contract.createProposal.estimateGas(eventId, description)
        console.log("[v0] Gas estimate for createProposal:", gasEstimate.toString())

        // Send transaction
        const tx = await contract.createProposal(eventId, description, {
          gasLimit: (gasEstimate * 120n) / 100n,
        })

        console.log("[v0] Create proposal transaction sent:", tx.hash)

        const receipt = await tx.wait()
        console.log("[v0] Proposal created in block:", receipt.blockNumber)

        // Parse event to get proposal ID
        const event = receipt.logs.find((log: any) => {
          try {
            const parsed = contract.interface.parseLog(log)
            return parsed?.name === "ProposalCreated"
          } catch {
            return false
          }
        })

        let proposalId
        if (event) {
          const parsed = contract.interface.parseLog(event)
          proposalId = parsed?.args?.proposalId
          console.log("[v0] New proposal ID:", proposalId?.toString())
        }

        // Refresh proposals
        await fetchProposals()

        return {
          hash: tx.hash,
          blockNumber: receipt.blockNumber,
          proposalId: proposalId?.toString(),
        }
      } catch (err: any) {
        const errorMessage = err.reason || err.message || "Failed to create proposal"
        setError(errorMessage)
        console.error("[v0] Create proposal error:", err)
        throw new Error(errorMessage)
      } finally {
        setLoading(false)
      }
    },
    [getContract, fetchProposals],
  )

  const vote = useCallback(
    async (proposalId: number, support: boolean) => {
      const contract = getContract(true)
      if (!contract) throw new Error("Contract not available")

      setLoading(true)
      setError(null)

      try {
        // Estimate gas
        const gasEstimate = await contract.vote.estimateGas(proposalId, support)
        console.log("[v0] Gas estimate for vote:", gasEstimate.toString())

        // Send transaction
        const tx = await contract.vote(proposalId, support, {
          gasLimit: (gasEstimate * 120n) / 100n,
        })

        console.log("[v0] Vote transaction sent:", tx.hash)

        const receipt = await tx.wait()
        console.log("[v0] Vote confirmed in block:", receipt.blockNumber)

        // Refresh proposals
        await fetchProposals()

        return {
          hash: tx.hash,
          blockNumber: receipt.blockNumber,
        }
      } catch (err: any) {
        const errorMessage = err.reason || err.message || "Failed to vote"
        setError(errorMessage)
        console.error("[v0] Vote error:", err)
        throw new Error(errorMessage)
      } finally {
        setLoading(false)
      }
    },
    [getContract, fetchProposals],
  )

  const hasVoted = useCallback(
    async (proposalId: number, voter: string): Promise<boolean> => {
      const contract = getContract()
      if (!contract) return false

      try {
        return await contract.hasVoted(proposalId, voter)
      } catch (err: any) {
        console.error("[v0] Error checking vote status:", err)
        return false
      }
    },
    [getContract],
  )

  // Listen for DAO events
  useEffect(() => {
    if (!provider) return

    const contract = new ethers.Contract(CONTRACT_ADDRESSES.DAO, DAOABI.abi, provider)

    const handleProposalCreated = () => {
      console.log("[v0] ProposalCreated event detected")
      fetchProposals()
    }

    const handleVoteCast = () => {
      console.log("[v0] VoteCast event detected")
      fetchProposals()
    }

    contract.on("ProposalCreated", handleProposalCreated)
    contract.on("VoteCast", handleVoteCast)

    return () => {
      contract.off("ProposalCreated", handleProposalCreated)
      contract.off("VoteCast", handleVoteCast)
    }
  }, [provider, fetchProposals])

  useEffect(() => {
    if (provider) {
      fetchProposals()
    }
  }, [provider, fetchProposals])

  return {
    proposals,
    loading,
    error,
    createProposal,
    vote,
    hasVoted,
    fetchProposals,
  }
}
