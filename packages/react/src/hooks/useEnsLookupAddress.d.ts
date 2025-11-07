/**
 * React hook for reverse ENS lookup (address to name) with retry logic
 */
import { EnsToolkit, ResolveOptions } from '@ens-l2-toolkit/core';
export interface UseEnsLookupAddressResult {
    data: string | null;
    loading: boolean;
    error: Error | null;
    refetch: () => Promise<void>;
    retry: () => Promise<void>;
}
export interface UseEnsLookupAddressOptions extends ResolveOptions {
    retryCount?: number;
    retryDelay?: number;
    enabled?: boolean;
}
/**
 * Hook to lookup ENS name for an address
 */
export declare function useEnsLookupAddress(toolkit: EnsToolkit | null, address: string | null, options?: UseEnsLookupAddressOptions): UseEnsLookupAddressResult;
//# sourceMappingURL=useEnsLookupAddress.d.ts.map