# Hooks Organization by Role

This document explains how the hooks are organized in the UnitPoints application based on user roles.

## Folder Structure

\`\`\`
hooks/
├── user/              # Hooks for regular users
│   ├── use-token.ts
│   ├── use-dao.ts
│   ├── use-swap.ts
│   └── use-events.ts
├── company/           # Hooks for companies
│   ├── use-company-events.ts
│   └── use-admin.ts
├── core/              # Shared hooks for all users
│   ├── use-wallet.ts
│   ├── use-user-registry.ts
│   └── use-auth.ts
├── use-toast.ts       # UI hooks (shadcn)
├── use-mobile.ts      # UI hooks (shadcn)
└── index.ts           # Centralized exports
\`\`\`

## User Hooks (`hooks/user/`)

These hooks are used by regular users to interact with the platform:

### `use-token.ts`
- **Purpose**: Manage UPT token balance and transfers
- **Functions**:
  - `fetchBalance()` - Get user's token balance
  - `transfer(to, amount)` - Transfer tokens to another address
- **Contract**: UnitPointsToken

### `use-dao.ts`
- **Purpose**: Participate in event-specific governance
- **Functions**:
  - `fetchProposals(eventId?)` - Get proposals for an event
  - `createProposal(eventId, description)` - Create a new proposal
  - `vote(proposalId, support)` - Vote on a proposal
  - `hasVoted(proposalId, voter)` - Check if user has voted
- **Contract**: DAO

### `use-swap.ts`
- **Purpose**: Swap between UPT tokens and DOT
- **Functions**:
  - `swapTokens(amount, fromToken)` - Swap UPT ↔ DOT
  - `getExchangeRate()` - Get current exchange rate
- **Contract**: Swap

### `use-events.ts`
- **Purpose**: Browse and participate in events
- **Functions**:
  - `fetchEvents()` - Get all available events
  - `subscribeToEvent(eventId)` - Subscribe to an event
  - `participateInActivity(activityId, qrCode)` - Participate in activity
  - `getEventActivities(eventId)` - Get activities for an event
  - `getUserSubscriptions(userAddress)` - Get user's subscriptions
- **Contract**: Events

## Company Hooks (`hooks/company/`)

These hooks are used by companies to manage events and rewards:

### `use-company-events.ts`
- **Purpose**: Create and manage company events
- **Functions**:
  - `createEvent(name, description, startDate, endDate, image?)` - Create new event
  - `updateEvent(eventId, name, description, startDate, endDate, image?)` - Update event
  - `addActivity(eventId, name, description, activityType, rewardAmount)` - Add activity to event
- **Contract**: Events
- **Note**: Split from `use-events.ts` to separate company and user concerns

### `use-admin.ts`
- **Purpose**: Admin functions for token management
- **Functions**:
  - `mint(to, amount)` - Mint new tokens (reward users)
  - `burn(from, amount)` - Burn tokens (penalize users)
  - `pause()` - Pause token transfers
  - `unpause()` - Resume token transfers
- **Contract**: UnitPointsToken
- **Access**: Only company/admin wallets

## Core Hooks (`hooks/core/`)

These hooks are shared by all users regardless of role:

### `use-wallet.ts`
- **Purpose**: Manage MetaMask wallet connection
- **Functions**:
  - `connect()` - Connect to MetaMask
  - `disconnect()` - Disconnect wallet
  - `switchNetwork()` - Switch to Paseo testnet
- **State**: `account`, `provider`, `signer`, `chainId`, `isConnected`

### `use-user-registry.ts`
- **Purpose**: User registration and profile management
- **Functions**:
  - `isRegistered(address)` - Check if wallet is registered
  - `getUserProfile(address)` - Get user profile data
  - `registerUser(name, email, role)` - Register new user/company
  - `updateProfile(name, email)` - Update profile information
- **Contract**: UserRegistry

### `use-auth.ts`
- **Purpose**: Authentication state management
- **Functions**:
  - `login(user)` - Set authenticated user
  - `logout()` - Clear authentication
  - `updateUser(updates)` - Update user data
- **Storage**: Persisted to localStorage
- **State**: `user`, `isAuthenticated`

## UI Hooks

### `use-toast.ts`
- Shadcn toast notifications
- Used throughout the app for user feedback

### `use-mobile.ts`
- Detect mobile viewport
- Used for responsive UI components

## Import Usage

### Recommended: Use centralized imports

\`\`\`typescript
// Import from index.ts for clean imports
import { useToken, useDAO, useEvents } from "@/hooks"
import { useCompanyEvents, useAdmin } from "@/hooks"
import { useWallet, useAuth, useUserRegistry } from "@/hooks"
\`\`\`

### Alternative: Direct imports

\`\`\`typescript
// Import directly from specific files
import { useToken } from "@/hooks/user/use-token"
import { useCompanyEvents } from "@/hooks/company/use-company-events"
import { useWallet } from "@/hooks/core/use-wallet"
\`\`\`

## Role-Based Access

### User Role
- ✅ Can use: `use-token`, `use-dao`, `use-swap`, `use-events`
- ❌ Cannot use: `use-company-events`, `use-admin`

### Company Role
- ✅ Can use: `use-company-events`, `use-admin`, `use-token`
- ✅ Can use: All user hooks (companies can also be users)
- ⚠️ Note: Admin functions require proper permissions on-chain

### Both Roles
- ✅ Can use: `use-wallet`, `use-auth`, `use-user-registry`

## Smart Contract Integration

All hooks interact with deployed smart contracts on **Polkadot Asset Hub Paseo Testnet**:

| Hook | Contract | Address Env Var |
|------|----------|----------------|
| use-token | UnitPointsToken | NEXT_PUBLIC_UPT_TOKEN_ADDRESS |
| use-dao | DAO | NEXT_PUBLIC_DAO_ADDRESS |
| use-swap | Swap | NEXT_PUBLIC_SWAP_ADDRESS |
| use-events | Events | NEXT_PUBLIC_EVENTS_ADDRESS |
| use-company-events | Events | NEXT_PUBLIC_EVENTS_ADDRESS |
| use-user-registry | UserRegistry | NEXT_PUBLIC_USER_REGISTRY_ADDRESS |
| use-admin | UnitPointsToken | NEXT_PUBLIC_UPT_TOKEN_ADDRESS |

## Best Practices

1. **Import from index.ts** for cleaner code
2. **Check wallet connection** before calling contract functions
3. **Handle errors** with try-catch and display user-friendly messages
4. **Use loading states** to show transaction progress
5. **Listen for events** to update UI in real-time
6. **Estimate gas** before sending transactions
7. **Add 20% buffer** to gas estimates to prevent failures

## Migration Guide

If you're updating existing code that imports from the old structure:

### Before
\`\`\`typescript
import { useEvents } from "@/hooks/use-events"
import { useAdmin } from "@/hooks/use-admin"
import { useWallet } from "@/hooks/use-wallet"
\`\`\`

### After
\`\`\`typescript
// Option 1: Use centralized imports
import { useEvents, useCompanyEvents, useAdmin, useWallet } from "@/hooks"

// Option 2: Use direct imports
import { useEvents } from "@/hooks/user/use-events"
import { useCompanyEvents } from "@/hooks/company/use-company-events"
import { useAdmin } from "@/hooks/company/use-admin"
import { useWallet } from "@/hooks/core/use-wallet"
\`\`\`

### Company Event Management
If you were using `useEvents()` for company functions:

\`\`\`typescript
// Before
const { createEvent, updateEvent, addActivity } = useEvents()

// After
const { createEvent, updateEvent, addActivity } = useCompanyEvents()
\`\`\`

User event functions remain in `useEvents()`:
\`\`\`typescript
// Still works the same
const { subscribeToEvent, participateInActivity } = useEvents()
