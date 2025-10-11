"use client";

import { useState, useCallback } from "react";
import { useAccount } from "wagmi";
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

  /**
   * Get all events (mock implementation - replace with actual contract call)
   */
  const getAllEvents = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      // TODO: Implement actual contract read to get all events
      // For now, return empty array
      const mockEvents: EventManager.Event[] = [];
      setEvents(mockEvents);
      return mockEvents;
    } catch (err: any) {
      setError(err.message || "Failed to fetch events");
      return [];
    } finally {
      setLoading(false);
    }
  }, []);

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
        await EventManager.createEvent(
          CONTRACT_ADDRESSES.eventManager,
          name,
          description,
          BigInt(sectorId),
          BigInt(Math.floor(startDate.getTime() / 1000)),
          BigInt(Math.floor(endDate.getTime() / 1000))
        );
      } catch (err: any) {
        setError(err.message || "Failed to create event");
        throw err;
      } finally {
        setLoading(false);
      }
    },
    [address]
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
      pointsReward: number,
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
        await EventManager.addActivity(
          CONTRACT_ADDRESSES.eventManager,
          BigInt(eventId),
          name,
          description,
          activityType,
          BigInt(pointsReward),
          BigInt(maxParticipants)
        );
      } catch (err: any) {
        setError(err.message || "Failed to add activity");
        throw err;
      } finally {
        setLoading(false);
      }
    },
    [address]
  );

  return {
    // State
    events,
    loading,
    error,

    // Actions
    getAllEvents,
    getEventActivities,
    participateInActivity,
    createEvent,
    addActivity,
  };
}
