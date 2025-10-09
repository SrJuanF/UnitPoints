# Privy Usage Examples

This document provides practical examples of how to use the new Privy integration features in your UnitPoints application.

## Basic Usage

### 1. Using the Enhanced Connect Wallet Button

The `ConnectWalletButton` now automatically handles both wallet and email authentication:

```tsx
import { ConnectWalletButton } from "@/components/connect-wallet-button";

function MyComponent() {
  return (
    <div>
      <ConnectWalletButton />
    </div>
  );
}
```

### 2. Email Authentication

Use the `EmailLogin` component for email-based authentication:

```tsx
import { EmailLogin } from "@/components/auth/email-login";

function LoginPage() {
  return (
    <div className="flex items-center justify-center min-h-screen">
      <EmailLogin />
    </div>
  );
}
```

### 3. Authentication Modal

Use the `AuthModal` for a complete authentication experience:

```tsx
import { AuthModal } from "@/components/auth/auth-modal";

function AuthPage() {
  return (
    <div className="flex items-center justify-center min-h-screen">
      <AuthModal />
    </div>
  );
}
```

## Advanced Usage

### 1. Enhanced Wallet Hook

The `useWallet` hook now provides additional functionality:

```tsx
import { useWallet } from "@/hooks";

function WalletInfo() {
  const {
    isConnected,
    address,
    getWalletType,
    hasEmbeddedWallet,
    sendTransaction,
    ready,
  } = useWallet();

  if (!ready) return <div>Loading...</div>;
  if (!isConnected) return <div>Please connect your wallet</div>;

  const walletType = getWalletType();
  const isEmbedded = hasEmbeddedWallet();

  const handleSendTransaction = async () => {
    try {
      const result = await sendTransaction({
        to: "0x742d35Cc6634C0532925a3b8D4C9db96C4b4d8b6",
        value: "1000000000000000000", // 1 ETH in wei
      });
      console.log("Transaction sent:", result.hash);
    } catch (error) {
      console.error("Transaction failed:", error);
    }
  };

  return (
    <div>
      <h2>Wallet Information</h2>
      <p>Address: {address}</p>
      <p>Type: {walletType}</p>
      <p>Embedded: {isEmbedded ? "Yes" : "No"}</p>

      <button onClick={handleSendTransaction}>Send Test Transaction</button>
    </div>
  );
}
```

### 2. Transaction Example Component

Use the `TransactionExample` component for testing transactions:

```tsx
import { TransactionExample } from "@/components/wallet/transaction-example";

function TestPage() {
  return (
    <div className="flex items-center justify-center min-h-screen">
      <TransactionExample />
    </div>
  );
}
```

### 3. Conditional Rendering Based on Wallet Type

```tsx
import { useWallet } from "@/hooks";

function ConditionalContent() {
  const { isConnected, getWalletType, hasEmbeddedWallet } = useWallet();

  if (!isConnected) {
    return <div>Please connect your wallet to continue</div>;
  }

  const walletType = getWalletType();
  const isEmbedded = hasEmbeddedWallet();

  return (
    <div>
      {isEmbedded ? (
        <div>
          <h2>Welcome to Web3!</h2>
          <p>
            You're using an embedded wallet. This is perfect for getting
            started!
          </p>
          <p>You can export this wallet to MetaMask or other wallets later.</p>
        </div>
      ) : (
        <div>
          <h2>External Wallet Connected</h2>
          <p>You're using an external wallet: {walletType}</p>
        </div>
      )}
    </div>
  );
}
```

## Integration with Existing Components

### 1. Updating Existing Components

If you have existing components that use the old wallet hook, they should continue to work without changes:

```tsx
// This will continue to work as before
import { useWallet } from "@/hooks";

function ExistingComponent() {
  const { isConnected, address, connect, disconnect } = useWallet();

  // Your existing logic here
  return (
    <div>
      {isConnected ? (
        <button onClick={disconnect}>Disconnect</button>
      ) : (
        <button onClick={connect}>Connect</button>
      )}
    </div>
  );
}
```

### 2. Adding New Features

You can easily add new features using the enhanced wallet hook:

```tsx
import { useWallet } from "@/hooks";

function NewFeature() {
  const { sendTransaction, hasEmbeddedWallet } = useWallet();

  const handleSpecialTransaction = async () => {
    if (hasEmbeddedWallet()) {
      // Special handling for embedded wallets
      console.log("Using embedded wallet for transaction");
    }

    await sendTransaction({
      to: "0x...",
      value: "1000000000000000000",
    });
  };

  return (
    <button onClick={handleSpecialTransaction}>Special Transaction</button>
  );
}
```

## Best Practices

### 1. Always Check Ready State

```tsx
const { ready, isConnected } = useWallet();

if (!ready) {
  return <div>Loading wallet...</div>;
}
```

### 2. Handle Different Wallet Types

```tsx
const { getWalletType, hasEmbeddedWallet } = useWallet();

const walletType = getWalletType();
const isEmbedded = hasEmbeddedWallet();

// Provide different experiences based on wallet type
if (isEmbedded) {
  // Show embedded wallet specific UI
} else {
  // Show external wallet specific UI
}
```

### 3. Error Handling

```tsx
const { sendTransaction } = useWallet();

const handleTransaction = async () => {
  try {
    const result = await sendTransaction({
      to: "0x...",
      value: "1000000000000000000",
    });
    // Handle success
  } catch (error) {
    // Handle error
    console.error("Transaction failed:", error.message);
  }
};
```

## Testing

### 1. Test Email Authentication

1. Click "Connect Wallet"
2. Go to "Email" tab
3. Enter your email address
4. Check your email for the verification code
5. Enter the code to complete authentication
6. Verify that an embedded wallet was created

### 2. Test Wallet Authentication

1. Click "Connect Wallet"
2. Go to "Wallet" tab
3. Connect with MetaMask or another wallet
4. Verify the connection

### 3. Test Transactions

1. Use the `TransactionExample` component
2. Enter a recipient address
3. Enter an amount in wei
4. Send the transaction
5. Verify the transaction hash

## Troubleshooting

### Common Issues

1. **"App ID not found"**: Make sure both `NEXT_PUBLIC_PRIVY_APP_ID` and `NEXT_PUBLIC_PRIVY_CLIENT_ID` are set in your `.env.local` file.

2. **"Invalid redirect URL"**: Check your Privy Dashboard settings for allowed redirect URLs.

3. **"Wallet not connected"**: Ensure the user has completed the Privy authentication flow.

4. **Transaction failures**: Check that the user has sufficient funds and the network is correct.

### Debug Information

You can access debug information through the wallet hook:

```tsx
const { ready, authenticated, user, wallets, primaryWallet } = useWallet();

console.log("Debug info:", {
  ready,
  authenticated,
  user,
  wallets,
  primaryWallet,
});
```
