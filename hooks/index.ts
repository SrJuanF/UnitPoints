// User hooks - For regular users interacting with the platform
export { useToken } from "./user/use-token";
export { useDAO } from "./user/use-dao";
export { useSwap } from "./user/use-swap";
export { useEvents } from "./user/use-events";
export type { Event, Activity } from "./user/use-events";
export type { Proposal } from "./user/use-dao";

// Company hooks - For companies managing events and rewards
export { useCompanyEvents } from "./company/use-company-events";
export { useAdmin } from "./company/use-admin";

// Core hooks - Shared functionality for all users
export { useWallet } from "./core/use-wallet";
export { useUserRegistry } from "./core/use-user-registry";
export { useAuth } from "./core/use-auth";
export type { UserRole, UserProfile } from "./core/use-user-registry";

// UI hooks - Shadcn components and utilities
export { useCustomToast as useToast } from "./core/use-toast";
export { useMobile } from "./core/use-mobile";
