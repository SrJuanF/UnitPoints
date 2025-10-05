"use client"

import { useState, useCallback } from "react"
import { ethers } from "ethers"
import { useWallet } from "../core/use-wallet"
import EventsABI from "@/contracts/Events.json"
import { CONTRACT_ADDRESSES } from "@/lib/constants"

export function useCompanyEvents() {
  const { provider, signer, account } = useWallet()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const getContract = useCallback(
    (needsSigner = false) => {
      if (!provider) return null
      const signerOrProvider = needsSigner && signer ? signer : provider
      return new ethers.Contract(CONTRACT_ADDRESSES.EVENTS, EventsABI.abi, signerOrProvider)
    },
    [provider, signer],
  )

  const createEvent = useCallback(
    async (name: string, description: string, startDate: number, endDate: number, image?: string) => {
      console.log("[v0] Creating event:", { name, description, startDate, endDate, account })

      if (!account) {
        throw new Error("Please connect your wallet first")
      }

      const contract = getContract(true)
      if (!contract) throw new Error("Contract not available")

      setLoading(true)
      setError(null)

      try {
        // Estimate gas
        const gasEstimate = await contract.createEvent.estimateGas(name, description, startDate, endDate, image || "")
        console.log("[v0] Gas estimate for createEvent:", gasEstimate.toString())

        // Send transaction
        const tx = await contract.createEvent(name, description, startDate, endDate, image || "", {
          gasLimit: (gasEstimate * 120n) / 100n,
        })

        console.log("[v0] Create event transaction sent:", tx.hash)

        const receipt = await tx.wait()
        console.log("[v0] Event created in block:", receipt.blockNumber)

        // Parse event to get event ID
        const event = receipt.logs.find((log: any) => {
          try {
            const parsed = contract.interface.parseLog(log)
            return parsed?.name === "EventCreated"
          } catch {
            return false
          }
        })

        let eventId
        if (event) {
          const parsed = contract.interface.parseLog(event)
          eventId = parsed?.args?.eventId
          console.log("[v0] New event ID:", eventId?.toString())
        }

        return {
          hash: tx.hash,
          blockNumber: receipt.blockNumber,
          eventId: eventId?.toString(),
        }
      } catch (err: any) {
        const errorMessage = err.reason || err.message || "Failed to create event"
        setError(errorMessage)
        console.error("[v0] Create event error:", err)
        throw new Error(errorMessage)
      } finally {
        setLoading(false)
      }
    },
    [account, getContract],
  )

  const updateEvent = useCallback(
    async (eventId: number, name: string, description: string, startDate: number, endDate: number, image?: string) => {
      console.log("[v0] Updating event:", { eventId, name, description, startDate, endDate })

      const contract = getContract(true)
      if (!contract) throw new Error("Contract not available")

      setLoading(true)
      setError(null)

      try {
        // Estimate gas
        const gasEstimate = await contract.updateEvent.estimateGas(
          eventId,
          name,
          description,
          startDate,
          endDate,
          image || "",
        )
        console.log("[v0] Gas estimate for updateEvent:", gasEstimate.toString())

        // Send transaction
        const tx = await contract.updateEvent(eventId, name, description, startDate, endDate, image || "", {
          gasLimit: (gasEstimate * 120n) / 100n,
        })

        console.log("[v0] Update event transaction sent:", tx.hash)

        const receipt = await tx.wait()
        console.log("[v0] Event updated in block:", receipt.blockNumber)

        return {
          hash: tx.hash,
          blockNumber: receipt.blockNumber,
        }
      } catch (err: any) {
        const errorMessage = err.reason || err.message || "Failed to update event"
        setError(errorMessage)
        console.error("[v0] Update event error:", err)
        throw new Error(errorMessage)
      } finally {
        setLoading(false)
      }
    },
    [getContract],
  )

  const addActivity = useCallback(
    async (eventId: number, name: string, description: string, activityType: number, rewardAmount: number) => {
      console.log("[v0] Adding activity:", { eventId, name, description, activityType, rewardAmount, account })

      if (!account) {
        throw new Error("Please connect your wallet first")
      }

      const contract = getContract(true)
      if (!contract) throw new Error("Contract not available")

      setLoading(true)
      setError(null)

      try {
        // Estimate gas
        const gasEstimate = await contract.addActivity.estimateGas(
          eventId,
          name,
          description,
          activityType,
          rewardAmount,
        )
        console.log("[v0] Gas estimate for addActivity:", gasEstimate.toString())

        // Send transaction
        const tx = await contract.addActivity(eventId, name, description, activityType, rewardAmount, {
          gasLimit: (gasEstimate * 120n) / 100n,
        })

        console.log("[v0] Add activity transaction sent:", tx.hash)

        const receipt = await tx.wait()
        console.log("[v0] Activity added in block:", receipt.blockNumber)

        // Parse event to get activity ID
        const event = receipt.logs.find((log: any) => {
          try {
            const parsed = contract.interface.parseLog(log)
            return parsed?.name === "ActivityAdded"
          } catch {
            return false
          }
        })

        let activityId
        if (event) {
          const parsed = contract.interface.parseLog(event)
          activityId = parsed?.args?.activityId
          console.log("[v0] New activity ID:", activityId?.toString())
        }

        return {
          hash: tx.hash,
          blockNumber: receipt.blockNumber,
          activityId: activityId?.toString(),
        }
      } catch (err: any) {
        const errorMessage = err.reason || err.message || "Failed to add activity"
        setError(errorMessage)
        console.error("[v0] Add activity error:", err)
        throw new Error(errorMessage)
      } finally {
        setLoading(false)
      }
    },
    [account, getContract],
  )

  return {
    loading,
    error,
    createEvent,
    updateEvent,
    addActivity,
  }
}
