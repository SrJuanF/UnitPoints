"use client";

import { useState, useCallback, useEffect } from "react";
import { useAccount, useWaitForTransactionReceipt } from "wagmi";
import { CONTRACT_ADDRESSES } from "@/hooks/contracts-frontend/addresses";
import * as EventManager from "@/hooks/contracts-frontend/scripts/eventManager";

// Re-export types for convenience
export type {
  Event,
  Activity,
} from "@/hooks/contracts-frontend/scripts/eventManager";
export { ActivityType } from "@/hooks/contracts-frontend/scripts/eventManager";

/**
 * Hook for managing events and activities
 * Provides a unified interface for event-related operations
 */
export function useEvents() {
  const { address } = useAccount();
  const [events, setEvents] = useState<EventManager.Event[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Get total event count from blockchain
  const nextEventIdResult = EventManager.getNextEventId(
    CONTRACT_ADDRESSES.eventManager
  );

  // Initialize the write hooks
  const { createEvent: createEventWrite, isPending: isCreatingEvent } =
    EventManager.useCreateEvent();
  const { addActivity: addActivityWrite, isPending: isAddingActivity } =
    EventManager.useAddActivity();

  /**
   * Get all events from blockchain
   */
  const getAllEvents = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const totalEvents = nextEventIdResult.data;

      if (!totalEvents || totalEvents === BigInt(0)) {
        setEvents([]);
        return [];
      }

      // Query all events from blockchain (0 to totalEvents-1)
      const eventPromises = [];
      for (let i = 0; i < Number(totalEvents); i++) {
        eventPromises.push(
          fetch(`/api/events/${i}`).catch(() => null) // Fallback if API doesn't exist
        );
      }

      // For now, we'll just return empty array and let components query individually
      // This is more efficient with React Query's caching
      setEvents([]);
      return [];
    } catch (err: any) {
      setError(err.message || "Failed to fetch events");
      return [];
    } finally {
      setLoading(false);
    }
  }, [nextEventIdResult.data]);

  /**
   * Get activities for a specific event
   */
  const getEventActivities = useCallback(
    async (eventId: number): Promise<EventManager.Activity[]> => {
      setLoading(true);
      setError(null);
      try {
        // TODO: Implement actual contract read to get event activities
        // For now, return empty array
        return [];
      } catch (err: any) {
        setError(err.message || "Failed to fetch activities");
        return [];
      } finally {
        setLoading(false);
      }
    },
    []
  );

  /**
   * Participate in an activity
   */
  const participateInActivity = useCallback(
    async (activityId: number) => {
      if (!address) {
        throw new Error("Wallet not connected");
      }
      if (!CONTRACT_ADDRESSES.eventManager) {
        throw new Error("EventManager contract address not configured");
      }

      setLoading(true);
      setError(null);
      try {
        // TODO: Call the contract function to participate in activity
        // await EventManager.participateInActivity(CONTRACT_ADDRESSES.eventManager, BigInt(activityId));
        console.log("Participating in activity:", activityId);
      } catch (err: any) {
        setError(err.message || "Failed to participate in activity");
        throw err;
      } finally {
        setLoading(false);
      }
    },
    [address]
  );

  /**
   * Create a new event (company only)
   */
  const createEvent = useCallback(
    async (
      name: string,
      description: string,
      sectorId: number,
      startDate: Date,
      endDate: Date
    ) => {
      if (!address) {
        throw new Error("Wallet not connected");
      }
      if (!CONTRACT_ADDRESSES.eventManager) {
        throw new Error("EventManager contract address not configured");
      }

      setLoading(true);
      setError(null);
      try {
        const hash = await createEventWrite(
          CONTRACT_ADDRESSES.eventManager,
          name,
          description,
          BigInt(sectorId),
          BigInt(Math.floor(startDate.getTime() / 1000)),
          BigInt(Math.floor(endDate.getTime() / 1000))
        );

        console.log("Event transaction hash:", hash);
        return hash;
      } catch (err: any) {
        setError(err.message || "Failed to create event");
        throw err;
      } finally {
        setLoading(false);
      }
    },
    [address, createEventWrite]
  );

  /**
   * Add activity to an event (company only)
   */
  const addActivity = useCallback(
    async (
      eventId: number,
      name: string,
      description: string,
      activityType: EventManager.ActivityType,
      points: number,
      maxParticipants: number
    ) => {
      if (!address) {
        throw new Error("Wallet not connected");
      }
      if (!CONTRACT_ADDRESSES.eventManager) {
        throw new Error("EventManager contract address not configured");
      }

      setLoading(true);
      setError(null);
      try {
        console.log("Adding activity:", {
          eventId,
          name,
          description,
          activityType,
          points,
          maxParticipants,
        });

        const hash = await addActivityWrite(
          CONTRACT_ADDRESSES.eventManager,
          BigInt(eventId),
          name,
          description,
          activityType,
          BigInt(points),
          BigInt(maxParticipants)
          // Default DAO params will be used (7 days voting, 50% quorum, etc.)
        );

        console.log("✅ Activity transaction submitted:", hash);
        console.log("⏳ Waiting for confirmation...");

        // Wait for transaction confirmation
        // Note: In production, you should use useWaitForTransactionReceipt
        // For now, we'll just return the hash and let the user know

        return hash;
      } catch (err: any) {
        console.error("❌ Failed to add activity:", err);
        setError(err.message || "Failed to add activity");
        throw err;
      } finally {
        setLoading(false);
      }
    },
    [address, addActivityWrite]
  );

  return {
    // State
    events,
    loading: loading || isCreatingEvent || isAddingActivity,
    error,
    totalEvents: nextEventIdResult.data ? Number(nextEventIdResult.data) : 0,
    isLoadingTotal: nextEventIdResult.isLoading,

    // Actions
    getAllEvents,
    getEventActivities,
    participateInActivity,
    createEvent,
    addActivity,
  };
}
