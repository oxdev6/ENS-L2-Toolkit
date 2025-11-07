"use strict";
/**
 * CCIP-Read client implementation (EIP-3668)
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.CCIPClient = void 0;
const ethers_1 = require("ethers");
/**
 * CCIP-Read client for cross-chain resolution
 */
class CCIPClient {
    constructor(gatewayUrls, provider) {
        this.gatewayUrls = gatewayUrls;
        this.provider = provider;
    }
    /**
     * Handle CCIP-Read offchain lookup
     */
    async handleOffchainLookup(error, originalCall) {
        // Parse the OffchainLookup error
        const lookupData = this.parseOffchainLookupError(error);
        if (!lookupData) {
            throw new Error('Not an OffchainLookup error');
        }
        // Try gateways in order
        for (const gatewayUrl of this.gatewayUrls) {
            try {
                const response = await this.callGateway(gatewayUrl, lookupData);
                if (response) {
                    // Replay the original call with the response
                    return this.replayCall(originalCall, response, lookupData);
                }
            }
            catch (error) {
                // Try next gateway
                continue;
            }
        }
        throw new Error('All CCIP gateways failed');
    }
    /**
     * Parse OffchainLookup error from revert
     */
    parseOffchainLookupError(error) {
        // This is a simplified parser - real implementation would decode the error
        // EIP-3668 specifies the error format
        try {
            // Check if error matches OffchainLookup pattern
            if (error.data && typeof error.data === 'string') {
                // Decode error data (simplified)
                // Real implementation would properly decode the error
                return null; // Placeholder
            }
        }
        catch {
            return null;
        }
        return null;
    }
    /**
     * Call CCIP gateway
     */
    async callGateway(gatewayUrl, lookupData) {
        try {
            const response = await fetch(gatewayUrl, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    sender: lookupData.sender,
                    data: lookupData.callData,
                }),
            });
            if (!response.ok) {
                return null;
            }
            const data = await response.json();
            return data.result || null;
        }
        catch (error) {
            return null;
        }
    }
    /**
     * Replay original call with gateway response
     */
    async replayCall(originalCall, gatewayResponse, lookupData) {
        // This would replay the call using the callback function
        // Simplified for now
        const contract = new ethers_1.Contract(originalCall.to, [], this.provider);
        // Call the callback function with the response
        // Implementation depends on the specific callback
        return gatewayResponse;
    }
    /**
     * Check if error is an OffchainLookup error
     */
    isOffchainLookupError(error) {
        return this.parseOffchainLookupError(error) !== null;
    }
}
exports.CCIPClient = CCIPClient;
//# sourceMappingURL=CCIPClient.js.map