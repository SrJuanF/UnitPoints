import { useReadContract, useWriteContract } from "wagmi";
import { Address } from "viem";
import UserManagerABI from "../abis/UserManager.json";

const USER_MANAGER_ABI = UserManagerABI;

export interface User {
  userAddress: Address;
  name: string;
  email: string;
  isRegistered: boolean;
  subscribedEventIds: bigint[];
}

/**
 * Función para verificar si un usuario está registrado
 * @param contractAddress Dirección del contrato UserManager
 * @param userAddress Dirección del usuario a verificar
 * @returns UseReadContractReturnType<boolean> - Hook de wagmi que retorna true si el usuario está registrado
 */
export const isUserRegistered = (
  contractAddress: Address,
  userAddress: Address
) => {
  return useReadContract({
    address: contractAddress,
    abi: USER_MANAGER_ABI,
    functionName: "isUserRegistered",
    args: [userAddress],
  });
};

/**
 * Función para registrar un usuario
 * @param contractAddress Dirección del contrato
 * @param name Nombre del usuario
 * @param email Email del usuario
 * @returns Promise<void> - Transacción para registrar el usuario
 */
export const registerUser = (contractAddress: Address) => {
  const { writeContractAsync } = useWriteContract();
  return writeContractAsync({
    address: contractAddress,
    abi: USER_MANAGER_ABI,
    functionName: "registerUser",
    args: [],
  });
};

/**
 * Función para verificar si un usuario está suscrito a un evento
 * @param contractAddress Dirección del contrato UserManager
 * @param userAddress Dirección del usuario
 * @param eventId ID del evento
 * @returns UseReadContractReturnType<boolean> - Hook de wagmi que retorna true si está suscrito
 */
export const isUserSubscribed = (
  contractAddress: Address,
  userAddress: Address,
  eventId: bigint
) => {
  return useReadContract({
    address: contractAddress,
    abi: USER_MANAGER_ABI,
    functionName: "isUserSubscribed",
    args: [userAddress, eventId],
  });
};

/**
 * Función para obtener los eventos suscritos de un usuario
 * @param contractAddress Dirección del contrato UserManager
 * @param userAddress Dirección del usuario
 * @returns UseReadContractReturnType<bigint[]> - Hook de wagmi que retorna array de IDs de eventos suscritos
 */
export const getUserSubscribedEvents = (
  contractAddress: Address,
  userAddress: Address
) => {
  return useReadContract({
    address: contractAddress,
    abi: USER_MANAGER_ABI,
    functionName: "getUserSubscribedEvents",
    args: [userAddress],
  });
};

/**
 * Función para obtener información de un usuario
 * @param contractAddress Dirección del contrato UserManager
 * @param userAddress Dirección del usuario
 * @returns UseReadContractReturnType<User> - Hook de wagmi que retorna la información del usuario
 */
export const getUser = (contractAddress: Address, userAddress: Address) => {
  return useReadContract({
    address: contractAddress,
    abi: USER_MANAGER_ABI,
    functionName: "getUser",
    args: [userAddress],
  });
};

/**
 * Suscribirse a un evento
 * @param contractAddress Dirección del contrato UserManager
 * @param eventId ID del evento
 * @param userAddress Dirección del usuario (según ABI subscribeToEvent(uint256,address))
 */
export const subscribeToEvent = (
  contractAddress: Address,
  eventId: bigint,
  userAddress: Address
) => {
  const { writeContractAsync } = useWriteContract();
  return writeContractAsync({
    address: contractAddress,
    abi: USER_MANAGER_ABI,
    functionName: "subscribeToEvent",
    args: [eventId, userAddress],
  });
};
