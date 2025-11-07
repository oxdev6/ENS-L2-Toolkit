/**
 * Chain adapter interface and base implementation
 */

import {
  IChainAdapter as IChainAdapterInterface,
  ChainConfig,
  TxRequest,
  TxReceipt,
  GasEstimate,
} from '../types';
import { Provider } from 'ethers';

/**
 * Base chain adapter implementation
 */
export abstract class BaseChainAdapter implements IChainAdapterInterface {
  public readonly chainId: number;
  protected provider: Provider;
  protected config: ChainConfig;

  constructor(config: ChainConfig, provider: Provider) {
    this.chainId = config.chainId;
    this.config = config;
    this.provider = provider;
  }

  abstract getResolver(name: string): Promise<string | null>;
  abstract callResolverMethod(
    resolverAddress: string,
    method: string,
    args: any[]
  ): Promise<any>;
  abstract buildTx(
    signerAddress: string,
    method: string,
    params: any[]
  ): Promise<TxRequest>;
  abstract estimateGas(txRequest: TxRequest): Promise<GasEstimate>;
  abstract sendTx(signer: any, txRequest: TxRequest): Promise<TxReceipt>;
  abstract supportsCCIPRead(): boolean;
  abstract getCCIPGateway(): string | null;

  /**
   * Get RPC provider
   */
  getProvider(): Provider {
    return this.provider;
  }

  /**
   * Get chain configuration
   */
  getConfig(): ChainConfig {
    return this.config;
  }
}

