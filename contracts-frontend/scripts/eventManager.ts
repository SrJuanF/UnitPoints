import { useContractRead, useWriteContract } from "wagmi";
import { parseEther } from "viem";
import EventManagerABI from "../abis/EventManager.json";
import { CONTRACT_ADDRESSES } from "../addresses";

const EVENT_MANAGER_ADDRESS = CONTRACT_ADDRESSES.eventManager;

// Hook para crear un evento
export const useCreateEvent = () => {
  return useWriteContract();
};

// Hook para actualizar un evento
export const useUpdateEvent = () => {
  return useWriteContract();
};

// Hook para cancelar un evento
export const useCancelEvent = () => {
  return useWriteContract();
};

// Hook para finalizar un evento
export const useFinalizeEvent = () => {
  return useWriteContract();
};

// Hook para agregar actividad a un evento
export const useAddActivityToEvent = () => {
  return useWriteContract();
};

// Hook para actualizar actividad de un evento
export const useUpdateActivity = () => {
  return useWriteContract();
};

// Hook para eliminar actividad de un evento
export const useRemoveActivityFromEvent = () => {
  return useWriteContract();
};

// Hook para otorgar permisos de admin
export const useGrantAdmin = () => {
  return useWriteContract();
};

// Hook para obtener información de un evento
export const useGetEvent = (eventId: number) => {
  return useContractRead({
    address: EVENT_MANAGER_ADDRESS,
    abi: EventManagerABI,
    functionName: "getEvent",
    args: [eventId],
  });
};

// Hook para obtener actividad de un evento
export const useGetEventActivity = (eventId: number, activityName: string) => {
  return useContractRead({
    address: EVENT_MANAGER_ADDRESS,
    abi: EventManagerABI,
    functionName: "getEventActivity",
    args: [eventId, activityName],
  });
};

// Hook para obtener todas las actividades de un evento
export const useGetEventActivities = (eventId: number) => {
  return useContractRead({
    address: EVENT_MANAGER_ADDRESS,
    abi: EventManagerABI,
    functionName: "getEventActivities",
    args: [eventId],
  });
};

// Hook para obtener eventos de una empresa
export const useGetCompanyEvents = (companyAddress: `0x${string}`) => {
  return useContractRead({
    address: EVENT_MANAGER_ADDRESS,
    abi: EventManagerABI,
    functionName: "getCompanyEvents",
    args: [companyAddress],
  });
};

// Hook para obtener eventos por sector
export const useGetEventsBySector = (sectorId: number) => {
  return useContractRead({
    address: EVENT_MANAGER_ADDRESS,
    abi: EventManagerABI,
    functionName: "getEventsBySector",
    args: [sectorId],
  });
};

// Hook para obtener total de eventos
export const useGetTotalEvents = () => {
  return useContractRead({
    address: EVENT_MANAGER_ADDRESS,
    abi: EventManagerABI,
    functionName: "getTotalEvents",
  });
};

// Hook para verificar si una dirección es admin
export const useIsAdmin = (address: `0x${string}`) => {
  return useContractRead({
    address: EVENT_MANAGER_ADDRESS,
    abi: EventManagerABI,
    functionName: "admins",
    args: [address],
  });
};

// Hook para obtener dirección del CompanyManager
export const useGetCompanyManager = () => {
  return useContractRead({
    address: EVENT_MANAGER_ADDRESS,
    abi: EventManagerABI,
    functionName: "companyManager",
  });
};

// Hook para obtener dirección del TokenAdministrator
export const useGetTokenAdministrator = () => {
  return useContractRead({
    address: EVENT_MANAGER_ADDRESS,
    abi: EventManagerABI,
    functionName: "tokenAdministrator",
  });
};
