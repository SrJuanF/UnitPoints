import {
  useReadContract,
  useWriteContract,
  UseReadContractReturnType,
} from "wagmi";
import { Address } from "viem";
import UnitPointsTokensABI from "../abis/UnitPointsTokens.json";

const UNITPOINTS_TOKENS_ABI = UnitPointsTokensABI;

/**
 * Función para obtener el nombre del token
 * @param contractAddress Dirección del contrato UnitpointsTokens
 * @returns UseReadContractReturnType<string> - Hook de wagmi que retorna el nombre del token
 */
export const name = (
  contractAddress: Address
): UseReadContractReturnType<string> => {
  return useReadContract({
    address: contractAddress,
    abi: UNITPOINTS_TOKENS_ABI,
    functionName: "name",
  });
};

/**
 * Función para obtener el símbolo del token
 * @param contractAddress Dirección del contrato UnitpointsTokens
 * @returns UseReadContractReturnType<string> - Hook de wagmi que retorna el símbolo del token
 */
export const symbol = (
  contractAddress: Address
): UseReadContractReturnType<string> => {
  return useReadContract({
    address: contractAddress,
    abi: UNITPOINTS_TOKENS_ABI,
    functionName: "symbol",
  });
};

/**
 * Función para obtener los decimales del token
 * @param contractAddress Dirección del contrato UnitpointsTokens
 * @returns UseReadContractReturnType<number> - Hook de wagmi que retorna los decimales del token
 */
export const decimals = (
  contractAddress: Address
): UseReadContractReturnType<number> => {
  return useReadContract({
    address: contractAddress,
    abi: UNITPOINTS_TOKENS_ABI,
    functionName: "decimals",
  });
};

/**
 * Función para obtener el suministro total del token
 * @param contractAddress Dirección del contrato UnitpointsTokens
 * @returns UseReadContractReturnType<bigint> - Hook de wagmi que retorna el suministro total
 */
export const totalSupply = (
  contractAddress: Address
): UseReadContractReturnType<bigint> => {
  return useReadContract({
    address: contractAddress,
    abi: UNITPOINTS_TOKENS_ABI,
    functionName: "totalSupply",
  });
};

/**
 * Función para obtener el balance de una dirección
 * @param contractAddress Dirección del contrato UnitpointsTokens
 * @param account Dirección de la cuenta
 * @returns UseReadContractReturnType<bigint> - Hook de wagmi que retorna el balance de la cuenta
 */
export const balanceOf = (
  contractAddress: Address,
  account: Address
): UseReadContractReturnType<bigint> => {
  return useReadContract({
    address: contractAddress,
    abi: UNITPOINTS_TOKENS_ABI,
    functionName: "balanceOf",
    args: [account],
  });
};

/**
 * Función para obtener la cantidad permitida para gastar
 * @param contractAddress Dirección del contrato UnitpointsTokens
 * @param owner Dirección del propietario
 * @param spender Dirección del gastador
 * @returns UseReadContractReturnType<bigint> - Hook de wagmi que retorna la cantidad permitida
 */
export const allowance = (
  contractAddress: Address,
  owner: Address,
  spender: Address
): UseReadContractReturnType<bigint> => {
  return useReadContract({
    address: contractAddress,
    abi: UNITPOINTS_TOKENS_ABI,
    functionName: "allowance",
    args: [owner, spender],
  });
};

/**
 * Función para obtener la descripción del sector
 * @param contractAddress Dirección del contrato UnitpointsTokens
 * @returns UseReadContractReturnType<string> - Hook de wagmi que retorna la descripción del sector
 */
export const sectorDescription = (
  contractAddress: Address
): UseReadContractReturnType<string> => {
  return useReadContract({
    address: contractAddress,
    abi: UNITPOINTS_TOKENS_ABI,
    functionName: "sectorDescription",
  });
};

/**
 * Función para transferir tokens
 * @param contractAddress Dirección del contrato
 * @param to Dirección de destino
 * @param amount Cantidad a transferir
 * @returns Promise<void> - Transacción para transferir tokens
 */
export const transfer = (
  contractAddress: Address,
  to: Address,
  amount: bigint
): Promise<void> => {
  const { writeContract } = useWriteContract();

  return writeContract({
    address: contractAddress,
    abi: UNITPOINTS_TOKENS_ABI,
    functionName: "transfer",
    args: [to, amount],
  });
};

/**
 * Función para aprobar el gasto de tokens
 * @param contractAddress Dirección del contrato
 * @param spender Dirección del gastador
 * @param amount Cantidad a aprobar
 * @returns Promise<void> - Transacción para aprobar el gasto
 */
export const approve = (
  contractAddress: Address,
  spender: Address,
  amount: bigint
): Promise<void> => {
  const { writeContract } = useWriteContract();

  return writeContract({
    address: contractAddress,
    abi: UNITPOINTS_TOKENS_ABI,
    functionName: "approve",
    args: [spender, amount],
  });
};

/**
 * Función para transferir tokens desde una dirección
 * @param contractAddress Dirección del contrato
 * @param from Dirección de origen
 * @param to Dirección de destino
 * @param amount Cantidad a transferir
 * @returns Promise<void> - Transacción para transferir tokens desde una dirección
 */
export const transferFrom = (
  contractAddress: Address,
  from: Address,
  to: Address,
  amount: bigint
): Promise<void> => {
  const { writeContract } = useWriteContract();

  return writeContract({
    address: contractAddress,
    abi: UNITPOINTS_TOKENS_ABI,
    functionName: "transferFrom",
    args: [from, to, amount],
  });
};
