import { ethers } from "ethers"
import { NETWORK_CONFIG } from "./constants"

export async function switchToPolkadotNetwork() {
  if (!window.ethereum) {
    throw new Error("MetaMask is not installed")
  }

  try {
    await window.ethereum.request({
      method: "wallet_switchEthereumChain",
      params: [{ chainId: `0x${NETWORK_CONFIG.chainId.toString(16)}` }],
    })
  } catch (error: any) {
    // Chain not added, add it
    if (error.code === 4902) {
      await window.ethereum.request({
        method: "wallet_addEthereumChain",
        params: [
          {
            chainId: `0x${NETWORK_CONFIG.chainId.toString(16)}`,
            chainName: NETWORK_CONFIG.chainName,
            rpcUrls: [NETWORK_CONFIG.rpcUrl],
            nativeCurrency: NETWORK_CONFIG.nativeCurrency,
            blockExplorerUrls: [NETWORK_CONFIG.explorerUrl],
          },
        ],
      })
    } else {
      throw error
    }
  }
}

export function formatTokenAmount(amount: string | number, decimals = 18): string {
  return ethers.formatUnits(amount, decimals)
}

export function parseTokenAmount(amount: string, decimals = 18): bigint {
  return ethers.parseUnits(amount, decimals)
}

export function shortenAddress(address: string, chars = 4): string {
  return `${address.substring(0, chars + 2)}...${address.substring(42 - chars)}`
}

export function getExplorerUrl(hash: string, type: "tx" | "address" = "tx"): string {
  return `${NETWORK_CONFIG.explorerUrl}/${type}/${hash}`
}

export async function signAuthMessage(signer: ethers.Signer, address: string): Promise<string> {
  const message = `Sign this message to authenticate with UnitPoints.\n\nWallet: ${address}\nTimestamp: ${Date.now()}`
  return await signer.signMessage(message)
}

export function verifySignature(message: string, signature: string, address: string): boolean {
  try {
    const recoveredAddress = ethers.verifyMessage(message, signature)
    return recoveredAddress.toLowerCase() === address.toLowerCase()
  } catch (error) {
    console.error("Signature verification failed:", error)
    return false
  }
}
