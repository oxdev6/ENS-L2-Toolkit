/**
 * Main EnsToolkit class with enhanced error handling
 */

import {
  ChainConfig,
  NameRecord,
  ResolverInfo,
  ResolveOptions,
  TxOptions,
  TxReceipt,
  GasEstimate,
  SimulationResult,
  IChainAdapter,
  ICache,
} from '../types';
import { ResolverService } from './ResolverService';
import { MemoryCache } from '../cache/MemoryCache';
import { JsonRpcProvider } from 'ethers';
import { OptimismAdapter } from '../adapters/OptimismAdapter';
import { BaseAdapter } from '../adapters/BaseAdapter';
import { EthereumAdapter } from '../adapters/EthereumAdapter';
import {
  validateAddress,
  validateName,
  validateTextRecordKey,
} from '../utils/validation';
import { namehash as namehashUtil } from '../utils/namehash';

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
export class EnsToolkitError extends Error {
  constructor(
    message: string,
    public code?: string,
    public cause?: Error
  ) {
    super(message);
    this.name = 'EnsToolkitError';
  }
}

export class ChainNotSupportedError extends EnsToolkitError {
  constructor(chainId: number) {
    super(`Chain ${chainId} is not supported`, 'CHAIN_NOT_SUPPORTED');
    this.name = 'ChainNotSupportedError';
  }
}

export class ResolverNotFoundError extends EnsToolkitError {
  constructor(name: string) {
    super(`No resolver found for ${name}`, 'RESOLVER_NOT_FOUND');
    this.name = 'ResolverNotFoundError';
  }
}

/**
 * Main ENS + L2 Toolkit class
 */
export class EnsToolkit {
  private resolverService: ResolverService;
  private adapters: Map<number, IChainAdapter> = new Map();
  private cache: ICache;
  private retryConfig: { maxRetries: number; retryDelay: number };

  constructor(config: EnsToolkitConfig) {
    // Initialize cache
    this.cache = config.cache || new MemoryCache(3600); // 1 hour default TTL

    // Initialize retry config
    this.retryConfig = {
      maxRetries: config.retryConfig?.maxRetries || 3,
      retryDelay: config.retryConfig?.retryDelay || 1000,
    };

    // Initialize adapters
    const adapters: IChainAdapter[] = [];
    config.chains.forEach((chainConfig) => {
      // Get or create provider
      let provider: JsonRpcProvider;
      if (config.rpcProviders?.has(chainConfig.chainId)) {
        provider = config.rpcProviders.get(chainConfig.chainId)!;
      } else {
        const rpcUrl = chainConfig.rpcUrls[0];
        if (!rpcUrl) {
          throw new EnsToolkitError(
            `No RPC URL provided for chain ${chainConfig.chainId}`,
            'MISSING_RPC_URL'
          );
        }
        provider = new JsonRpcProvider(rpcUrl);
      }

      // Create adapter based on chain
      let adapter: IChainAdapter;
      try {
        if (chainConfig.chainId === 1 || chainConfig.name.toLowerCase().includes('ethereum')) {
          adapter = new EthereumAdapter(chainConfig, provider);
        } else if (
          chainConfig.chainId === 10 ||
          chainConfig.name.toLowerCase() === 'optimism'
        ) {
          adapter = new OptimismAdapter(chainConfig, provider);
        } else if (
          chainConfig.chainId === 8453 ||
          chainConfig.name.toLowerCase() === 'base'
        ) {
          adapter = new BaseAdapter(chainConfig, provider);
        } else {
          // Default to Ethereum adapter for unknown chains
          adapter = new EthereumAdapter(chainConfig, provider);
        }

        adapters.push(adapter);
        this.adapters.set(chainConfig.chainId, adapter);
      } catch (error) {
        throw new EnsToolkitError(
          `Failed to initialize adapter for chain ${chainConfig.chainId}: ${error}`,
          'ADAPTER_INIT_ERROR',
          error instanceof Error ? error : undefined
        );
      }
    });

    if (adapters.length === 0) {
      throw new EnsToolkitError(
        'No chain adapters configured',
        'NO_ADAPTERS'
      );
    }

    // Initialize resolver service
    this.resolverService = new ResolverService(adapters, this.cache);
  }

  /**
   * Resolve ENS name to NameRecord with retry logic
   */
  async resolveName(
    name: string,
    options: ResolveOptions = {}
  ): Promise<NameRecord> {
    validateName(name);

    let lastError: Error | null = null;
    for (let attempt = 0; attempt <= this.retryConfig.maxRetries; attempt++) {
      try {
        return await this.resolverService.resolveName(name, options);
      } catch (error) {
        lastError = error instanceof Error ? error : new Error(String(error));

        if (attempt < this.retryConfig.maxRetries) {
          // Exponential backoff
          const delay =
            this.retryConfig.retryDelay * Math.pow(2, attempt);
          await new Promise((resolve) => setTimeout(resolve, delay));
          continue;
        }
      }
    }

    throw new EnsToolkitError(
      `Failed to resolve name after ${this.retryConfig.maxRetries + 1} attempts: ${lastError?.message}`,
      'RESOLUTION_FAILED',
      lastError || undefined
    );
  }

