import { useContractRead, useWriteContract } from "wagmi";
import { parseEther } from "viem";
import UserManagerABI from "../abis/UserManager.json";
import { CONTRACT_ADDRESSES } from "../addresses";

const USER_MANAGER_ADDRESS = CONTRACT_ADDRESSES.userManager;

// Hook para verificar si un usuario está registrado
export const useIsUserRegistered = (userAddress: `0x${string}`) => {
  return useContractRead({
    address: USER_MANAGER_ADDRESS,
    abi: UserManagerABI,
    functionName: "isUserRegistered",
    args: [userAddress],
  });
};

// Hook para registrar un usuario
export const useRegisterUser = () => {
  return useWriteContract();
};

// Hook para obtener información de un usuario
export const useGetUser = (userAddress: `0x${string}`) => {
  return useContractRead({
    address: USER_MANAGER_ADDRESS,
    abi: UserManagerABI,
    functionName: "getUser",
    args: [userAddress],
  });
};

// Hook para verificar si un usuario está suscrito a un evento
export const useIsUserSubscribed = (
  userAddress: `0x${string}`,
  eventId: bigint
) => {
  return useContractRead({
    address: USER_MANAGER_ADDRESS,
    abi: UserManagerABI,
    functionName: "isUserSubscribed",
    args: [userAddress, eventId],
  });
};

// Hook para obtener eventos suscritos de un usuario
export const useGetUserSubscribedEvents = (userAddress: `0x${string}`) => {
  return useContractRead({
    address: USER_MANAGER_ADDRESS,
    abi: UserManagerABI,
    functionName: "getUserSubscribedEvents",
    args: [userAddress],
  });
};

// Hook para suscribir un usuario a un evento (solo admin)
export const useSubscribeToEvent = () => {
  return useWriteContract();
};

// Hook para desactivar un usuario (solo admin)
export const useDeactivateUser = () => {
  return useWriteContract();
};

// Hook para reactivar un usuario (solo admin)
export const useReactivateUser = () => {
  return useWriteContract();
};

// Hook para otorgar permisos de admin (solo admin)
export const useGrantAdmin = () => {
  return useWriteContract();
};

// Hook para verificar si una dirección es admin
export const useIsAdmin = (address: `0x${string}`) => {
  return useContractRead({
    address: USER_MANAGER_ADDRESS,
    abi: UserManagerABI,
    functionName: "admins",
    args: [address],
  });
};
