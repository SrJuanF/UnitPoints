// Core hooks - Shared functionality for all users
export { useWallet } from "./core/use-wallet";
export { useAuth } from "./core/use-auth";
export { useEvents } from "./core/use-events";

// Re-export types from use-events
export type { Event, Activity } from "./core/use-events";
export { ActivityType } from "./core/use-events";

// Contract hooks - prefer direct imports from hooks/contracts-frontend/scripts/*

// UI hooks - Shadcn components and utilities
export { useCustomToast as useToast } from "./core/use-toast";
export { useMobile } from "./core/use-mobile";
