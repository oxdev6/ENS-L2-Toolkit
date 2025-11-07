/**
 * Main EnsToolkit class with enhanced error handling
 */
import { ChainConfig, NameRecord, ResolverInfo, ResolveOptions, TxOptions, TxReceipt, GasEstimate, SimulationResult, ICache } from '../types';
import { JsonRpcProvider } from 'ethers';
export interface EnsToolkitConfig {
    chains: ChainConfig[];
    cache?: ICache;
    rpcProviders?: Map<number, JsonRpcProvider>;
    retryConfig?: {
        maxRetries?: number;
        retryDelay?: number;
    };
}
/**
 * Custom error classes
 */
export declare class EnsToolkitError extends Error {
    code?: string | undefined;
    cause?: Error | undefined;
    constructor(message: string, code?: string | undefined, cause?: Error | undefined);
}
export declare class ChainNotSupportedError extends EnsToolkitError {
    constructor(chainId: number);
}
export declare class ResolverNotFoundError extends EnsToolkitError {
    constructor(name: string);
}
/**
 * Main ENS + L2 Toolkit class
 */
export declare class EnsToolkit {
    private resolverService;
    private adapters;
    private cache;
    private retryConfig;
    constructor(config: EnsToolkitConfig);
    /**
     * Resolve ENS name to NameRecord with retry logic
     */
    resolveName(name: string, options?: ResolveOptions): Promise<NameRecord>;
    /**
     * Lookup address to ENS name (reverse resolution)
     */
    lookupAddress(address: string, options?: ResolveOptions): Promise<string | null>;
    /**
     * Get resolver information
     */
    getResolver(name: string, chainId: number): Promise<ResolverInfo>;
    /**
     * Set text record
     */
    setTextRecord(name: string, key: string, value: string, signer: any, options?: TxOptions): Promise<TxReceipt>;
    /**
     * Set address record
     */
    setAddr(name: string, chainId: number, address: string, signer: any, options?: TxOptions): Promise<TxReceipt>;
    /**
     * Simulate transaction
     */
    simulateTx(txRequest: any): Promise<SimulationResult>;
    /**
     * Estimate gas
     */
    estimateGas(txRequest: any): Promise<GasEstimate>;
    /**
     * Get default chain ID
     */
    private getDefaultChainId;
    /**
     * Get supported chain IDs
     */
    getSupportedChains(): number[];
}
//# sourceMappingURL=EnsToolkit.d.ts.map