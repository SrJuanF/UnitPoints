"use client"

import { useState, useEffect, useCallback } from "react"
import { ethers } from "ethers"
import { NETWORK_CONFIG } from "@/lib/constants"

export function useWallet() {
  const [provider, setProvider] = useState<ethers.BrowserProvider | null>(null)
  const [signer, setSigner] = useState<ethers.JsonRpcSigner | null>(null)
  const [account, setAccount] = useState<string | null>(null)
  const [chainId, setChainId] = useState<number | null>(null)
  const [isConnected, setIsConnected] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const connect = useCallback(async () => {
    try {
      setError(null)

      if (typeof window.ethereum === "undefined") {
        const error = "Please install MetaMask to use this feature"
        setError(error)
        console.error("[v0] MetaMask not found")
        return { error }
      }

      console.log("[v0] Requesting MetaMask accounts...")
      const accounts = await window.ethereum.request({
        method: "eth_requestAccounts",
      })

      if (!accounts || accounts.length === 0) {
        const error = "No accounts found. Please unlock MetaMask."
        setError(error)
        return { error }
      }

      const browserProvider = new ethers.BrowserProvider(window.ethereum)
      const network = await browserProvider.getNetwork()
      const walletSigner = await browserProvider.getSigner()
      const address = await walletSigner.getAddress()

      console.log("[v0] Connected to wallet:", address)
      console.log("[v0] Network:", network.chainId.toString())

      setProvider(browserProvider)
      setSigner(walletSigner)
      setAccount(address)
      setChainId(Number(network.chainId))
      setIsConnected(true)

      // Check if on correct network
      if (Number(network.chainId) !== NETWORK_CONFIG.chainId) {
        console.warn("[v0] Wrong network. Expected:", NETWORK_CONFIG.chainId, "Got:", Number(network.chainId))
      }

      return { account: address, signer: walletSigner }
    } catch (err: any) {
      const errorMessage = err.message || "Failed to connect wallet"
      setError(errorMessage)
      console.error("[v0] Wallet connection error:", err)
      return { error: errorMessage }
    }
  }, [])

  const disconnect = useCallback(() => {
    setProvider(null)
    setSigner(null)
    setAccount(null)
    setChainId(null)
    setIsConnected(false)
    setError(null)
    console.log("[v0] Wallet disconnected")
  }, [])

  const switchNetwork = useCallback(async () => {
    if (!window.ethereum) return

    try {
      await window.ethereum.request({
        method: "wallet_switchEthereumChain",
        params: [{ chainId: `0x${NETWORK_CONFIG.chainId.toString(16)}` }],
      })
    } catch (err: any) {
      // If network doesn't exist, add it
      if (err.code === 4902) {
        try {
          await window.ethereum.request({
            method: "wallet_addEthereumChain",
            params: [
              {
                chainId: `0x${NETWORK_CONFIG.chainId.toString(16)}`,
                chainName: NETWORK_CONFIG.name,
                nativeCurrency: NETWORK_CONFIG.nativeCurrency,
                rpcUrls: [NETWORK_CONFIG.rpcUrl],
                blockExplorerUrls: [NETWORK_CONFIG.blockExplorer],
              },
            ],
          })
        } catch (addError) {
          console.error("[v0] Error adding network:", addError)
        }
      } else {
        console.error("[v0] Error switching network:", err)
      }
    }
  }, [])

  // Listen for account changes
  useEffect(() => {
    if (!window.ethereum) return

    const handleAccountsChanged = (accounts: string[]) => {
      if (accounts.length === 0) {
        disconnect()
      } else if (accounts[0] !== account) {
        setAccount(accounts[0])
        console.log("[v0] Account changed to:", accounts[0])
      }
    }

    const handleChainChanged = (chainIdHex: string) => {
      const newChainId = Number.parseInt(chainIdHex, 16)
      setChainId(newChainId)
      console.log("[v0] Chain changed to:", newChainId)
      window.location.reload()
    }

    window.ethereum.on("accountsChanged", handleAccountsChanged)
    window.ethereum.on("chainChanged", handleChainChanged)

    return () => {
      window.ethereum?.removeListener("accountsChanged", handleAccountsChanged)
      window.ethereum?.removeListener("chainChanged", handleChainChanged)
    }
  }, [account, disconnect])

  // Auto-connect if previously connected
  useEffect(() => {
    const autoConnect = async () => {
      if (typeof window.ethereum !== "undefined") {
        try {
          const accounts = await window.ethereum.request({
            method: "eth_accounts",
          })

          if (accounts && accounts.length > 0) {
            await connect()
          }
        } catch (err) {
          console.error("[v0] Auto-connect error:", err)
        }
      }
    }

    autoConnect()
  }, [connect])

  return {
    provider,
    signer,
    account,
    chainId,
    isConnected,
    error,
    connect,
    disconnect,
    switchNetwork,
  }
}
