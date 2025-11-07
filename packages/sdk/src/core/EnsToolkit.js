"use strict";
/**
 * Main EnsToolkit class with enhanced error handling
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.EnsToolkit = exports.ResolverNotFoundError = exports.ChainNotSupportedError = exports.EnsToolkitError = void 0;
const ResolverService_1 = require("./ResolverService");
const MemoryCache_1 = require("../cache/MemoryCache");
const ethers_1 = require("ethers");
const OptimismAdapter_1 = require("../adapters/OptimismAdapter");
const BaseAdapter_1 = require("../adapters/BaseAdapter");
const validation_1 = require("../utils/validation");
const namehash_1 = require("../utils/namehash");
/**
 * Custom error classes
 */
class EnsToolkitError extends Error {
    constructor(message, code, cause) {
        super(message);
        this.code = code;
        this.cause = cause;
        this.name = 'EnsToolkitError';
    }
}
exports.EnsToolkitError = EnsToolkitError;
class ChainNotSupportedError extends EnsToolkitError {
    constructor(chainId) {
        super(`Chain ${chainId} is not supported`, 'CHAIN_NOT_SUPPORTED');
        this.name = 'ChainNotSupportedError';
    }
}
exports.ChainNotSupportedError = ChainNotSupportedError;
class ResolverNotFoundError extends EnsToolkitError {
    constructor(name) {
        super(`No resolver found for ${name}`, 'RESOLVER_NOT_FOUND');
        this.name = 'ResolverNotFoundError';
    }
}
exports.ResolverNotFoundError = ResolverNotFoundError;
/**
 * Main ENS + L2 Toolkit class
 */
