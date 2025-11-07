/**
 * Optimism chain adapter with retry logic
 */

import { BaseChainAdapter } from './IChainAdapter';
import {
  ChainConfig,
  TxRequest,
  TxReceipt,
  GasEstimate,
} from '../types';
import { Provider, Contract, getAddress } from 'ethers';
import { namehash as namehashUtil } from '../utils/namehash';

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

const MAX_RETRIES = 3;
const RETRY_DELAY = 1000;

async function retryWithBackoff<T>(
  fn: () => Promise<T>,
  maxRetries: number = MAX_RETRIES,
  delay: number = RETRY_DELAY
): Promise<T> {
  let lastError: Error | null = null;
  
  for (let attempt = 0; attempt <= maxRetries; attempt++) {
    try {
      return await fn();
    } catch (error) {
      lastError = error instanceof Error ? error : new Error(String(error));
      
      if (attempt < maxRetries) {
        const backoffDelay = delay * Math.pow(2, attempt);
        await new Promise((resolve) => setTimeout(resolve, backoffDelay));
        continue;
      }
    }
  }
  
  throw lastError || new Error('Operation failed after retries');
}

export class OptimismAdapter extends BaseChainAdapter {
  private registryAddress: string;

  constructor(config: ChainConfig, provider: Provider) {
    super(config, provider);
    // Optimism mainnet ENS registry (adjust for testnet)
    this.registryAddress =
      config.ensRegistryAddress ||
      '0x00000000000C2E074eC69A0dFb2997BA6C7d2e1e'; // Default to mainnet registry
  }

  async getResolver(name: string): Promise<string | null> {
    return retryWithBackoff(async () => {
      try {
        const registry = new Contract(
          this.registryAddress,
          ENS_REGISTRY_ABI,
          this.provider
        );
        const node = namehashUtil(name);
        const resolver = await registry.resolver(node);
        return resolver && resolver !== '0x0000000000000000000000000000000000000000'
          ? getAddress(resolver)
          : null;
      } catch (error) {
        throw new Error(
          `Failed to get resolver for ${name}: ${error instanceof Error ? error.message : String(error)}`
        );
      }
    });
  }

  async callResolverMethod(
    resolverAddress: string,
    method: string,
    args: any[]
  ): Promise<any> {
    return retryWithBackoff(async () => {
      try {
        const resolver = new Contract(
          resolverAddress,
          RESOLVER_ABI,
          this.provider
        );
        return await resolver[method](...args);
      } catch (error) {
        throw new Error(
          `Failed to call ${method} on resolver ${resolverAddress}: ${error instanceof Error ? error.message : String(error)}`
        );
      }
    });
  }

  async buildTx(
    signerAddress: string,
    method: string,
    params: any[]
  ): Promise<TxRequest> {
    // This would build the transaction data
    // For now, return a basic structure
    const resolver = new Contract('0x', RESOLVER_ABI, this.provider);
    const data = resolver.interface.encodeFunctionData(method, params);

    return {
      to: signerAddress, // This should be the resolver address
      data,
    };
  }

  async estimateGas(txRequest: TxRequest): Promise<GasEstimate> {
    return retryWithBackoff(async () => {
      try {
        const feeData = await this.provider.getFeeData();
        const estimatedGas = await this.provider.estimateGas(txRequest);

        return {
          gasLimit: estimatedGas,
          maxFeePerGas: feeData.maxFeePerGas || undefined,
          maxPriorityFeePerGas: feeData.maxPriorityFeePerGas || undefined,
        };
      } catch (error) {
        throw new Error(
          `Gas estimation failed: ${error instanceof Error ? error.message : String(error)}`
        );
      }
    });
  }

  async sendTx(signer: any, txRequest: TxRequest): Promise<TxReceipt> {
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
    } catch (error) {
      throw new Error(
        `Transaction failed: ${error instanceof Error ? error.message : String(error)}`
      );
    }
  }

  supportsCCIPRead(): boolean {
    return !!this.config.ccipGateway;
  }

  getCCIPGateway(): string | null {
    return this.config.ccipGateway || null;
  }
}
