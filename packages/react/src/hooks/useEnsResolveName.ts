/**
 * React hook for resolving ENS names with retry logic
 */

import { useState, useEffect, useCallback, useRef } from 'react';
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
export function useEnsResolveName(
  toolkit: EnsToolkit | null,
  name: string | null,
  options: UseEnsResolveNameOptions = {}
): UseEnsResolveNameResult {
  const {
    retryCount = 3,
    retryDelay = 1000,
    enabled = true,
    ...resolveOptions
  } = options;

  const [data, setData] = useState<NameRecord | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<Error | null>(null);
  const retryCountRef = useRef(0);
  const abortControllerRef = useRef<AbortController | null>(null);

  const fetchData = useCallback(async () => {
    if (!toolkit || !name || !enabled) {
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
        const result = await toolkit.resolveName(name, resolveOptions);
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
          // Exponential backoff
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
  }, [toolkit, name, enabled, retryCount, retryDelay, resolveOptions]);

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
