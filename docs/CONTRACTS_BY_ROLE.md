# Smart Contracts by Role

This document categorizes all smart contracts used in the UnitPoints application by user role.

## Core Contracts (Anyone Can Use)

These contracts are accessible to all users, regardless of role (user, company, or guest).

### 1. UserRegistry Contract
**File:** `contracts/UserRegistry.json`  
**Address:** `NEXT_PUBLIC_USER_REGISTRY_ADDRESS`  
**Hook:** `hooks/use-user-registry.ts`

**Functions:**
- `registerUser(name, email)` - Register as a regular user
- `registerCompany(name, email)` - Register as a company
- `getUser(address)` - Get user/company profile information
- `isRegistered(address)` - Check if wallet is registered
- `updateProfile(name, email)` - Update profile information

**Purpose:** Manages user and company registration on-chain. First point of interaction for new users.

---

### 2. UnitPointsToken (UPT) Contract
**File:** `contracts/UnitPointsToken.json`  
**Address:** `NEXT_PUBLIC_UPT_TOKEN_ADDRESS`  
**Hook:** `hooks/use-token.ts`

**Functions:**
- `balanceOf(address)` - Check token balance
- `transfer(to, amount)` - Transfer tokens to another address
- `approve(spender, amount)` - Approve tokens for spending
- `allowance(owner, spender)` - Check approved amount

**Purpose:** ERC20 token for rewards and transactions. Users earn UPT by participating in events.

---

### 3. Swap Contract
**File:** `contracts/Swap.json`  
**Address:** `NEXT_PUBLIC_SWAP_ADDRESS`  
**Hook:** `hooks/use-swap.ts`

**Functions:**
- `swapPASForUPT(pasAmount)` - Swap PAS tokens for UPT
- `swapUPTForPAS(uptAmount)` - Swap UPT tokens for PAS
- `getExchangeRate()` - Get current exchange rate
- `getLiquidity()` - Get liquidity pool information

**Purpose:** Enables token swapping between PAS (Polkadot Asset Hub native token) and UPT.

---

## User Contracts

These contracts are primarily used by regular users (not companies).

### 4. Events Contract (User Functions)
**File:** `contracts/Events.json`  
**Address:** `NEXT_PUBLIC_EVENTS_ADDRESS`  
**Hook:** `hooks/use-events.ts`

**User Functions:**
- `subscribeToEvent(eventId)` - Subscribe to an event
- `unsubscribeFromEvent(eventId)` - Unsubscribe from an event
- `completeActivity(eventId, activityId)` - Mark activity as completed
- `claimRewards(eventId)` - Claim earned rewards
- `getEventDetails(eventId)` - Get event information
- `getUserEvents(userAddress)` - Get user's subscribed events
- `getUserProgress(eventId, userAddress)` - Get user's progress in event

**Purpose:** Allows users to discover, subscribe to, and participate in gamified events.

---

### 5. DAO Contract (Event-Specific Voting)
**File:** `contracts/DAO.json`  
**Address:** `NEXT_PUBLIC_DAO_ADDRESS`  
**Hook:** `hooks/use-dao.ts`

**Functions:**
- `createProposal(eventId, description, options)` - Create event-specific proposal
- `vote(proposalId, optionIndex)` - Vote on a proposal
- `getProposal(proposalId)` - Get proposal details
- `getEventProposals(eventId)` - Get all proposals for an event
- `hasVoted(proposalId, voter)` - Check if user has voted

**Purpose:** Event-specific governance. Users vote on decisions related to events they're subscribed to.

---

## Company Contracts

These contracts are primarily used by companies to manage their events and rewards.

### 6. Events Contract (Company Functions)
**File:** `contracts/Events.json`  
**Address:** `NEXT_PUBLIC_EVENTS_ADDRESS`  
**Hook:** `hooks/use-events.ts`

