"use client"

import { createContext, useContext, type ReactNode } from "react"
import { useWallet } from "@/hooks/use-wallet"

const Web3Context = createContext<ReturnType<typeof useWallet> | null>(null)

export function Web3Provider({ children }: { children: ReactNode }) {
  const wallet = useWallet()

  return <Web3Context.Provider value={wallet}>{children}</Web3Context.Provider>
}

export function useWeb3() {
  const context = useContext(Web3Context)
  if (!context) {
    throw new Error("useWeb3 must be used within Web3Provider")
  }
  return context
}
