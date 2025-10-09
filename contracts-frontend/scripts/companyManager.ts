import { useContractRead, useWriteContract } from "wagmi";
import { parseEther } from "viem";
import CompanyManagerABI from "../abis/CompanyManager.json";
import { CONTRACT_ADDRESSES } from "../addresses";

const COMPANY_MANAGER_ADDRESS = CONTRACT_ADDRESSES.companyManager;

// Hook para verificar si una empresa está activa
export const useIsActiveCompany = (companyAddress: `0x${string}`) => {
  return useContractRead({
    address: COMPANY_MANAGER_ADDRESS,
    abi: CompanyManagerABI,
    functionName: "isActiveCompany",
    args: [companyAddress],
  });
};

// Hook para registrar una empresa
export const useRegisterCompany = () => {
  return useWriteContract();
};

// Hook para obtener información de una empresa
export const useGetCompany = (companyAddress: `0x${string}`) => {
  return useContractRead({
    address: COMPANY_MANAGER_ADDRESS,
    abi: CompanyManagerABI,
    functionName: "getCompany",
    args: [companyAddress],
  });
};

// Hook para obtener eventos de una empresa
export const useGetCompanyEvents = (companyAddress: `0x${string}`) => {
  return useContractRead({
    address: COMPANY_MANAGER_ADDRESS,
    abi: CompanyManagerABI,
    functionName: "getCompanyEvents",
    args: [companyAddress],
  });
};

// Hook para agregar evento a empresa (solo admin)
export const useAddEventToCompany = () => {
  return useWriteContract();
};

// Hook para desactivar una empresa (solo admin)
export const useDeactivateCompany = () => {
  return useWriteContract();
};

// Hook para reactivar una empresa (solo admin)
export const useReactivateCompany = () => {
  return useWriteContract();
};

// Hook para otorgar permisos de admin (solo admin)
export const useGrantAdmin = () => {
  return useWriteContract();
};

// Hook para verificar si una dirección es admin
export const useIsAdmin = (address: `0x${string}`) => {
  return useContractRead({
    address: COMPANY_MANAGER_ADDRESS,
    abi: CompanyManagerABI,
    functionName: "admins",
    args: [address],
  });
};
