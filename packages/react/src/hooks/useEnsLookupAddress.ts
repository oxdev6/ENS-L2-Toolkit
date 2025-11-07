/**
 * React hook for reverse ENS lookup (address to name) with retry logic
 */

import { useState, useEffect, useCallback, useRef } from 'react';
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
export function useEnsLookupAddress(
  toolkit: EnsToolkit | null,
  address: string | null,
  options: UseEnsLookupAddressOptions = {}
): UseEnsLookupAddressResult {
  const {
    retryCount = 3,
    retryDelay = 1000,
    enabled = true,
    ...resolveOptions
  } = options;

  const [data, setData] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<Error | null>(null);
  const retryCountRef = useRef(0);
  const abortControllerRef = useRef<AbortController | null>(null);

  const fetchData = useCallback(async () => {
    if (!toolkit || !address || !enabled) {
      setData(null);
      setLoading(false);
      return;
    }

    // Cancel previous request
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
    }

    abortControllerRef.current = new AbortController();
    const signal = abortControllerRef.current.signal;

    setLoading(true);
    setError(null);
    retryCountRef.current = 0;

    const attemptFetch = async (attempt: number): Promise<void> => {
      if (signal.aborted) return;

      try {
        const result = await toolkit.lookupAddress(address, resolveOptions);
        if (!signal.aborted) {
          setData(result);
          setError(null);
          setLoading(false);
        }
      } catch (err) {
        if (signal.aborted) return;

        const error = err instanceof Error ? err : new Error(String(err));

        if (attempt < retryCount) {
          retryCountRef.current = attempt + 1;
          const delay = retryDelay * Math.pow(2, attempt);
          await new Promise((resolve) => setTimeout(resolve, delay));
          return attemptFetch(attempt + 1);
        } else {
          setError(error);
          setData(null);
          setLoading(false);
        }
      }
    };

    await attemptFetch(0);
  }, [toolkit, address, enabled, retryCount, retryDelay, resolveOptions]);

  useEffect(() => {
    fetchData();

    return () => {
      if (abortControllerRef.current) {
        abortControllerRef.current.abort();
      }
    };
  }, [fetchData]);

  const retry = useCallback(async () => {
    retryCountRef.current = 0;
    await fetchData();
  }, [fetchData]);

  return {
    data,
    loading,
    error,
    refetch: fetchData,
    retry,
  };
}