  /**
   * Lookup address to ENS name (reverse resolution)
   */
  async lookupAddress(
    address: string,
    options: ResolveOptions = {}
  ): Promise<string | null> {
    validateAddress(address);

    let lastError: Error | null = null;
    for (let attempt = 0; attempt <= this.retryConfig.maxRetries; attempt++) {
      try {
        return await this.resolverService.lookupAddress(address, options);
      } catch (error) {
        lastError = error instanceof Error ? error : new Error(String(error));

        if (attempt < this.retryConfig.maxRetries) {
          const delay =
            this.retryConfig.retryDelay * Math.pow(2, attempt);
          await new Promise((resolve) => setTimeout(resolve, delay));
          continue;
        }
      }
    }

    throw new EnsToolkitError(
      `Failed to lookup address after ${this.retryConfig.maxRetries + 1} attempts: ${lastError?.message}`,
      'LOOKUP_FAILED',
      lastError || undefined
    );
  }

  /**
   * Get resolver information
   */
  async getResolver(name: string, chainId: number): Promise<ResolverInfo> {
    validateName(name);

    const adapter = this.adapters.get(chainId);
    if (!adapter) {
      throw new ChainNotSupportedError(chainId);
    }

    try {
      return await this.resolverService.getResolverInfo(name, chainId);
    } catch (error) {
      if (error instanceof Error && error.message.includes('No resolver')) {
        throw new ResolverNotFoundError(name);
      }
      throw error;
    }
  }

  /**
   * Set text record
   */
  async setTextRecord(
    name: string,
    key: string,
    value: string,
    signer: any,
    options: TxOptions = {}
  ): Promise<TxReceipt> {
    validateName(name);
    validateTextRecordKey(key);

    const chainId = (options as any).chainId || this.getDefaultChainId();
    const adapter = this.adapters.get(chainId);
    if (!adapter) {
      throw new ChainNotSupportedError(chainId);
    }

    const resolverAddress = await adapter.getResolver(name);
    if (!resolverAddress) {
      throw new ResolverNotFoundError(name);
    }

    try {
      const node = namehashUtil(name);
      const txRequest = await adapter.buildTx(resolverAddress, 'setText', [
        node,
        key,
        value,
      ]);

      // Invalidate cache
      const cacheKey = `resolve:${name}:${chainId}`;
      await this.cache.delete(cacheKey);

      return adapter.sendTx(signer, txRequest);
    } catch (error) {
      throw new EnsToolkitError(
        `Failed to set text record: ${error}`,
        'SET_TEXT_FAILED',
        error instanceof Error ? error : undefined
      );
    }
  }

  /**
   * Set address record
   */
  async setAddr(
    name: string,
    chainId: number,
    address: string,
    signer: any,
    options: TxOptions = {}
  ): Promise<TxReceipt> {
    validateName(name);
    validateAddress(address);

    const adapter = this.adapters.get(chainId);
    if (!adapter) {
      throw new ChainNotSupportedError(chainId);
    }

    const resolverAddress = await adapter.getResolver(name);
    if (!resolverAddress) {
      throw new ResolverNotFoundError(name);
    }

    try {
      const node = namehashUtil(name);
      const txRequest = await adapter.buildTx(resolverAddress, 'setAddr', [
        node,
        address,
      ]);

      // Invalidate cache
      const cacheKey = `resolve:${name}:${chainId}`;
      await this.cache.delete(cacheKey);

      return adapter.sendTx(signer, txRequest);
    } catch (error) {
      throw new EnsToolkitError(
        `Failed to set address record: ${error}`,
        'SET_ADDR_FAILED',
        error instanceof Error ? error : undefined
      );
    }
  }

  /**
   * Simulate transaction
   */
  async simulateTx(txRequest: any): Promise<SimulationResult> {
    // This would call eth_call to simulate
    // Simplified for now
    return {
      success: true,
      gasUsed: BigInt(21000),
    };
  }

  /**
   * Estimate gas
   */
  async estimateGas(txRequest: any): Promise<GasEstimate> {
    const chainId = txRequest.chainId || this.getDefaultChainId();
    const adapter = this.adapters.get(chainId);
    if (!adapter) {
      throw new ChainNotSupportedError(chainId);
    }

    try {
      return adapter.estimateGas(txRequest);
    } catch (error) {
      throw new EnsToolkitError(
        `Gas estimation failed: ${error}`,
        'GAS_ESTIMATION_FAILED',
        error instanceof Error ? error : undefined
      );
    }
  }

  /**
   * Get default chain ID
   */
  private getDefaultChainId(): number {
    const firstAdapter = Array.from(this.adapters.values())[0];
    if (!firstAdapter) {
      throw new EnsToolkitError(
        'No chain adapters configured',
        'NO_ADAPTERS'
      );
    }
    return firstAdapter.chainId;
  }

  /**
   * Get supported chain IDs
   */
  getSupportedChains(): number[] {
    return Array.from(this.adapters.keys());
  }
}
