/**
 * React hook for getting resolver information
 */

import { useState, useEffect } from 'react';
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
export function useEnsResolver(
  toolkit: EnsToolkit | null,
  name: string | null,
  chainId: number | null
): UseEnsResolverResult {
  const [data, setData] = useState<ResolverInfo | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<Error | null>(null);

  const fetchData = async () => {
    if (!toolkit || !name || !chainId) {
      setData(null);
      setLoading(false);
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const result = await toolkit.getResolver(name, chainId);
      setData(result);
    } catch (err) {
      setError(err instanceof Error ? err : new Error(String(err)));
      setData(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [toolkit, name, chainId]);

  return {
    data,
    loading,
    error,
    refetch: fetchData,
  };
}

