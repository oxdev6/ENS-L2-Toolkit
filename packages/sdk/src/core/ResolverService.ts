/**
 * Resolver service - core resolution logic
 */

import {
  NameRecord,
  ResolverInfo,
  ResolveOptions,
  IChainAdapter,
  ICache,
} from '../types';
import { namehash as namehashUtil, normalize } from '../utils/namehash';
import { validateName } from '../utils/validation';

export class ResolverService {
  private adapters: Map<number, IChainAdapter> = new Map();
  private cache?: ICache;

  constructor(adapters: IChainAdapter[], cache?: ICache) {
    adapters.forEach((adapter) => {
      this.adapters.set(adapter.chainId, adapter);
    });
    this.cache = cache;
  }

  /**
   * Resolve ENS name to NameRecord
   */
  async resolveName(
    name: string,
    options: ResolveOptions = {}
  ): Promise<NameRecord> {
    validateName(name);
    const normalizedName = normalize(name);

    // Check cache
    const cacheKey = `resolve:${normalizedName}:${options.chainId || 'default'}`;
    if (this.cache) {
      const cached = await this.cache.get<NameRecord>(cacheKey);
      if (cached) {
        return cached;
      }
    }

    // Determine which chain to use
    const chainId = options.chainId || this.getDefaultChainId();
    const adapter = this.adapters.get(chainId);

    if (!adapter) {
      throw new Error(`No adapter found for chain ID: ${chainId}`);
    }

    // Get resolver
    const resolverAddress = await adapter.getResolver(normalizedName);
    if (!resolverAddress) {
      throw new Error(`No resolver found for ${normalizedName}`);
    }

    // Get resolver info
    const resolverInfo = await this.getResolverInfo(normalizedName, chainId);

    // Build name record
    const record: NameRecord = {
      name: normalizedName,
      owner: null, // Would need registry call
      resolver: resolverAddress,
      textRecords: {},
      addrRecords: {},
    };

    // Get address records
    if (resolverInfo.supports.addr) {
      try {
        const node = namehashUtil(normalizedName);
        const addr = await adapter.callResolverMethod(resolverAddress, 'addr', [
          node,
        ]);
        if (addr && addr !== '0x0000000000000000000000000000000000000000') {
          record.addrRecords[chainId] = addr;
        }
      } catch (error) {
        // Address might not be set, continue
      }
    }

    // Get text records (common ones)
    if (resolverInfo.supports.text) {
      const textKeys = [
        'description',
        'url',
        'avatar',
        'com.twitter',
        'com.github',
        'email',
      ];
      const node = namehashUtil(normalizedName);

      for (const key of textKeys) {
        try {
          const value = await adapter.callResolverMethod(
            resolverAddress,
            'text',
            [node, key]
          );
          if (value && value.trim() !== '') {
            record.textRecords[key] = value;
          }
        } catch (error) {
          // Text record might not be set, continue
        }
      }
    }

    // Cache the result
    if (this.cache) {
      await this.cache.set(cacheKey, record, 3600); // 1 hour TTL
    }

    return record;
  }

  /**
   * Lookup address to ENS name (reverse resolution)
   */
  async lookupAddress(
    address: string,
    options: ResolveOptions = {}
  ): Promise<string | null> {
    // This would require reverse resolver lookup
    // For MVP, we'll implement a basic version
    const chainId = options.chainId || this.getDefaultChainId();
    const adapter = this.adapters.get(chainId);

    if (!adapter) {
      throw new Error(`No adapter found for chain ID: ${chainId}`);
    }

    // Reverse resolution would go here
    // For now, return null (to be implemented)
    return null;
  }

  /**
   * Get resolver information
   */
  async getResolverInfo(
    name: string,
    chainId: number
  ): Promise<ResolverInfo> {
    const adapter = this.adapters.get(chainId);
    if (!adapter) {
      throw new Error(`No adapter found for chain ID: ${chainId}`);
    }

    const resolverAddress = await adapter.getResolver(name);
    if (!resolverAddress) {
      throw new Error(`No resolver found for ${name}`);
    }

    // Check what the resolver supports
    // This is simplified - would need actual interface checks
    const supports = {
      addr: true, // Assume standard resolver supports addr
      text: true, // Assume standard resolver supports text
      contentHash: false, // Would need to check
      ccipRead: adapter.supportsCCIPRead(),
    };

    return {
      resolverAddress,
      supports,
      implementation: 'standard', // Would detect actual implementation
    };
  }

  /**
   * Get default chain ID (first adapter)
   */
  private getDefaultChainId(): number {
    const firstAdapter = Array.from(this.adapters.values())[0];
    if (!firstAdapter) {
      throw new Error('No chain adapters configured');
    }
    return firstAdapter.chainId;
  }
}

