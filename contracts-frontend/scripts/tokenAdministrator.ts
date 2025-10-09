import { useContractRead, useWriteContract } from "wagmi";
import { parseEther } from "viem";
import TokenAdministratorABI from "../abis/TokenAdministrator.json";
import { CONTRACT_ADDRESSES } from "../addresses";

const TOKEN_ADMINISTRATOR_ADDRESS = CONTRACT_ADDRESSES.tokenAdministrator;

// Hook para suscribirse a un evento
export const useSubscribeToEvent = () => {
  return useWriteContract();
};

// Hook para participar en una actividad
export const useParticipateInActivity = () => {
  return useWriteContract();
};

// Hook para ejecutar propuesta DAO (solo admin)
export const useExecuteDAOProposal = () => {
  return useWriteContract();
};

// Hook para registrar token de sector (solo admin)
export const useRegisterSectorToken = () => {
  return useWriteContract();
};

// Hook para configurar contratos auxiliares (solo admin)
export const useSetAuxiliaryContracts = () => {
  return useWriteContract();
};

// Hook para otorgar permisos de admin (solo admin)
export const useGrantAdmin = () => {
  return useWriteContract();
};

// Hook para obtener contratos auxiliares
export const useGetAuxiliaryContracts = () => {
  return useContractRead({
    address: TOKEN_ADMINISTRATOR_ADDRESS,
    abi: TokenAdministratorABI,
    functionName: "getAuxiliaryContracts",
  });
};

// Hook para obtener token de sector
export const useGetSectorToken = (sectorId: number) => {
  return useContractRead({
    address: TOKEN_ADMINISTRATOR_ADDRESS,
    abi: TokenAdministratorABI,
    functionName: "getSectorToken",
    args: [sectorId],
  });
};

// Hook para obtener total de sectores
export const useGetTotalSectors = () => {
  return useContractRead({
    address: TOKEN_ADMINISTRATOR_ADDRESS,
    abi: TokenAdministratorABI,
    functionName: "getTotalSectors",
  });
};

// Hook para verificar si una dirección es admin
export const useIsAdmin = (address: `0x${string}`) => {
  return useContractRead({
    address: TOKEN_ADMINISTRATOR_ADDRESS,
    abi: TokenAdministratorABI,
    functionName: "admins",
    args: [address],
  });
};

// Hook para obtener dirección del EventManager
export const useGetEventManager = () => {
  return useContractRead({
    address: TOKEN_ADMINISTRATOR_ADDRESS,
    abi: TokenAdministratorABI,
    functionName: "eventManager",
  });
};

// Hook para obtener dirección del UserManager
export const useGetUserManager = () => {
  return useContractRead({
    address: TOKEN_ADMINISTRATOR_ADDRESS,
    abi: TokenAdministratorABI,
    functionName: "userManager",
  });
};

// Hook para obtener dirección del DAOGovernance
export const useGetDAOGovernance = () => {
  return useContractRead({
    address: TOKEN_ADMINISTRATOR_ADDRESS,
    abi: TokenAdministratorABI,
    functionName: "daoGovernance",
  });
};
