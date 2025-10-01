"use client"

import { useState, useEffect, useCallback } from "react"
import { ethers } from "ethers"
import { switchToPolkadotNetwork } from "@/lib/web3-utils"

export function useWallet() {
  const [account, setAccount] = useState<string | null>(null)
  const [provider, setProvider] = useState<ethers.BrowserProvider | null>(null)
  const [signer, setSigner] = useState<ethers.Signer | null>(null)
  const [isConnecting, setIsConnecting] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const connect = useCallback(async () => {
    if (!window.ethereum) {
      setError("Please install MetaMask")
      return
    }

    setIsConnecting(true)
    setError(null)

    try {
      // Switch to Polkadot Asset Hub network
      await switchToPolkadotNetwork()

      // Request account access
      const accounts = await window.ethereum.request({
        method: "eth_requestAccounts",
      })

      const provider = new ethers.BrowserProvider(window.ethereum)
      const signer = await provider.getSigner()

      setAccount(accounts[0])
      setProvider(provider)
      setSigner(signer)
    } catch (err: any) {
      setError(err.message || "Failed to connect wallet")
      console.error("Wallet connection error:", err)
    } finally {
      setIsConnecting(false)
    }
  }, [])

  const disconnect = useCallback(() => {
    setAccount(null)
    setProvider(null)
    setSigner(null)
  }, [])

  useEffect(() => {
    if (!window.ethereum) return

    const handleAccountsChanged = (accounts: string[]) => {
      if (accounts.length === 0) {
        disconnect()
      } else {
        setAccount(accounts[0])
      }
    }

    const handleChainChanged = () => {
      window.location.reload()
    }

    window.ethereum.on("accountsChanged", handleAccountsChanged)
    window.ethereum.on("chainChanged", handleChainChanged)

    return () => {
      window.ethereum?.removeListener("accountsChanged", handleAccountsChanged)
      window.ethereum?.removeListener("chainChanged", handleChainChanged)
    }
  }, [disconnect])

  return {
    account,
    provider,
    signer,
    isConnecting,
    error,
    connect,
    disconnect,
    isConnected: !!account,
  }
}
