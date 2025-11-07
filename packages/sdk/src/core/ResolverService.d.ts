/**
 * Resolver service - core resolution logic
 */
import { NameRecord, ResolverInfo, ResolveOptions, IChainAdapter, ICache } from '../types';
export declare class ResolverService {
    private adapters;
    private cache?;
    constructor(adapters: IChainAdapter[], cache?: ICache);
    /**
     * Resolve ENS name to NameRecord
     */
    resolveName(name: string, options?: ResolveOptions): Promise<NameRecord>;
    /**
     * Lookup address to ENS name (reverse resolution)
     */
    lookupAddress(address: string, options?: ResolveOptions): Promise<string | null>;
    /**
     * Get resolver information
     */
    getResolverInfo(name: string, chainId: number): Promise<ResolverInfo>;
    /**
     * Get default chain ID (first adapter)
     */
    private getDefaultChainId;
}
//# sourceMappingURL=ResolverService.d.ts.map