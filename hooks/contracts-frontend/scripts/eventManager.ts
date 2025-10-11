import {
  useReadContract,
  useWriteContract,
  UseReadContractReturnType,
} from "wagmi";
import { Address } from "viem";
import EventManagerABI from "../../contracts-frontend/abis/EventManager.json";

const EVENT_MANAGER_ABI = EventManagerABI;

export enum ActivityType {
  REDEEM = 0, 
  EARN = 1, 
  VOTE = 2 
}

export enum ProposalType {
  GENERAL = 0,
  SECTOR = 1,
  TOKEN_MINT = 2,
  PARAMETER = 3
}

export interface Event {
  eventId: bigint;
  companyAddress: Address;
  name: string;
  description: string;
  sectorId: bigint;
  startDate: bigint;
  endDate: bigint;
  isActive: boolean;
  activityIds: bigint[];
}

export interface Activity {
  activityId: bigint;
  eventId: bigint;
  name: string;
  description: string;
  activityType: ActivityType;
  pointsReward: bigint;
  maxParticipants: bigint;
  currentParticipants: bigint;
  isActive: boolean;
}

/**
 * Función para crear un evento
 * @param contractAddress Dirección del contrato
 * @param name Nombre del evento
 * @param description Descripción del evento
 * @param sectorId ID del sector
 * @param startDate Fecha de inicio
 * @param endDate Fecha de fin
 * @returns Promise<void> - Transacción para crear el evento
 */
export const createEvent = (
  contractAddress: Address,
  name: string,
  description: string,
  sectorId: bigint,
  startDate: bigint,
  endDate: bigint
): Promise<void> => {
  const { writeContract } = useWriteContract();

  return writeContract({
    address: contractAddress,
    abi: EVENT_MANAGER_ABI,
    functionName: "createEvent",
    args: [name, description, sectorId, startDate, endDate],
  });
};

/**
 * Función para agregar una actividad a un evento
 * @param contractAddress Dirección del contrato
 * @param eventId ID del evento
 * @param name Nombre de la actividad
 * @param description Descripción de la actividad
 * @param activityType Tipo de actividad
 * @param pointsReward Puntos de recompensa
 * @param maxParticipants Máximo de participantes
 * @param proposalType Tipo de propuesta
 * @param votingPeriod Período de votación
 * @param minVotingPower Poder de voto mínimo
 * @param quorumThreshold Umbral de quorum
 * @param approvalThreshold Umbral de aprobación
 * @returns Promise<void> - Transacción para agregar la actividad
 */
export const addActivity = (
  contractAddress: Address,
  eventId: bigint,
  name: string,
  description: string,
  activityType: ActivityType,
  pointsReward: bigint,
  maxParticipants: bigint,
  proposalType: ProposalType,
  votingPeriod: bigint,
  minVotingPower: bigint,
  quorumThreshold: bigint,
  approvalThreshold: bigint,
): Promise<void> => {
  const { writeContract } = useWriteContract();

  return writeContract({
    address: contractAddress,
    abi: EVENT_MANAGER_ABI,
    functionName: "addActivity",
    args: [
      eventId,
      name,
      description,
      activityType,
      pointsReward,
      maxParticipants,
      proposalType,
      votingPeriod,
      minVotingPower,
      quorumThreshold,
      approvalThreshold,
    ],
  });
};

/**
 * Función para obtener información de un evento
 * @param contractAddress Dirección del contrato EventManager
 * @param eventId ID del evento
 * @returns UseReadContractReturnType<[string, string, bigint, Address, boolean]> - Hook de wagmi que retorna la información del evento
 */
export const getEventInfo = (
  contractAddress: Address,
  eventId: bigint
): UseReadContractReturnType<[string, string, bigint, Address, boolean]> => {
  return useReadContract({
    address: contractAddress,
    abi: EVENT_MANAGER_ABI,
    functionName: "getEventInfo",
    args: [eventId],
  });
};

/**
 * Función para obtener información de una actividad
 * @param contractAddress Dirección del contrato EventManager
 * @param eventId ID del evento
 * @param activityName ID de la actividad
 * @returns UseReadContractReturnType<[string, string, bigint]> - Hook de wagmi que retorna la información de la actividad
 */
export const getActivityInfo = (
  contractAddress: Address,
  eventId: bigint,
  activityName: string
): UseReadContractReturnType<[string, string, bigint]> => {
  return useReadContract({
    address: contractAddress,
    abi: EVENT_MANAGER_ABI,
    functionName: "getActivityInfo",
    args: [eventId, activityName],
  });
};

/**
 * Función para obtener las actividades de un evento
 * @param contractAddress Dirección del contrato EventManager
 * @param eventId ID del evento
 * @returns UseReadContractReturnType<bigint[]> - Hook de wagmi que retorna un array con los IDs de las actividades del evento
 */
export const getEventActivities = (
  contractAddress: Address,
  eventId: bigint
): UseReadContractReturnType<bigint[]> => {
  return useReadContract({
    address: contractAddress,
    abi: EVENT_MANAGER_ABI,
    functionName: "getEventActivities",
    args: [eventId],
  });
};

/**
 * Función para obtener un evento específico
 * @param contractAddress Dirección del contrato EventManager
 * @param eventId ID del evento
 * @returns UseReadContractReturnType<[string, string, bigint, Address, boolean]> - Hook de wagmi que retorna la información del evento
 */
export const events = (
  contractAddress: Address,
  eventId: bigint
): UseReadContractReturnType<[string, string, bigint, Address, boolean]> => {
  return useReadContract({
    address: contractAddress,
    abi: EVENT_MANAGER_ABI,
    functionName: "events",
    args: [eventId],
  });
};
