"use strict";
/**
 * Resolver service - core resolution logic
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.ResolverService = void 0;
const namehash_1 = require("../utils/namehash");
const validation_1 = require("../utils/validation");
class ResolverService {
    constructor(adapters, cache) {
        this.adapters = new Map();
        adapters.forEach((adapter) => {
            this.adapters.set(adapter.chainId, adapter);
        });
        this.cache = cache;
    }
    /**
     * Resolve ENS name to NameRecord
     */
    async resolveName(name, options = {}) {
        (0, validation_1.validateName)(name);
        const normalizedName = (0, namehash_1.normalize)(name);
        // Check cache
        const cacheKey = `resolve:${normalizedName}:${options.chainId || 'default'}`;
        if (this.cache) {
            const cached = await this.cache.get(cacheKey);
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
        const record = {
            name: normalizedName,
            owner: null, // Would need registry call
            resolver: resolverAddress,
            textRecords: {},
            addrRecords: {},
        };
        // Get address records
        if (resolverInfo.supports.addr) {
            try {
                const node = (0, namehash_1.namehash)(normalizedName);
                const addr = await adapter.callResolverMethod(resolverAddress, 'addr', [
                    node,
                ]);
                if (addr && addr !== '0x0000000000000000000000000000000000000000') {
                    record.addrRecords[chainId] = addr;
                }
            }
            catch (error) {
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
            const node = (0, namehash_1.namehash)(normalizedName);
            for (const key of textKeys) {
                try {
                    const value = await adapter.callResolverMethod(resolverAddress, 'text', [node, key]);
                    if (value && value.trim() !== '') {
                        record.textRecords[key] = value;
                    }
                }
                catch (error) {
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
    async lookupAddress(address, options = {}) {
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
    async getResolverInfo(name, chainId) {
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
    getDefaultChainId() {
        const firstAdapter = Array.from(this.adapters.values())[0];
        if (!firstAdapter) {
            throw new Error('No chain adapters configured');
        }
        return firstAdapter.chainId;
    }
}
exports.ResolverService = ResolverService;
//# sourceMappingURL=ResolverService.js.map