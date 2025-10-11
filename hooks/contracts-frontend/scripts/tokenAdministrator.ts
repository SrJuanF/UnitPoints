import {
  useReadContract,
  useWriteContract,
  UseReadContractReturnType,
} from "wagmi";
import { Address } from "viem";
import TokenAdministratorABI from "../../../contracts-frontend/abis/TokenAdministrator.json";

const TOKEN_ADMINISTRATOR_ABI = TokenAdministratorABI;

/**
 * Función para suscribirse a un evento
 * @param contractAddress Dirección del contrato
 * @param eventId ID del evento
 * @returns Promise<void> - Transacción para suscribirse al evento
 */
export const subscribeToEvent = (
  contractAddress: Address,
  eventId: bigint
): Promise<void> => {
  const { writeContract } = useWriteContract();

  return writeContract({
    address: contractAddress,
    abi: TOKEN_ADMINISTRATOR_ABI,
    functionName: "subscribeToEvent",
    args: [eventId],
  });
};

/**
 * Función para participar en una actividad
 * @param contractAddress Dirección del contrato
 * @param eventId ID del evento
 * @param activityName ID de la actividad
 * @returns Promise<void> - Transacción para participar en la actividad
 */
export const participateInActivity = (
  contractAddress: Address,
  eventId: bigint,
  activityName: string,
  support: boolean
): Promise<void> => {
  const { writeContract } = useWriteContract();

  return writeContract({
    address: contractAddress,
    abi: TOKEN_ADMINISTRATOR_ABI,
    functionName: "participateInActivity",
    args: [eventId, activityName, support],
  });
};
