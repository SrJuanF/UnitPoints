"use client"

import { useState, useEffect, useCallback } from "react"
import { ethers } from "ethers"
import { useWallet } from "../core/use-wallet"
import EventsABI from "@/contracts/Events.json"
import { CONTRACT_ADDRESSES } from "@/lib/constants"

export interface Event {
  id: number
  name: string
  description: string
  company: string
  startDate: number
  endDate: number
  isActive: boolean
  image?: string
  totalRewards?: number
}

export interface Activity {
  id: number
  eventId: number
  name: string
  description: string
  activityType: number // 0: Redeem, 1: Earn, 2: Vote
  rewardAmount: number
  isActive: boolean
}

export function useEvents() {
  const { provider, signer } = useWallet()
  const [events, setEvents] = useState<Event[]>([])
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

  const fetchEvents = useCallback(async () => {
    const contract = getContract()
    if (!contract) return

    try {
      setLoading(true)
      setError(null)

      const eventCount = await contract.eventCount()
      console.log("[v0] Total events:", eventCount.toString())

      const eventsData: Event[] = []
      for (let i = 0; i < eventCount; i++) {
        const event = await contract.events(i)
        eventsData.push({
          id: i,
          name: event.name,
          description: event.description,
          company: event.company,
          startDate: Number(event.startDate),
          endDate: Number(event.endDate),
          isActive: event.isActive,
          image: event.image || "/community-event.png",
          totalRewards: Number(event.totalRewards || 0),
        })
      }

      setEvents(eventsData)
      console.log("[v0] Fetched events:", eventsData.length)
    } catch (err: any) {
      const errorMessage = err.reason || err.message || "Failed to fetch events"
      setError(errorMessage)
      console.error("[v0] Error fetching events:", err)
    } finally {
      setLoading(false)
    }
  }, [getContract])

  const subscribeToEvent = useCallback(
    async (eventId: number) => {
      const contract = getContract(true)
      if (!contract) throw new Error("Contract not available")

      setLoading(true)
      setError(null)

      try {
        // Estimate gas
        const gasEstimate = await contract.subscribeToEvent.estimateGas(eventId)
        console.log("[v0] Gas estimate for subscribeToEvent:", gasEstimate.toString())

        // Send transaction
        const tx = await contract.subscribeToEvent(eventId, {
          gasLimit: (gasEstimate * 120n) / 100n,
        })

        console.log("[v0] Subscribe transaction sent:", tx.hash)

        const receipt = await tx.wait()
        console.log("[v0] Subscribed in block:", receipt.blockNumber)

        return {
          hash: tx.hash,
          blockNumber: receipt.blockNumber,
        }
      } catch (err: any) {
        const errorMessage = err.reason || err.message || "Failed to subscribe"
        setError(errorMessage)
        console.error("[v0] Subscribe error:", err)
        throw new Error(errorMessage)
      } finally {
        setLoading(false)
      }
    },
    [getContract],
  )

  const participateInActivity = useCallback(
    async (activityId: number, qrCode: string) => {
      const contract = getContract(true)
      if (!contract) throw new Error("Contract not available")

      setLoading(true)
      setError(null)

      try {
        // Estimate gas
        const gasEstimate = await contract.participateInActivity.estimateGas(activityId, qrCode)
        console.log("[v0] Gas estimate for participateInActivity:", gasEstimate.toString())

        // Send transaction
        const tx = await contract.participateInActivity(activityId, qrCode, {
          gasLimit: (gasEstimate * 120n) / 100n,
        })

        console.log("[v0] Participate transaction sent:", tx.hash)

        const receipt = await tx.wait()
        console.log("[v0] Participation confirmed in block:", receipt.blockNumber)

        return {
          hash: tx.hash,
          blockNumber: receipt.blockNumber,
        }
      } catch (err: any) {
        const errorMessage = err.reason || err.message || "Failed to participate"
        setError(errorMessage)
        console.error("[v0] Participate error:", err)
        throw new Error(errorMessage)
      } finally {
        setLoading(false)
      }
    },
    [getContract],
  )

  const getEventActivities = useCallback(
    async (eventId: number): Promise<Activity[]> => {
      const contract = getContract()
      if (!contract) return []

      try {
        const activities = await contract.getEventActivities(eventId)
        return activities.map((a: any) => ({
          id: Number(a.id),
          eventId: Number(a.eventId),
          name: a.name,
          description: a.description,
          activityType: Number(a.activityType),
          rewardAmount: Number(a.rewardAmount),
          isActive: a.isActive,
        }))
      } catch (err: any) {
        console.error("[v0] Error fetching activities:", err)
        return []
      }
    },
    [getContract],
  )

  const getUserSubscriptions = useCallback(
    async (userAddress: string): Promise<number[]> => {
      const contract = getContract()
      if (!contract) return []

      try {
        const subscriptions = await contract.getUserSubscriptions(userAddress)
        return subscriptions.map((id: any) => Number(id))
      } catch (err: any) {
        console.error("[v0] Error fetching subscriptions:", err)
        return []
      }
    },
    [getContract],
  )

  // Listen for Events contract events
  useEffect(() => {
    if (!provider) return

    const contract = new ethers.Contract(CONTRACT_ADDRESSES.EVENTS, EventsABI.abi, provider)

    const handleEventCreated = () => {
      console.log("[v0] EventCreated event detected")
      fetchEvents()
    }

    const handleEventUpdated = () => {
      console.log("[v0] EventUpdated event detected")
      fetchEvents()
    }

    contract.on("EventCreated", handleEventCreated)
    contract.on("EventUpdated", handleEventUpdated)

    return () => {
      contract.off("EventCreated", handleEventCreated)
      contract.off("EventUpdated", handleEventUpdated)
    }
  }, [provider, fetchEvents])

  useEffect(() => {
    if (provider) {
      fetchEvents()
    }
  }, [provider, fetchEvents])

  return {
    events,
    loading,
    error,
    subscribeToEvent,
    participateInActivity,
    getEventActivities,
    getUserSubscriptions,
    fetchEvents,
  }
}
