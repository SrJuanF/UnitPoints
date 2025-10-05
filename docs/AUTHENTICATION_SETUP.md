# Authentication Setup Guide

This document outlines what's needed for the UnitPoints authentication system to work properly.

## Current Status

### ✅ What's Already Implemented

1. **Frontend Components**
   - Login page with Email and Web3 options (`/auth/login`)
   - Signup page with Email and Web3 options (`/auth/signup`)
   - Wallet connection hook (`use-wallet.ts`)
   - User registry hook (`use-user-registry.ts`)
   - Authentication context (`use-auth.ts`)

2. **Web3 Integration**
   - MetaMask connection flow
   - Network switching to Polkadot Asset Hub Testnet
   - Message signing for authentication
   - Contract interaction setup

3. **Smart Contract ABIs**
   - UserRegistry ABI
   - UnitPointsToken ABI
   - DAO ABI
   - Swap ABI
   - Events ABI

### ⚠️ What's Missing for Full Functionality

#### 1. Smart Contracts Deployment

The smart contracts need to be deployed to Polkadot Asset Hub Testnet (Paseo):

**Required Contracts:**
- `UserRegistry.sol` - User and company registration
- `UnitPointsToken.sol` - ERC20 token for rewards
- `DAO.sol` - Governance for event proposals
- `Swap.sol` - Token swapping functionality
- `Events.sol` - Event creation and management

**Current Contract Addresses (Environment Variables):**
\`\`\`
NEXT_PUBLIC_UPT_TOKEN_ADDRESS=<needs deployment>
NEXT_PUBLIC_DAO_ADDRESS=<needs deployment>
NEXT_PUBLIC_SWAP_ADDRESS=<needs deployment>
NEXT_PUBLIC_EVENTS_ADDRESS=<needs deployment>
NEXT_PUBLIC_USER_REGISTRY_ADDRESS=<needs deployment>
\`\`\`

**Deployment Steps:**
1. Compile contracts with Hardhat/Foundry
2. Deploy to Paseo testnet
3. Update environment variables with deployed addresses
4. Verify contracts on block explorer

#### 2. Backend API (Optional but Recommended)

For production, you should add a backend API to:

**Authentication:**
- Verify wallet signatures server-side
- Issue JWT tokens for session management
- Store user sessions in database

**Database:**
- Cache user data from blockchain
- Store off-chain user preferences
- Track user activity and analytics

**Recommended Stack:**
- Next.js API Routes (already available)
- Supabase or PostgreSQL for database
- JWT for session management

#### 3. Email Authentication (Currently Simulated)

The email login is currently a simulation. To make it work:

**Option A: OAuth Providers**
- Implement NextAuth.js
- Add Google, GitHub, or other OAuth providers
- Link OAuth accounts to wallet addresses

**Option B: Traditional Email/Password**
- Add password hashing (bcrypt)
- Implement email verification
- Add password reset flow
- Store credentials securely in database

#### 4. Network Configuration

**MetaMask Setup for Users:**
Users need to add Polkadot Asset Hub Testnet to MetaMask:

\`\`\`javascript
Network Name: Polkadot Asset Hub Testnet
RPC URL: https://paseo-asset-hub-eth-rpc.polkadot.io
Chain ID: 420420421
Currency Symbol: PAS
Block Explorer: https://assethub-paseo.subscan.io
\`\`\`

The app automatically prompts users to add this network.

#### 5. Testing Requirements

**For Local Testing:**
1. Install MetaMask browser extension
2. Add Paseo testnet to MetaMask
3. Get test PAS tokens from faucet
4. Deploy contracts locally or use testnet

**Test Accounts:**
- Create test user accounts
- Create test company accounts
- Test both email and Web3 flows

## How Authentication Works

### Web3 Login Flow

1. **Connect Wallet**
   - User clicks "Connect MetaMask"
   - App requests account access
   - MetaMask prompts user to connect

2. **Network Check**
   - App checks if user is on Paseo testnet
   - If not, prompts to switch networks

3. **Registration Check**
   - App queries UserRegistry contract
   - Checks if wallet address is registered

4. **Sign Message**
   - User signs authentication message
   - Proves ownership of wallet
   - No gas fees for signing

5. **Login**
   - App verifies signature
   - Creates session with user data
   - Redirects to dashboard

### Web3 Signup Flow

1. **Connect Wallet** (same as login)

2. **Check Registration**
   - If already registered, redirect to login

3. **Complete Profile**
   - User enters name
   - Selects user or company role
   - Company enters company name

4. **Register On-Chain**
   - Calls `registerUser()` on UserRegistry
   - Requires gas fees (paid in PAS)
   - Transaction confirmed on blockchain

5. **Sign & Login** (same as login)

## Security Considerations

### ✅ Current Security Features

- Message signing for authentication
- Network validation
- Wallet ownership verification
- Client-side input validation

### 🔒 Recommended Security Additions

1. **Server-Side Validation**
   - Verify signatures on backend
   - Validate contract interactions
   - Rate limiting on API endpoints

2. **Session Management**
   - Implement JWT tokens
   - Add session expiration
   - Secure cookie handling

3. **Smart Contract Security**
   - Audit contracts before mainnet
   - Implement access controls
   - Add emergency pause functionality

4. **Frontend Security**
   - Sanitize user inputs
   - Prevent XSS attacks
   - Implement CSRF protection

## Next Steps

To make authentication fully functional:

1. **Deploy Smart Contracts** (Priority 1)
   - Deploy to Paseo testnet
   - Update environment variables
   - Test contract interactions

2. **Add Backend API** (Priority 2)
   - Set up database
   - Implement JWT authentication
   - Add API endpoints

3. **Implement Email Auth** (Priority 3)
   - Choose OAuth or traditional
   - Set up authentication provider
   - Link to wallet addresses

4. **Testing & QA** (Priority 4)
   - Test all flows end-to-end
   - Fix bugs and edge cases
   - Optimize user experience

## Troubleshooting

### Common Issues

**"Please install MetaMask"**
- User doesn't have MetaMask installed
- Guide them to metamask.io

**"Wallet connection failed"**
- User rejected connection request
- MetaMask is locked
- Network issues

**"Account not found"**
- User hasn't signed up yet
- Redirect to signup page

**"Transaction failed"**
- Insufficient gas (PAS tokens)
- Contract not deployed
- Network congestion

### Debug Mode

The app includes console logging with `[v0]` prefix for debugging. Check browser console for detailed error messages.
