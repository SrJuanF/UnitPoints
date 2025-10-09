"use client";

import { usePrivy } from "@privy-io/react-auth";
import { useAccount, useChainId } from "wagmi";
import { useCallback } from "react";

/**
 * Hook para interactuar con contratos usando Privy + wagmi
 * Proporciona una interfaz unificada para leer y escribir en contratos
 */
export function useContractInteraction() {
  const { ready, authenticated, user } = usePrivy();
  const { address, isConnected } = useAccount();
  const chainId = useChainId();

  // Obtener la wallet primaria del usuario
  const primaryWallet = user?.wallet;

  // Verificar si el usuario está listo para interactuar con contratos
  const isReady = ready && authenticated && (isConnected || !!primaryWallet);
  const walletAddress = address || primaryWallet?.address || null;
  const walletChainId = chainId || null;
  const walletConnected = isConnected || (authenticated && !!primaryWallet);

  // Función para verificar si el usuario puede interactuar con contratos
  const canInteract = useCallback(() => {
    return isReady && !!primaryWallet;
  }, [isReady, primaryWallet]);

  // Función para obtener información de la wallet
  const getWalletInfo = useCallback(() => {
    if (!canInteract()) return null;

    return {
      address,
      chainId,
      walletType:
        primaryWallet?.walletClientType === "privy" ? "embedded" : "external",
      isEmbedded: primaryWallet?.walletClientType === "privy",
    };
  }, [canInteract, address, chainId, primaryWallet]);

  // Función para verificar si está en la red correcta
  const isCorrectNetwork = useCallback(
    (targetChainId: number) => {
      return chainId === targetChainId;
    },
    [chainId]
  );

  // Función para formatear errores de contratos
  const formatContractError = useCallback((error: any) => {
    if (error?.message?.includes("User rejected")) {
      return "Transacción cancelada por el usuario";
    }
    if (error?.message?.includes("insufficient funds")) {
      return "Fondos insuficientes";
    }
    if (error?.message?.includes("gas")) {
      return "Error de gas en la transacción";
    }
    return error?.message || "Error desconocido en la transacción";
  }, []);

  return {
    // Estado
    isReady,
    canInteract: canInteract(),
    address: walletAddress,
    chainId: walletChainId,
    isConnected: walletConnected,
    walletInfo: getWalletInfo(),

    // Utilidades
    isCorrectNetwork,
    formatContractError,

    // Información de la wallet
    isEmbedded: primaryWallet?.walletClientType === "privy",
    walletType:
      primaryWallet?.walletClientType === "privy" ? "embedded" : "external",
  };
}
