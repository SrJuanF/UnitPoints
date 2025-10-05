# Hooks Reference for Smart Contract Development

This document provides detailed information about each React hook and the smart contract functions they require. Use this as a reference when implementing the Solidity contracts in Hardhat.

---

## User Hooks (hooks/user/)

### 1. useToken

**File:** `hooks/user/use-token.ts`  
**Contract:** UnitPointsToken  
**Purpose:** Manages UPT token balance and transfers for users

#### Functions

##### `fetchBalance(account: string)`
Fetches the token balance for a specific account.

**Contract Call:**
```solidity
function balanceOf(address account) external view returns (uint256)
