# Contract Integration Guide

This document explains how to use the smart contract integration with wagmi and viem in the UnitPoints frontend.

## Overview

The contract integration provides a clean interface for interacting with smart contracts using:

- **wagmi**: For React hooks and contract interactions
- **viem**: For low-level blockchain utilities
- **Privy**: For wallet management and authentication

## Setup

### 1. Environment Variables

Add these to your `.env.local` file:

```bash
# Privy Configuration
NEXT_PUBLIC_PRIVY_APP_ID=your-privy-app-id
NEXT_PUBLIC_PRIVY_CLIENT_ID=your-privy-client-id

# WalletConnect (optional)
NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID=your-walletconnect-project-id
```

### 2. Contract Addresses

Update `contracts-frontend/addresses/contracts.json` with your deployed contract addresses:

```json
{
  "companyManager": "0x...",
  "eventManager": "0x...",
  "userManager": "0x...",
  "unitPointsTokens": "0x...",
  "tokenAdministrator": "0x..."
}
```

## Usage

### 1. Basic Contract Interaction

```tsx
import { useContractInteraction } from "@/hooks";
import { useBalanceOf } from "@/contracts-frontend";

function TokenBalance() {
  const { address, isReady } = useContractInteraction();
  const { data: balance, isLoading, error } = useBalanceOf(address);

  if (!isReady) return <div>Connecting...</div>;
  if (isLoading) return <div>Loading balance...</div>;
  if (error) return <div>Error: {error.message}</div>;

  return <div>Balance: {balance?.toString()}</div>;
}
```

### 2. Writing to Contracts

```tsx
import { useContractInteraction } from "@/hooks";
import { useTransfer } from "@/contracts-frontend";

function TransferTokens() {
  const { isReady, formatContractError } = useContractInteraction();
  const {
    write: transfer,
    isLoading,
    error,
  } = useTransfer("0x742d35Cc6634C0532925a3b8D4C9db96C4b4d8b6", "100");

  const handleTransfer = async () => {
    try {
      await transfer();
    } catch (err) {
      console.error("Transfer failed:", formatContractError(err));
    }
  };

  if (!isReady) return <div>Please connect your wallet</div>;

  return (
    <button onClick={handleTransfer} disabled={isLoading}>
      {isLoading ? "Transferring..." : "Transfer 100 Tokens"}
    </button>
  );
}
```

### 3. Token Utilities

```tsx
import { useTokenUtils } from "@/hooks";

function TokenDisplay({ balance }: { balance: bigint }) {
  const { formatBalance, formatBalanceWithDecimals } = useTokenUtils();

  return (
    <div>
      <p>Full Balance: {formatBalance(balance)}</p>
      <p>Formatted: {formatBalanceWithDecimals(balance, 18, 2)}</p>
    </div>
  );
}
```

## Available Contract Hooks

### Company Manager

```tsx
import {
  useIsActiveCompany,
  useRegisterCompany,
  useGetCompany,
  useGetCompanyEvents,
  useAddEventToCompany,
  useDeactivateCompany,
  useReactivateCompany,
  useGrantAdmin,
  useIsAdmin,
} from "@/contracts-frontend";
```

### Event Manager

```tsx
import {
  useCreateEvent,
  useUpdateEvent,
  useCancelEvent,
  useFinalizeEvent,
  useAddActivityToEvent,
  useUpdateActivity,
  useRemoveActivityFromEvent,
  useGetEvent,
  useGetEventActivity,
  useGetEventActivities,
  useGetCompanyEvents,
  useGetEventsBySector,
  useGetTotalEvents,
} from "@/contracts-frontend";
```

### User Manager

```tsx
import {
  useIsUserRegistered,
  useRegisterUser,
  useGetUser,
  useIsUserSubscribed,
  useGetUserSubscribedEvents,
  useSubscribeToEvent,
  useDeactivateUser,
  useReactivateUser,
} from "@/contracts-frontend";
```

### Unit Points Tokens

```tsx
import {
  useBalanceOf,
  useTotalSupply,
  useAllowance,
  useTransfer,
  useTransferFrom,
  useApprove,
  useBurn,
  useBurnFrom,
  useMint,
  useTokenInfo,
} from "@/contracts-frontend";
```

### Token Administrator

```tsx
import {
  useSubscribeToEvent,
  useParticipateInActivity,
  useExecuteDAOProposal,
  useRegisterSectorToken,
  useSetAuxiliaryContracts,
  useGetAuxiliaryContracts,
  useGetSectorToken,
  useGetTotalSectors,
} from "@/contracts-frontend";
```

## Best Practices

### 1. Always Check Connection Status

```tsx
const { isReady, canInteract } = useContractInteraction();

if (!isReady) {
  return <div>Please connect your wallet</div>;
}
```

### 2. Handle Loading States

```tsx
const { data, isLoading, error } = useBalanceOf(address);

if (isLoading) return <div>Loading...</div>;
if (error) return <div>Error: {error.message}</div>;
```

### 3. Error Handling

```tsx
const { formatContractError } = useContractInteraction();

try {
  await write();
} catch (err) {
  const errorMessage = formatContractError(err);
  console.error("Transaction failed:", errorMessage);
}
```

### 4. Network Validation

```tsx
const { isCorrectNetwork, chainId } = useContractInteraction();

if (!isCorrectNetwork(1)) {
  // Ethereum mainnet
  return <div>Please switch to Ethereum mainnet</div>;
}
```

## Advanced Usage

### 1. Custom Contract Hook

```tsx
import {
  useContractRead,
  useContractWrite,
  usePrepareContractWrite,
} from "wagmi";
import { CONTRACT_ADDRESSES } from "@/contracts-frontend";
import MyContractABI from "@/contracts-frontend/abis/MyContract.json";

export function useMyContractFunction(param: string) {
  const { config } = usePrepareContractWrite({
    address: CONTRACT_ADDRESSES.myContract as `0x${string}`,
    abi: MyContractABI,
    functionName: "myFunction",
    args: [param],
  });

  return useContractWrite(config);
}
```

### 2. Batch Operations

```tsx
import { useContractInteraction } from "@/hooks";

function BatchOperations() {
  const { isReady } = useContractInteraction();
  const { write: transfer1 } = useTransfer(address1, "100");
  const { write: transfer2 } = useTransfer(address2, "200");

  const handleBatchTransfer = async () => {
    if (!isReady) return;

    try {
      await transfer1();
      await transfer2();
    } catch (error) {
      console.error("Batch transfer failed:", error);
    }
  };

  return <button onClick={handleBatchTransfer}>Batch Transfer</button>;
}
```

## Troubleshooting

### Common Issues

1. **"Contract not found"**: Check that contract addresses are correct in `contracts.json`
2. **"Insufficient funds"**: Ensure the wallet has enough ETH for gas
3. **"User rejected"**: User cancelled the transaction in their wallet
4. **"Network mismatch"**: User is on wrong network, use `isCorrectNetwork()` to check

### Debug Information

```tsx
const { walletInfo, chainId, isReady } = useContractInteraction();

console.log("Wallet Info:", walletInfo);
console.log("Chain ID:", chainId);
console.log("Is Ready:", isReady);
```

## Migration from Old System

If you're migrating from the old contract system:

1. Replace direct contract calls with wagmi hooks
2. Use `useContractInteraction()` for connection status
3. Use `useTokenUtils()` for token formatting
4. Update error handling to use `formatContractError()`

The new system provides better TypeScript support, automatic retries, and better error handling.