class EnsToolkit {
    constructor(config) {
        this.adapters = new Map();
        // Initialize cache
        this.cache = config.cache || new MemoryCache_1.MemoryCache(3600); // 1 hour default TTL
        // Initialize retry config
        this.retryConfig = {
            maxRetries: config.retryConfig?.maxRetries || 3,
            retryDelay: config.retryConfig?.retryDelay || 1000,
        };
        // Initialize adapters
        const adapters = [];
        config.chains.forEach((chainConfig) => {
            // Get or create provider
            let provider;
            if (config.rpcProviders?.has(chainConfig.chainId)) {
                provider = config.rpcProviders.get(chainConfig.chainId);
            }
            else {
                const rpcUrl = chainConfig.rpcUrls[0];
                if (!rpcUrl) {
                    throw new EnsToolkitError(`No RPC URL provided for chain ${chainConfig.chainId}`, 'MISSING_RPC_URL');
                }
                provider = new ethers_1.JsonRpcProvider(rpcUrl);
            }
            // Create adapter based on chain
            let adapter;
            try {
                if (chainConfig.chainId === 10 ||
                    chainConfig.name.toLowerCase() === 'optimism') {
                    adapter = new OptimismAdapter_1.OptimismAdapter(chainConfig, provider);
                }
                else if (chainConfig.chainId === 8453 ||
                    chainConfig.name.toLowerCase() === 'base') {
                    adapter = new BaseAdapter_1.BaseAdapter(chainConfig, provider);
                }
                else {
                    // Default to Optimism adapter structure
                    adapter = new OptimismAdapter_1.OptimismAdapter(chainConfig, provider);
                }
                adapters.push(adapter);
                this.adapters.set(chainConfig.chainId, adapter);
            }
            catch (error) {
                throw new EnsToolkitError(`Failed to initialize adapter for chain ${chainConfig.chainId}: ${error}`, 'ADAPTER_INIT_ERROR', error instanceof Error ? error : undefined);
            }
        });
        if (adapters.length === 0) {
            throw new EnsToolkitError('No chain adapters configured', 'NO_ADAPTERS');
        }
        // Initialize resolver service
        this.resolverService = new ResolverService_1.ResolverService(adapters, this.cache);
    }
    /**
     * Resolve ENS name to NameRecord with retry logic
     */
    async resolveName(name, options = {}) {
        (0, validation_1.validateName)(name);
        let lastError = null;
        for (let attempt = 0; attempt <= this.retryConfig.maxRetries; attempt++) {
            try {
                return await this.resolverService.resolveName(name, options);
            }
            catch (error) {
                lastError = error instanceof Error ? error : new Error(String(error));
                if (attempt < this.retryConfig.maxRetries) {
                    // Exponential backoff
                    const delay = this.retryConfig.retryDelay * Math.pow(2, attempt);
                    await new Promise((resolve) => setTimeout(resolve, delay));
                    continue;
                }
            }
        }
        throw new EnsToolkitError(`Failed to resolve name after ${this.retryConfig.maxRetries + 1} attempts: ${lastError?.message}`, 'RESOLUTION_FAILED', lastError || undefined);
    }
    /**
     * Lookup address to ENS name (reverse resolution)
     */
    async lookupAddress(address, options = {}) {
        (0, validation_1.validateAddress)(address);
        let lastError = null;
        for (let attempt = 0; attempt <= this.retryConfig.maxRetries; attempt++) {
            try {
                return await this.resolverService.lookupAddress(address, options);
            }
            catch (error) {
                lastError = error instanceof Error ? error : new Error(String(error));
                if (attempt < this.retryConfig.maxRetries) {
                    const delay = this.retryConfig.retryDelay * Math.pow(2, attempt);
                    await new Promise((resolve) => setTimeout(resolve, delay));
                    continue;
                }
            }
        }
        throw new EnsToolkitError(`Failed to lookup address after ${this.retryConfig.maxRetries + 1} attempts: ${lastError?.message}`, 'LOOKUP_FAILED', lastError || undefined);
    }
    /**
     * Get resolver information
     */
    async getResolver(name, chainId) {
        (0, validation_1.validateName)(name);
        const adapter = this.adapters.get(chainId);
        if (!adapter) {
            throw new ChainNotSupportedError(chainId);
        }
        try {
            return await this.resolverService.getResolverInfo(name, chainId);
        }
        catch (error) {
            if (error instanceof Error && error.message.includes('No resolver')) {
                throw new ResolverNotFoundError(name);
            }
            throw error;
        }
    }
    /**
     * Set text record
     */
    async setTextRecord(name, key, value, signer, options = {}) {
        (0, validation_1.validateName)(name);
        (0, validation_1.validateTextRecordKey)(key);
        const chainId = options.chainId || this.getDefaultChainId();
        const adapter = this.adapters.get(chainId);
        if (!adapter) {
            throw new ChainNotSupportedError(chainId);
        }
        const resolverAddress = await adapter.getResolver(name);
        if (!resolverAddress) {
            throw new ResolverNotFoundError(name);
        }
        try {
            const node = (0, namehash_1.namehash)(name);
            const txRequest = await adapter.buildTx(resolverAddress, 'setText', [
                node,
                key,
                value,
            ]);
            // Invalidate cache
            const cacheKey = `resolve:${name}:${chainId}`;
            await this.cache.delete(cacheKey);
            return adapter.sendTx(signer, txRequest);
        }
        catch (error) {
            throw new EnsToolkitError(`Failed to set text record: ${error}`, 'SET_TEXT_FAILED', error instanceof Error ? error : undefined);
        }
    }
    /**
     * Set address record
     */
    async setAddr(name, chainId, address, signer, options = {}) {
        (0, validation_1.validateName)(name);
        (0, validation_1.validateAddress)(address);
        const adapter = this.adapters.get(chainId);
        if (!adapter) {
            throw new ChainNotSupportedError(chainId);
        }
        const resolverAddress = await adapter.getResolver(name);
        if (!resolverAddress) {
            throw new ResolverNotFoundError(name);
        }
        try {
            const node = (0, namehash_1.namehash)(name);
            const txRequest = await adapter.buildTx(resolverAddress, 'setAddr', [
                node,
                address,
            ]);
            // Invalidate cache
            const cacheKey = `resolve:${name}:${chainId}`;
            await this.cache.delete(cacheKey);
            return adapter.sendTx(signer, txRequest);
        }
        catch (error) {
            throw new EnsToolkitError(`Failed to set address record: ${error}`, 'SET_ADDR_FAILED', error instanceof Error ? error : undefined);
        }
    }
    /**
     * Simulate transaction
     */
    async simulateTx(txRequest) {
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
    async estimateGas(txRequest) {
        const chainId = txRequest.chainId || this.getDefaultChainId();
        const adapter = this.adapters.get(chainId);
        if (!adapter) {
            throw new ChainNotSupportedError(chainId);
        }
        try {
            return adapter.estimateGas(txRequest);
        }
        catch (error) {
            throw new EnsToolkitError(`Gas estimation failed: ${error}`, 'GAS_ESTIMATION_FAILED', error instanceof Error ? error : undefined);
        }
    }
    /**
     * Get default chain ID
     */
    getDefaultChainId() {
        const firstAdapter = Array.from(this.adapters.values())[0];
        if (!firstAdapter) {
            throw new EnsToolkitError('No chain adapters configured', 'NO_ADAPTERS');
        }
        return firstAdapter.chainId;
    }
    /**
     * Get supported chain IDs
     */
    getSupportedChains() {
        return Array.from(this.adapters.keys());
    }
}
exports.EnsToolkit = EnsToolkit;
//# sourceMappingURL=EnsToolkit.js.map