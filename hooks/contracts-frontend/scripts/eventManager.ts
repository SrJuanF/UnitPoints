import { useReadContract, useWriteContract } from "wagmi";
import { Address, Abi } from "viem";
import EventManagerABI from "../../contracts-frontend/abis/EventManager.json";

const EVENT_MANAGER_ABI = EventManagerABI as Abi;

export enum ActivityType {
  REDEEM = 0,
  EARN = 1,
  VOTE = 2,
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
 * Hook para crear un evento
 * @returns Objeto con la función writeContract y estados
 */
export const useCreateEvent = () => {
  const { writeContractAsync, ...rest } = useWriteContract();

  const createEvent = async (
    contractAddress: Address,
    name: string,
    description: string,
    sectorId: bigint,
    startDate: bigint,
    endDate: bigint
  ) => {
    return await writeContractAsync({
      address: contractAddress,
      abi: EVENT_MANAGER_ABI,
      functionName: "createEvent",
      args: [name, description, sectorId, startDate, endDate],
    });
  };

  return { createEvent, ...rest };
};

/**
 * Hook para agregar una actividad a un evento
 * @returns Objeto con la función writeContract y estados
 */
export const useAddActivity = () => {
  const { writeContractAsync, ...rest } = useWriteContract();

  const addActivity = async (
    contractAddress: Address,
    eventId: bigint,
    activityName: string,
    description: string,
    activityType: ActivityType,
    points: bigint,
    maxParticipants: bigint,
    proposalType: number = 0, // Default: Standard proposal
    votingPeriod: bigint = BigInt(7 * 24 * 60 * 60), // 7 days in seconds
    minVotingPower: bigint = BigInt(100),
    quorumThreshold: number = 50, // 50%
    approvalThreshold: number = 50 // 50%
  ) => {
    return await writeContractAsync({
      address: contractAddress,
      abi: EVENT_MANAGER_ABI,
      functionName: "addActivity",
      args: [
        eventId,
        activityName,
        description,
        activityType,
        points,
        maxParticipants,
        proposalType,
        votingPeriod,
        minVotingPower,
        quorumThreshold,
        approvalThreshold,
      ],
    });
  };

  return { addActivity, ...rest };
};

/**
 * Función para obtener información de un evento
 * @param contractAddress Dirección del contrato EventManager
 * @param eventId ID del evento
 * @returns Hook de wagmi que retorna la información del evento
 */
export const getEventInfo = (contractAddress: Address, eventId: bigint) => {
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
 * @param activityId ID de la actividad
 * @returns Hook de wagmi que retorna la información de la actividad
 */
export const getActivityInfo = (
  contractAddress: Address,
  eventId: bigint,
  activityId: bigint
) => {
  return useReadContract({
    address: contractAddress,
    abi: EVENT_MANAGER_ABI,
    functionName: "getActivityInfo",
    args: [eventId, activityId],
  });
};

/**
 * Función para obtener las actividades de un evento
 * @param contractAddress Dirección del contrato EventManager
 * @param eventId ID del evento
 * @returns Hook de wagmi que retorna un array con los IDs de las actividades del evento
 */
export const getEventActivities = (
  contractAddress: Address,
  eventId: bigint
) => {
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
 * @returns Hook de wagmi que retorna la información del evento
 */
export const events = (contractAddress: Address, eventId: bigint) => {
  return useReadContract({
    address: contractAddress,
    abi: EVENT_MANAGER_ABI,
    functionName: "events",
    args: [eventId],
  });
};

/**
 * Función para obtener el contador de eventos (nextEventId)
 * @param contractAddress Dirección del contrato EventManager
 * @returns Hook de wagmi que retorna el número total de eventos creados
 */
export const getNextEventId = (contractAddress: Address) => {
  return useReadContract({
    address: contractAddress,
    abi: EVENT_MANAGER_ABI,
    functionName: "nextEventId",
  });
};
