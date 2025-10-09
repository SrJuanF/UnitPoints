// Export Company Manager hooks
export {
  useIsActiveCompany,
  useRegisterCompany,
  useGetCompany,
  useGetCompanyEvents as useGetCompanyEventsFromManager,
  useAddEventToCompany,
  useDeactivateCompany,
  useReactivateCompany,
  useGrantAdmin as useGrantAdminCompany,
  useIsAdmin as useIsAdminCompany,
} from "./scripts/companyManager";

// Export Event Manager hooks
export {
  useCreateEvent,
  useUpdateEvent,
  useCancelEvent,
  useFinalizeEvent,
  useAddActivityToEvent,
  useUpdateActivity,
  useRemoveActivityFromEvent,
  useGrantAdmin as useGrantAdminEvent,
  useGetEvent,
  useGetEventActivity,
  useGetEventActivities,
  useGetCompanyEvents as useGetCompanyEventsFromEvent,
  useGetEventsBySector,
  useGetTotalEvents,
  useIsAdmin as useIsAdminEvent,
  useGetCompanyManager,
  useGetTokenAdministrator,
} from "./scripts/eventManager";

// Export User Manager hooks
export {
  useIsUserRegistered,
  useRegisterUser,
  useGetUser,
  useIsUserSubscribed,
  useGetUserSubscribedEvents,
  useSubscribeToEvent as useSubscribeToEventUser,
  useDeactivateUser,
  useReactivateUser,
  useGrantAdmin as useGrantAdminUser,
  useIsAdmin as useIsAdminUser,
} from "./scripts/userManager";

// Export Unit Points Tokens hooks
export {
  useBalanceOf,
  useTotalSupply,
  useAllowance,
  useTransfer,
  useTransferFrom,
  useApprove,
  useBurn,
  useBurnFrom,
  useMint,
  useGrantAdmin as useGrantAdminToken,
  useTokenInfo,
  useIsAdmin as useIsAdminToken,
} from "./scripts/unitPointsTokens";

// Export Token Administrator hooks
export {
  useSubscribeToEvent as useSubscribeToEventAdmin,
  useParticipateInActivity,
  useExecuteDAOProposal,
  useRegisterSectorToken,
  useSetAuxiliaryContracts,
  useGrantAdmin as useGrantAdminTokenAdmin,
  useGetAuxiliaryContracts,
  useGetSectorToken,
  useGetTotalSectors,
  useIsAdmin as useIsAdminTokenAdmin,
  useGetEventManager,
  useGetUserManager,
  useGetDAOGovernance,
} from "./scripts/tokenAdministrator";

// Export contract addresses
export { CONTRACT_ADDRESSES } from "./addresses";

// Export ABIs
export { default as CompanyManagerABI } from "./abis/CompanyManager.json";
export { default as EventManagerABI } from "./abis/EventManager.json";
export { default as UserManagerABI } from "./abis/UserManager.json";
export { default as UnitPointsTokensABI } from "./abis/UnitPointsTokens.json";
export { default as TokenAdministratorABI } from "./abis/TokenAdministrator.json";
