import { useReadContract, useWriteContract } from "wagmi";
import { Address, Abi } from "viem";
import CompanyManagerABI from "../../contracts-frontend/abis/CompanyManager.json";

const COMPANY_MANAGER_ABI = CompanyManagerABI as Abi;

export interface Company {
  companyAddress: Address;
  name: string;
  description: string;
  isActive: boolean;
  eventIds: bigint[];
}

/**
 * Función para verificar si una dirección es una empresa activa
 * @param contractAddress Dirección del contrato CompanyManager
 * @param companyAddress Dirección de la empresa a verificar
 * @returns Hook de wagmi que retorna true si la empresa está activa
 */
export const isActiveCompany = (
  contractAddress: Address,
  companyAddress: Address
) => {
  return useReadContract({
    address: contractAddress,
    abi: COMPANY_MANAGER_ABI,
    functionName: "isActiveCompany",
    args: [companyAddress],
    query: {
      enabled:
        !!companyAddress &&
        companyAddress !== "0x0000000000000000000000000000000000000000",
      staleTime: 1000 * 60 * 30, // 30 minutos - aumentado para mejor persistencia
      gcTime: 1000 * 60 * 60 * 24, // 24 horas - mantener en cache todo el día
      refetchOnWindowFocus: false, // No refetch automático para evitar parpadeos
      refetchOnReconnect: true, // Re-verificar al reconectar
      refetchOnMount: false, // No refetch al montar si hay cache válido
    },
  });
};

/**
 * Hook para registrar una empresa
 * @returns Objeto con la función registerCompany y estados
 */
export const useRegisterCompany = () => {
  const { writeContractAsync, ...rest } = useWriteContract();

  const registerCompany = async (
    contractAddress: Address,
    name: string,
    description: string
  ) => {
    return await writeContractAsync({
      address: contractAddress,
      abi: COMPANY_MANAGER_ABI,
      functionName: "registerCompany",
      args: [name, description],
    });
  };

  return { registerCompany, ...rest };
};

/**
 * Función para obtener información de una empresa
 * @param contractAddress Dirección del contrato CompanyManager
 * @param companyAddress Dirección de la empresa
 * @returns Hook de wagmi que retorna la información de la empresa
 */
export const getCompany = (
  contractAddress: Address,
  companyAddress: Address
) => {
  return useReadContract({
    address: contractAddress,
    abi: COMPANY_MANAGER_ABI,
    functionName: "getCompany",
    args: [companyAddress],
    query: {
      enabled:
        !!companyAddress &&
        companyAddress !== "0x0000000000000000000000000000000000000000",
      staleTime: 1000 * 60 * 5, // 5 minutos
      gcTime: 1000 * 60 * 30, // 30 minutos
    },
  });
};

/**
 * Función para obtener los eventos de una empresa
 * @param contractAddress Dirección del contrato CompanyManager
 * @param companyAddress Dirección de la empresa
 * @returns Hook de wagmi que retorna array de IDs de eventos
 */
export const getCompanyEvents = (
  contractAddress: Address,
  companyAddress: Address
) => {
  return useReadContract({
    address: contractAddress,
    abi: COMPANY_MANAGER_ABI,
    functionName: "getCompanyEvents",
    args: [companyAddress],
    query: {
      enabled:
        !!companyAddress &&
        companyAddress !== "0x0000000000000000000000000000000000000000",
      staleTime: 1000 * 30, // 30 segundos - actualizar más seguido para eventos
      gcTime: 1000 * 60 * 15, // 15 minutos
      refetchInterval: 1000 * 30, // Refetch cada 30 segundos para ver nuevos eventos
    },
  });
};
