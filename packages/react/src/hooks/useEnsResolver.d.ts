/**
 * React hook for getting resolver information
 */
import { EnsToolkit, ResolverInfo } from '@ens-l2-toolkit/core';
export interface UseEnsResolverResult {
    data: ResolverInfo | null;
    loading: boolean;
    error: Error | null;
    refetch: () => Promise<void>;
}
/**
 * Hook to get resolver information for an ENS name
 */
export declare function useEnsResolver(toolkit: EnsToolkit | null, name: string | null, chainId: number | null): UseEnsResolverResult;
//# sourceMappingURL=useEnsResolver.d.ts.map