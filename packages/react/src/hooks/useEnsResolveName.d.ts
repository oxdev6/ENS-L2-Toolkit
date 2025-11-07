/**
 * React hook for resolving ENS names with retry logic
 */
import { EnsToolkit, NameRecord, ResolveOptions } from '@ens-l2-toolkit/core';
export interface UseEnsResolveNameResult {
    data: NameRecord | null;
    loading: boolean;
    error: Error | null;
    refetch: () => Promise<void>;
    retry: () => Promise<void>;
}
export interface UseEnsResolveNameOptions extends ResolveOptions {
    retryCount?: number;
    retryDelay?: number;
    enabled?: boolean;
}
/**
 * Hook to resolve an ENS name to a NameRecord
 */
export declare function useEnsResolveName(toolkit: EnsToolkit | null, name: string | null, options?: UseEnsResolveNameOptions): UseEnsResolveNameResult;
//# sourceMappingURL=useEnsResolveName.d.ts.map