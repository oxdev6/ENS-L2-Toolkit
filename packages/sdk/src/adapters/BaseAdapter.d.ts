/**
 * Base (Coinbase L2) chain adapter
 */
import { BaseChainAdapter } from './IChainAdapter';
import { ChainConfig, TxRequest, TxReceipt, GasEstimate } from '../types';
import { Provider } from 'ethers';
export declare class BaseAdapter extends BaseChainAdapter {
    private registryAddress;
    constructor(config: ChainConfig, provider: Provider);
    getResolver(name: string): Promise<string | null>;
    callResolverMethod(resolverAddress: string, method: string, args: any[]): Promise<any>;
    buildTx(signerAddress: string, method: string, params: any[]): Promise<TxRequest>;
    estimateGas(txRequest: TxRequest): Promise<GasEstimate>;
    sendTx(signer: any, txRequest: TxRequest): Promise<TxReceipt>;
    supportsCCIPRead(): boolean;
    getCCIPGateway(): string | null;
}
//# sourceMappingURL=BaseAdapter.d.ts.map