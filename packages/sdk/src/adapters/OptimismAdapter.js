"use strict";
/**
 * Optimism chain adapter
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.OptimismAdapter = void 0;
const IChainAdapter_1 = require("./IChainAdapter");
const ethers_1 = require("ethers");
const namehash_1 = require("../utils/namehash");
// ENS Registry ABI (simplified)
const ENS_REGISTRY_ABI = [
    'function resolver(bytes32 node) external view returns (address)',
    'function owner(bytes32 node) external view returns (address)',
];
// Resolver ABI (simplified)
const RESOLVER_ABI = [
    'function addr(bytes32 node) external view returns (address)',
    'function addr(bytes32 node, uint256 coinType) external view returns (bytes memory)',
    'function text(bytes32 node, string calldata key) external view returns (string memory)',
    'function contenthash(bytes32 node) external view returns (bytes memory)',
    'function setText(bytes32 node, string calldata key, string calldata value) external',
    'function setAddr(bytes32 node, address a) external',
    'function setAddr(bytes32 node, uint256 coinType, bytes calldata a) external',
];
class OptimismAdapter extends IChainAdapter_1.BaseChainAdapter {
    constructor(config, provider) {
        super(config, provider);
        // Optimism mainnet ENS registry (adjust for testnet)
        this.registryAddress =
            config.ensRegistryAddress ||
                '0x00000000000C2E074eC69A0dFb2997BA6C7d2e1e'; // Default to mainnet registry
    }
    async getResolver(name) {
        try {
            const registry = new ethers_1.Contract(this.registryAddress, ENS_REGISTRY_ABI, this.provider);
            const node = (0, namehash_1.namehash)(name);
            const resolver = await registry.resolver(node);
            return resolver && resolver !== '0x0000000000000000000000000000000000000000'
                ? (0, ethers_1.getAddress)(resolver)
                : null;
        }
        catch (error) {
            throw new Error(`Failed to get resolver for ${name}: ${error}`);
        }
    }
    async callResolverMethod(resolverAddress, method, args) {
        try {
            const resolver = new ethers_1.Contract(resolverAddress, RESOLVER_ABI, this.provider);
            return await resolver[method](...args);
        }
        catch (error) {
            throw new Error(`Failed to call ${method} on resolver ${resolverAddress}: ${error}`);
        }
    }
    async buildTx(signerAddress, method, params) {
        // This would build the transaction data
        // For now, return a basic structure
        const resolver = new ethers_1.Contract('0x', RESOLVER_ABI, this.provider);
        const data = resolver.interface.encodeFunctionData(method, params);
        return {
            to: signerAddress, // This should be the resolver address
            data,
        };
    }
    async estimateGas(txRequest) {
        try {
            const feeData = await this.provider.getFeeData();
            const estimatedGas = await this.provider.estimateGas(txRequest);
            return {
                gasLimit: estimatedGas,
                maxFeePerGas: feeData.maxFeePerGas || undefined,
                maxPriorityFeePerGas: feeData.maxPriorityFeePerGas || undefined,
            };
        }
        catch (error) {
            throw new Error(`Gas estimation failed: ${error}`);
        }
    }
    async sendTx(signer, txRequest) {
        try {
            const tx = await signer.sendTransaction(txRequest);
            const receipt = await tx.wait();
            return {
                hash: receipt.hash,
                blockNumber: receipt.blockNumber,
                blockHash: receipt.blockHash,
                transactionIndex: receipt.index,
                from: receipt.from,
                to: receipt.to || '',
                gasUsed: receipt.gasUsed,
                effectiveGasPrice: receipt.gasPrice || BigInt(0),
                status: receipt.status || 1,
            };
        }
        catch (error) {
            throw new Error(`Transaction failed: ${error}`);
        }
    }
    supportsCCIPRead() {
        return !!this.config.ccipGateway;
    }
    getCCIPGateway() {
        return this.config.ccipGateway || null;
    }
}
exports.OptimismAdapter = OptimismAdapter;
//# sourceMappingURL=OptimismAdapter.js.map