/**
 * CCIP-Read client implementation (EIP-3668)
 */
import { Provider } from 'ethers';
/**
 * CCIP-Read client for cross-chain resolution
 */
export declare class CCIPClient {
    private gatewayUrls;
    private provider;
    constructor(gatewayUrls: string[], provider: Provider);
    /**
     * Handle CCIP-Read offchain lookup
     */
    handleOffchainLookup(error: any, originalCall: {
        to: string;
        data: string;
    }): Promise<string>;
    /**
     * Parse OffchainLookup error from revert
     */
    private parseOffchainLookupError;
    /**
     * Call CCIP gateway
     */
    private callGateway;
    /**
     * Replay original call with gateway response
     */
    private replayCall;
    /**
     * Check if error is an OffchainLookup error
     */
    isOffchainLookupError(error: any): boolean;
}
//# sourceMappingURL=CCIPClient.d.ts.map