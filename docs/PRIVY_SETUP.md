# Privy Wallet Integration Setup

This document explains how to set up and use the Privy wallet integration in the UnitPoints frontend.

## Overview

The application has been migrated from a custom MetaMask integration to Privy, which provides:

- Multiple wallet connection options (MetaMask, WalletConnect, Coinbase Wallet, etc.)
- Embedded wallets for users without existing wallets
- Social login options (Google, Twitter, Email)
- Simplified authentication flow

## Setup Instructions

### 1. Create a Privy Account

1. Go to [https://dashboard.privy.io/](https://dashboard.privy.io/)
2. Sign up for a free account
3. Create a new app

### 2. Configure Your App

1. In the Privy Dashboard, go to your app settings
2. Copy your App ID
3. Configure your app settings:
   - **App Name**: UnitPoints
   - **App URL**: Your domain (e.g., `https://your-domain.com`)
   - **Redirect URLs**: Add your domain and localhost for development

### 3. Environment Variables

Create a `.env.local` file in your project root with:

```bash
NEXT_PUBLIC_PRIVY_APP_ID=your-actual-privy-app-id
NEXT_PUBLIC_PRIVY_CLIENT_ID=your-actual-privy-client-id
```

Replace both values with the actual App ID and Client ID from your Privy Dashboard.

### 4. Configure Login Methods

In the Privy Dashboard, configure which login methods you want to enable:

- **Wallets**: MetaMask, WalletConnect, Coinbase Wallet, etc.
- **Social**: Google, Twitter, Discord, etc.
- **Email**: Email/password authentication
- **Embedded Wallets**: For users without existing wallets

## Features

### Wallet Connection

The `ConnectWalletButton` component now uses Privy's authentication flow:

- Shows a loading state while Privy initializes
- Displays the user's wallet address when connected
- Provides a logout option
- Shows different icons for embedded vs external wallets

### Authentication Methods

The app now supports multiple authentication methods:

#### 1. Email Authentication

- Users can sign up/login with their email address
- OTP (One-Time Password) verification
- Automatic embedded wallet creation
- Component: `EmailLogin`

#### 2. Wallet Authentication

- Connect with existing wallets (MetaMask, WalletConnect, etc.)
- Direct wallet connection
- Component: `AuthModal`

#### 3. Social Authentication

- Google, Twitter, Discord login options
- Automatic embedded wallet creation
- Configured in Privy Dashboard

### Enhanced Wallet Hook

The `useWallet` hook has been updated with new features:

- `connect()`: Opens Privy's login modal
- `disconnect()`: Logs out the user
- `signMessage()`: Signs messages using the connected wallet
- `switchNetwork()`: Switches to different networks
- `sendTransaction()`: Send transactions using Privy's transaction system
- `hasEmbeddedWallet()`: Check if user has an embedded wallet
- `getWalletType()`: Get wallet type (embedded or external)

### Embedded Wallets

Users without existing wallets can create embedded wallets through Privy:

- Automatically created when users sign up via email or social login
- Fully functional for transactions
- Can be exported to external wallets later
- Seamless user experience for Web3 newcomers

## Migration Notes

### Breaking Changes

1. **Environment Variables**: You need to add both `NEXT_PUBLIC_PRIVY_APP_ID` and `NEXT_PUBLIC_PRIVY_CLIENT_ID`
2. **Wallet Connection**: The connection flow now uses Privy's modal instead of direct MetaMask connection
3. **Authentication**: Users can now authenticate with social logins or email in addition to wallets
4. **New Components**: Added `EmailLogin`, `AuthModal`, and `TransactionExample` components

### Backward Compatibility

The `useWallet` hook maintains the same interface, so existing components should continue to work without changes.

## Development

### Local Development

1. Set up your `.env.local` file with your Privy App ID
2. Make sure your Privy app is configured to allow `http://localhost:3000`
3. Run `npm run dev` to start the development server

### Testing

Test the following scenarios:

1. Connect with an existing wallet (MetaMask, etc.)
2. Sign up with email and create an embedded wallet
3. Sign up with social login (Google, Twitter)
4. Switch between different networks
5. Sign messages for authentication
6. Send transactions with embedded wallets
7. Test the new authentication modal
8. Verify wallet type detection (embedded vs external)

## Troubleshooting

### Common Issues

1. **"App ID not found"**: Make sure your `NEXT_PUBLIC_PRIVY_APP_ID` is set correctly
2. **"Invalid redirect URL"**: Check your Privy Dashboard settings for allowed redirect URLs
3. **"Wallet not connected"**: Ensure the user has completed the Privy authentication flow

### Support

- [Privy Documentation](https://docs.privy.io/)
- [Privy Discord](https://discord.gg/privy)
- [Privy GitHub](https://github.com/privy-io)
