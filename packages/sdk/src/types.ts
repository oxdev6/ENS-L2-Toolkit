/**
 * Core type definitions for ENS + L2 Toolkit
 */

export type ChainId = number;

/**
 * Complete ENS name record with all associated data
 */
export interface NameRecord {
  name: string; // "alice.eth"
  owner: string | null; // address on the canonical chain
  resolver: string | null; // resolver contract address
  textRecords: Record<string, string>; // key -> value
  addrRecords: Record<number, string>; // chainId -> address
  contentHash?: string | null;
  ttl?: number | null;
  lastUpdatedAt?: number | null; // unix timestamp
}

/**
 * Resolver contract information
 */
export interface ResolverInfo {
  resolverAddress: string;
  supports: {
    addr: boolean;
    text: boolean;
    contentHash: boolean;
    ccipRead: boolean;
  };
  implementation: string; // resolver contract type
}

/**
 * Chain configuration
 */
export interface ChainConfig {
  chainId: ChainId;
  name: string;
  rpcUrls: string[]; // prioritized
  ensRegistryAddress?: string; // optional if chain hosts ENS
  ccipGateway?: string; // optional
  notes?: string;
}

/**
 * Transaction options
 */
export interface TxOptions {
  gasLimit?: bigint;
  gasPrice?: bigint;
  maxFeePerGas?: bigint;
  maxPriorityFeePerGas?: bigint;
  nonce?: number;
}

/**
 * Transaction request
 */
export interface TxRequest {
  to: string;
  data: string;
  value?: bigint;
  gasLimit?: bigint;
  gasPrice?: bigint;
  maxFeePerGas?: bigint;
  maxPriorityFeePerGas?: bigint;
  nonce?: number;
}

/**
 * Transaction receipt
 */
export interface TxReceipt {
  hash: string;
  blockNumber: number;
  blockHash: string;
  transactionIndex: number;
  from: string;
  to: string;
  gasUsed: bigint;
  effectiveGasPrice: bigint;
  status: number;
}

/**
 * Gas estimate
 */
export interface GasEstimate {
  gasLimit: bigint;
  gasPrice?: bigint;
  maxFeePerGas?: bigint;
  maxPriorityFeePerGas?: bigint;
}

/**
 * Simulation result
 */
export interface SimulationResult {
  success: boolean;
  returnData?: string;
  error?: string;
  gasUsed?: bigint;
}

/**
 * Resolve options
 */
export interface ResolveOptions {
  chainId?: ChainId;
  preferCCIP?: boolean;
}

/**
 * Chain adapter interface
 */
export interface IChainAdapter {
  chainId: ChainId;
  getResolver(name: string): Promise<string | null>;
  callResolverMethod(
    resolverAddress: string,
    method: string,
    args: any[]
  ): Promise<any>;
  buildTx(
    signerAddress: string,
    method: string,
    params: any[]
  ): Promise<TxRequest>;
  estimateGas(txRequest: TxRequest): Promise<GasEstimate>;
  sendTx(signer: any, txRequest: TxRequest): Promise<TxReceipt>;
  supportsCCIPRead(): boolean;
  getCCIPGateway(): string | null;
}

/**
 * Cache interface
 */
export interface ICache {
  get<T>(key: string): Promise<T | null>;
  set<T>(key: string, value: T, ttl?: number): Promise<void>;
  delete(key: string): Promise<void>;
  clear(): Promise<void>;
}

