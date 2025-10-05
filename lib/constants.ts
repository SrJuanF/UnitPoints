// Network Configuration - supports both local development and testnet
export const NETWORK_CONFIG = {
  chainId: parseInt(process.env.NEXT_PUBLIC_CHAIN_ID || "31337"),
  chainName: process.env.NEXT_PUBLIC_NETWORK_NAME || "Localhost",
  rpcUrl: process.env.NEXT_PUBLIC_RPC_URL || "http://127.0.0.1:8545",
  explorerUrl:
    process.env.NEXT_PUBLIC_CHAIN_ID === "31337"
      ? "http://localhost:8545" // Local development
      : "https://blockscout-passet-hub.parity-testnet.parity.io", // Testnet
  nativeCurrency: {
    name: process.env.NEXT_PUBLIC_CHAIN_ID === "31337" ? "ETH" : "PAS",
    symbol: process.env.NEXT_PUBLIC_CHAIN_ID === "31337" ? "ETH" : "PAS",
    decimals: 18,
  },
};

// Contract addresses (update after deployment)
export const CONTRACT_ADDRESSES = {
  UPT_TOKEN:
    process.env.NEXT_PUBLIC_UPT_TOKEN_ADDRESS ||
    "0x742d35Cc6634C0532925a3b844Bc9e7595f0bEb1",
  DAO:
    process.env.NEXT_PUBLIC_DAO_ADDRESS ||
    "0x8ba1f109551bD432803012645Ac136ddd64DBA72",
  SWAP:
    process.env.NEXT_PUBLIC_SWAP_ADDRESS ||
    "0x5aAeb6053F3E94C9b9A09f33669435E7Ef1BeAed",
  EVENTS:
    process.env.NEXT_PUBLIC_EVENTS_ADDRESS ||
    "0xfB6916095ca1df60bB79Ce92cE3Ea74c37c5d359",
  USER_REGISTRY:
    process.env.NEXT_PUBLIC_USER_REGISTRY_ADDRESS ||
    "0x742d35Cc6634C0532925a3b844Bc9e7595f0bEb1",
  AUTH:
    process.env.NEXT_PUBLIC_AUTH_ADDRESS ||
    "0x8ba1f109551bD432803012645Ac136ddd64DBA72", // Add AUTH contract
};

// Gamification constants
export const GAMIFICATION = {
  LEVELS: [
    { level: 1, minXP: 0, name: "Newbie", badge: "🌱" },
    { level: 2, minXP: 100, name: "Explorer", badge: "🔍" },
    { level: 3, minXP: 500, name: "Contributor", badge: "⭐" },
    { level: 4, minXP: 1500, name: "Champion", badge: "🏆" },
    { level: 5, minXP: 5000, name: "Legend", badge: "👑" },
  ],
  REWARD_AMOUNTS: {
    SMALL: "10",
    MEDIUM: "50",
    LARGE: "100",
  },
};