**Company Functions:**
- `createEvent(name, description, startDate, endDate, rewards)` - Create new event
- `updateEvent(eventId, name, description, rewards)` - Update event details
- `deleteEvent(eventId)` - Delete an event
- `addActivity(eventId, name, description, points)` - Add activity to event
- `updateActivity(eventId, activityId, name, description, points)` - Update activity
- `deleteActivity(eventId, activityId)` - Delete activity
- `getCompanyEvents(companyAddress)` - Get all events created by company
- `approveReward(eventId, userAddress)` - Approve user's reward claim

**Purpose:** Allows companies to create and manage gamified events for user engagement.

---

### 7. UnitPointsToken (Admin Functions)
**File:** `contracts/UnitPointsToken.json`  
**Address:** `NEXT_PUBLIC_UPT_TOKEN_ADDRESS`  
**Hook:** `hooks/use-admin.ts`

**Admin Functions:**
- `mint(to, amount)` - Mint new tokens (for rewards)
- `burn(amount)` - Burn tokens
- `pause()` - Pause token transfers
- `unpause()` - Unpause token transfers
- `setMinter(address, status)` - Grant/revoke minting permissions

**Purpose:** Administrative functions for token management. Companies use this to mint rewards for their events.

---

## Contract Interaction Flow

### New User Registration Flow
1. **UserRegistry** - Register as user or company
2. **UnitPointsToken** - Receive initial token balance (if applicable)

### User Event Participation Flow
1. **Events** - Browse and subscribe to events
2. **Events** - Complete activities
3. **Events** - Claim rewards
4. **UnitPointsToken** - Receive UPT tokens as rewards
5. **DAO** - Vote on event-specific proposals (optional)

### Company Event Management Flow
1. **UserRegistry** - Register as company
2. **Events** - Create events with activities and rewards
3. **UnitPointsToken (Admin)** - Mint tokens for event rewards
4. **Events** - Manage activities and approve reward claims

### Token Economy Flow
1. **UnitPointsToken** - Users earn UPT through events
2. **Swap** - Users can swap UPT ↔ PAS
3. **UnitPointsToken** - Users can transfer tokens to others

---

## Environment Variables Required

\`\`\`bash
# Core Contracts
NEXT_PUBLIC_USER_REGISTRY_ADDRESS=0x...
NEXT_PUBLIC_UPT_TOKEN_ADDRESS=0x...
NEXT_PUBLIC_SWAP_ADDRESS=0x...

# Feature Contracts
NEXT_PUBLIC_EVENTS_ADDRESS=0x...
NEXT_PUBLIC_DAO_ADDRESS=0x...
\`\`\`

---

## Network Configuration

All contracts are deployed on **Polkadot Asset Hub Paseo Testnet**

- **Network Name:** Polkadot Asset Hub Paseo
- **Chain ID:** 1000 (or specific Paseo chain ID)
- **RPC URL:** `https://paseo.rpc.endpoint` (configure in wallet)
- **Block Explorer:** Paseo Asset Hub Explorer

---

## Security Considerations

### User Role
- Users can only interact with their own subscriptions and activities
- Users cannot create or modify events
- Users cannot mint tokens

### Company Role
- Companies can only manage events they created
- Companies can mint tokens only for their event rewards
- Companies cannot modify other companies' events

### Core Contracts
- UserRegistry: One registration per wallet address
- Token transfers: Standard ERC20 security
- Swap: Slippage protection and liquidity checks

---

## Testing on Paseo Testnet

1. **Get Testnet Tokens:** Use Paseo faucet to get PAS tokens
2. **Connect Wallet:** Connect MetaMask to Paseo testnet
3. **Register:** Use UserRegistry to register as user or company
4. **Test Interactions:** Try subscribing to events, swapping tokens, etc.

---

## Contract Deployment Checklist

- [ ] Deploy UserRegistry contract
- [ ] Deploy UnitPointsToken contract
- [ ] Deploy Swap contract with initial liquidity
- [ ] Deploy Events contract
- [ ] Deploy DAO contract
- [ ] Configure contract addresses in environment variables
- [ ] Grant minting permissions to company addresses
- [ ] Test all contract interactions on testnet
