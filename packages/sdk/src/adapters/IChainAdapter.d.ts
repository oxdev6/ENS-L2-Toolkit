/**
 * Chain adapter interface and base implementation
 */
import { IChainAdapter as IChainAdapterInterface, ChainConfig, TxRequest, TxReceipt, GasEstimate } from '../types';
import { Provider } from 'ethers';
/**
 * Base chain adapter implementation
 */
export declare abstract class BaseChainAdapter implements IChainAdapterInterface {
    readonly chainId: number;
    protected provider: Provider;
    protected config: ChainConfig;
    constructor(config: ChainConfig, provider: Provider);
    abstract getResolver(name: string): Promise<string | null>;
    abstract callResolverMethod(resolverAddress: string, method: string, args: any[]): Promise<any>;
    abstract buildTx(signerAddress: string, method: string, params: any[]): Promise<TxRequest>;
    abstract estimateGas(txRequest: TxRequest): Promise<GasEstimate>;
    abstract sendTx(signer: any, txRequest: TxRequest): Promise<TxReceipt>;
    abstract supportsCCIPRead(): boolean;
    abstract getCCIPGateway(): string | null;
    /**
     * Get RPC provider
     */
    getProvider(): Provider;
    /**
     * Get chain configuration
     */
    getConfig(): ChainConfig;
}
//# sourceMappingURL=IChainAdapter.d.ts.map