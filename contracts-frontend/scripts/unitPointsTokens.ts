import { useContractRead, useWriteContract } from "wagmi";
import { parseEther } from "viem";
import UnitPointsTokensABI from "../abis/UnitPointsTokens.json";
import { CONTRACT_ADDRESSES } from "../addresses";

const UNIT_POINTS_TOKENS_ADDRESS = CONTRACT_ADDRESSES.unitPointsTokens;

// Hook para obtener balance de tokens
export const useBalanceOf = (account: `0x${string}`) => {
  return useContractRead({
    address: UNIT_POINTS_TOKENS_ADDRESS,
    abi: UnitPointsTokensABI,
    functionName: "balanceOf",
    args: [account],
  });
};

// Hook para obtener total supply
export const useTotalSupply = () => {
  return useContractRead({
    address: UNIT_POINTS_TOKENS_ADDRESS,
    abi: UnitPointsTokensABI,
    functionName: "totalSupply",
  });
};

// Hook para obtener allowance
export const useAllowance = (owner: `0x${string}`, spender: `0x${string}`) => {
  return useContractRead({
    address: UNIT_POINTS_TOKENS_ADDRESS,
    abi: UnitPointsTokensABI,
    functionName: "allowance",
    args: [owner, spender],
  });
};

// Hook para transferir tokens
export const useTransfer = () => {
  return useWriteContract();
};

// Hook para transferir tokens desde otra dirección
export const useTransferFrom = () => {
  return useWriteContract();
};

// Hook para aprobar tokens
export const useApprove = () => {
  return useWriteContract();
};

// Hook para quemar tokens (solo admin)
export const useBurn = () => {
  return useWriteContract();
};

// Hook para quemar tokens desde otra dirección (solo admin)
export const useBurnFrom = () => {
  return useWriteContract();
};

// Hook para mintear tokens (solo admin)
export const useMint = () => {
  return useWriteContract();
};

// Hook para otorgar permisos de admin (solo admin)
export const useGrantAdmin = () => {
  return useWriteContract();
};

// Hook para obtener información del token
export const useTokenInfo = () => {
  const name = useContractRead({
    address: UNIT_POINTS_TOKENS_ADDRESS,
    abi: UnitPointsTokensABI,
    functionName: "name",
  });

  const symbol = useContractRead({
    address: UNIT_POINTS_TOKENS_ADDRESS,
    abi: UnitPointsTokensABI,
    functionName: "symbol",
  });

  const decimals = useContractRead({
    address: UNIT_POINTS_TOKENS_ADDRESS,
    abi: UnitPointsTokensABI,
    functionName: "decimals",
  });

  const sectorDescription = useContractRead({
    address: UNIT_POINTS_TOKENS_ADDRESS,
    abi: UnitPointsTokensABI,
    functionName: "sectorDescription",
  });

  return {
    name,
    symbol,
    decimals,
    sectorDescription,
  };
};

// Hook para verificar si una dirección es admin
export const useIsAdmin = (address: `0x${string}`) => {
  return useContractRead({
    address: UNIT_POINTS_TOKENS_ADDRESS,
    abi: UnitPointsTokensABI,
    functionName: "admins",
    args: [address],
  });
};
