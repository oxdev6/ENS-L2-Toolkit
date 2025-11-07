"use strict";
/**
 * Chain adapter interface and base implementation
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.BaseChainAdapter = void 0;
/**
 * Base chain adapter implementation
 */
class BaseChainAdapter {
    constructor(config, provider) {
        this.chainId = config.chainId;
        this.config = config;
        this.provider = provider;
    }
    /**
     * Get RPC provider
     */
    getProvider() {
        return this.provider;
    }
    /**
     * Get chain configuration
     */
    getConfig() {
        return this.config;
    }
}
exports.BaseChainAdapter = BaseChainAdapter;
//# sourceMappingURL=IChainAdapter.js.map