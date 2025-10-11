import { useReadContract, useWriteContract, UseReadContractReturnType } from "wagmi";
import { Address, Abi } from "viem";
import EventManagerABI from "../../contracts-frontend/abis/EventManager.json";

const EVENT_MANAGER_ABI = EventManagerABI as Abi;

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
 * @returns Objeto con la función addActivity y estados
 */
export const useAddActivity = () => {
  const { writeContractAsync, ...rest } = useWriteContract();

  const addActivity = async (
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
  ) => {
    return await writeContractAsync({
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

  return { addActivity, ...rest };
};

/**
 * Hook para obtener información de un evento
 * @returns Hook de wagmi que retorna la información del evento
 */
export const useGetEventInfo = (contractAddress: Address, eventId: bigint) => {
  return useReadContract({
    address: contractAddress,
    abi: EVENT_MANAGER_ABI,
    functionName: "getEventInfo",
    args: [eventId],
  });
};

/**
 * Hook para obtener información de una actividad
 * @returns Hook de wagmi que retorna la información de la actividad
 */
export const useGetActivityInfo = (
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
 * Hook para obtener las actividades de un evento
 * @returns Hook de wagmi que retorna un array con los IDs de las actividades del evento
 */
export const useGetEventActivities = (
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
 * Hook para obtener un evento específico
 * @returns Hook de wagmi que retorna la información del evento
 */
export const useGetEvents = (contractAddress: Address, eventId: bigint) => {
  return useReadContract({
    address: contractAddress,
    abi: EVENT_MANAGER_ABI,
    functionName: "events",
    args: [eventId],
  });
};

/**
 * Hook para obtener el contador de eventos (nextEventId)
 * @returns Hook de wagmi que retorna el número total de eventos creados
 */
export const useGetNextEventId = (contractAddress: Address) => {
  return useReadContract({
    address: contractAddress,
    abi: EVENT_MANAGER_ABI,
    functionName: "nextEventId",
  });
};
