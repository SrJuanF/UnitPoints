import {
  useReadContract,
  useWriteContract,
  UseReadContractReturnType,
  UseWriteContractReturnType,
} from "wagmi";
import { Address } from "viem";
import CompanyManagerABI from "../../contracts-frontend/abis/CompanyManager.json";

const COMPANY_MANAGER_ABI = CompanyManagerABI;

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
 * @returns UseReadContractReturnType<boolean> - Hook de wagmi que retorna true si la empresa está activa
 */
export const isActiveCompany = (
  contractAddress: Address,
  companyAddress: Address
): UseReadContractReturnType<boolean> => {
  return useReadContract({
    address: contractAddress,
    abi: COMPANY_MANAGER_ABI,
    functionName: "isActiveCompany",
    args: [companyAddress],
  });
};

/**
 * Función para registrar una empresa
 * @param contractAddress Dirección del contrato
 * @param name Nombre de la empresa
 * @param description Descripción de la empresa
 * @returns Promise<void> - Transacción para registrar la empresa
 */
export const registerCompany = (
  contractAddress: Address,
  name: string,
  description: string
): Promise<void> => {
  const { writeContract } = useWriteContract();

  return writeContract({
    address: contractAddress,
    abi: COMPANY_MANAGER_ABI,
    functionName: "registerCompany",
    args: [name, description],
  });
};

/**
 * Función para obtener información de una empresa
 * @param contractAddress Dirección del contrato CompanyManager
 * @param companyAddress Dirección de la empresa
 * @returns UseReadContractReturnType<Company> - Hook de wagmi que retorna la información de la empresa
 */
export const getCompany = (
  contractAddress: Address,
  companyAddress: Address
): UseReadContractReturnType<Company> => {
  return useReadContract({
    address: contractAddress,
    abi: COMPANY_MANAGER_ABI,
    functionName: "getCompany",
    args: [companyAddress],
  });
};

/**
 * Función para obtener los eventos de una empresa
 * @param contractAddress Dirección del contrato CompanyManager
 * @param companyAddress Dirección de la empresa
 * @returns UseReadContractReturnType<bigint[]> - Hook de wagmi que retorna array de IDs de eventos
 */
export const getCompanyEvents = (
  contractAddress: Address,
  companyAddress: Address
): UseReadContractReturnType<bigint[]> => {
  return useReadContract({
    address: contractAddress,
    abi: COMPANY_MANAGER_ABI,
    functionName: "getCompanyEvents",
    args: [companyAddress],
  });
};
