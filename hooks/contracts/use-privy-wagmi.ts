"use client";

import { usePrivy } from "@privy-io/react-auth";
import { useAccount, useChainId, useConnect, useDisconnect } from "wagmi";
import { useEffect } from "react";

/**
 * Hook para integrar Privy con wagmi
 * Maneja la sincronización entre Privy y wagmi
 */
export function usePrivyWagmi() {
  const { ready, authenticated, user, login, logout } = usePrivy();
  const { address, isConnected } = useAccount();
  const chainId = useChainId();
  const { connect } = useConnect();
  const { disconnect } = useDisconnect();

  // Sincronizar estado de Privy con wagmi
  useEffect(() => {
    if (ready && authenticated && user?.wallet?.address && !isConnected) {
      // Privy está autenticado pero wagmi no está conectado
      // Intentar conectar wagmi usando la wallet de Privy
      try {
        // Nota: Esto puede necesitar ajustes dependiendo de cómo Privy expone la wallet
        if (user.wallet && user.wallet.walletClient) {
          // Conectar usando la wallet de Privy
          connect({ connector: user.wallet.walletClient });
        }
      } catch (error) {
        console.warn("Failed to sync Privy wallet with wagmi:", error);
      }
    }
  }, [ready, authenticated, user, isConnected, connect]);

  return {
    // Estado de Privy
    ready,
    authenticated,
    user,

    // Estado de wagmi
    address,
    isConnected,
    chainId,

    // Acciones
    login,
    logout,
    connect,
    disconnect,
  };
}
