// Polkadot Asset Hub Testnet (Paseo) Configuration
export const NETWORK_CONFIG = {
  chainId: 420420422,
  chainName: "Polkadot Asset Hub Testnet",
  rpcUrl: "https://testnet-passet-hub-eth-rpc.polkadot.io",
  explorerUrl: "https://blockscout-passet-hub.parity-testnet.parity.io",
  nativeCurrency: {
    name: "PAS",
    symbol: "PAS",
    decimals: 18,
  },
}

// Contract addresses (update after deployment)
export const CONTRACT_ADDRESSES = {
  UPT_TOKEN: process.env.NEXT_PUBLIC_UPT_TOKEN_ADDRESS || "0x0000000000000000000000000000000000000000",
  DAO: process.env.NEXT_PUBLIC_DAO_ADDRESS || "0x0000000000000000000000000000000000000000",
  SWAP: process.env.NEXT_PUBLIC_SWAP_ADDRESS || "0x0000000000000000000000000000000000000000",
  EVENTS: process.env.NEXT_PUBLIC_EVENTS_ADDRESS || "0x0000000000000000000000000000000000000000",
  USER_REGISTRY: process.env.NEXT_PUBLIC_USER_REGISTRY_ADDRESS || "0x0000000000000000000000000000000000000000",
}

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
}
