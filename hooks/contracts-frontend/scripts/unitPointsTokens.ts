import { useReadContract, useWriteContract } from "wagmi";
import { Address, Abi } from "viem";
import UnitPointsTokensABI from "../abis/UnitPointsTokens.json";

const UNITPOINTS_TOKENS_ABI = UnitPointsTokensABI as Abi;

/**
 * Función para obtener el nombre del token
 * @param contractAddress Dirección del contrato UnitpointsTokens
 * @returns Hook de wagmi que retorna el nombre del token
 */
export const name = (contractAddress: Address) => {
  return useReadContract({
    address: contractAddress,
    abi: UNITPOINTS_TOKENS_ABI,
    functionName: "name",
  });
};

/**
 * Función para obtener el símbolo del token
 * @param contractAddress Dirección del contrato UnitpointsTokens
 * @returns Hook de wagmi que retorna el símbolo del token
 */
export const symbol = (contractAddress: Address) => {
  return useReadContract({
    address: contractAddress,
    abi: UNITPOINTS_TOKENS_ABI,
    functionName: "symbol",
  });
};

/**
 * Función para obtener los decimales del token
 * @param contractAddress Dirección del contrato UnitpointsTokens
 * @returns Hook de wagmi que retorna los decimales del token
 */
export const decimals = (contractAddress: Address) => {
  return useReadContract({
    address: contractAddress,
    abi: UNITPOINTS_TOKENS_ABI,
    functionName: "decimals",
  });
};

/**
 * Función para obtener el suministro total del token
 * @param contractAddress Dirección del contrato UnitpointsTokens
 * @returns Hook de wagmi que retorna el suministro total
 */
export const totalSupply = (contractAddress: Address) => {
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
 * @returns Hook de wagmi que retorna el balance de la cuenta
 */
export const balanceOf = (contractAddress: Address, account: Address) => {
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
 * @returns Hook de wagmi que retorna la cantidad permitida
 */
export const allowance = (
  contractAddress: Address,
  owner: Address,
  spender: Address
) => {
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
 * @returns Hook de wagmi que retorna la descripción del sector
 */
export const sectorDescription = (contractAddress: Address) => {
  return useReadContract({
    address: contractAddress,
    abi: UNITPOINTS_TOKENS_ABI,
    functionName: "sectorDescription",
  });
};

/**
 * Hook para transferir tokens
 * @returns Objeto con la función transfer y estados
 */
export const useTransfer = () => {
  const { writeContract, ...rest } = useWriteContract();

  const transfer = (contractAddress: Address, to: Address, amount: bigint) => {
    return writeContract({
      address: contractAddress,
      abi: UNITPOINTS_TOKENS_ABI,
      functionName: "transfer",
      args: [to, amount],
    });
  };

  return { transfer, ...rest };
};

/**
 * Hook para aprobar el gasto de tokens
 * @returns Objeto con la función approve y estados
 */
export const useApprove = () => {
  const { writeContract, ...rest } = useWriteContract();

  const approve = (
    contractAddress: Address,
    spender: Address,
    amount: bigint
  ) => {
    return writeContract({
      address: contractAddress,
      abi: UNITPOINTS_TOKENS_ABI,
      functionName: "approve",
      args: [spender, amount],
    });
  };

  return { approve, ...rest };
};

/**
 * Hook para transferir tokens desde una dirección
 * @returns Objeto con la función transferFrom y estados
 */
export const useTransferFrom = () => {
  const { writeContract, ...rest } = useWriteContract();

  const transferFrom = (
    contractAddress: Address,
    from: Address,
    to: Address,
    amount: bigint
  ) => {
    return writeContract({
      address: contractAddress,
      abi: UNITPOINTS_TOKENS_ABI,
      functionName: "transferFrom",
      args: [from, to, amount],
    });
  };

  return { transferFrom, ...rest };
};
