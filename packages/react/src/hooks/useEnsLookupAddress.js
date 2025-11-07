"use strict";
/**
 * React hook for reverse ENS lookup (address to name) with retry logic
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.useEnsLookupAddress = useEnsLookupAddress;
const react_1 = require("react");
/**
 * Hook to lookup ENS name for an address
 */
function useEnsLookupAddress(toolkit, address, options = {}) {
    const { retryCount = 3, retryDelay = 1000, enabled = true, ...resolveOptions } = options;
    const [data, setData] = (0, react_1.useState)(null);
    const [loading, setLoading] = (0, react_1.useState)(false);
    const [error, setError] = (0, react_1.useState)(null);
    const retryCountRef = (0, react_1.useRef)(0);
    const abortControllerRef = (0, react_1.useRef)(null);
    const fetchData = (0, react_1.useCallback)(async () => {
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
        const attemptFetch = async (attempt) => {
            if (signal.aborted)
                return;
            try {
                const result = await toolkit.lookupAddress(address, resolveOptions);
                if (!signal.aborted) {
                    setData(result);
                    setError(null);
                    setLoading(false);
                }
            }
            catch (err) {
                if (signal.aborted)
                    return;
                const error = err instanceof Error ? err : new Error(String(err));
                if (attempt < retryCount) {
                    retryCountRef.current = attempt + 1;
                    const delay = retryDelay * Math.pow(2, attempt);
                    await new Promise((resolve) => setTimeout(resolve, delay));
                    return attemptFetch(attempt + 1);
                }
                else {
                    setError(error);
                    setData(null);
                    setLoading(false);
                }
            }
        };
        await attemptFetch(0);
    }, [toolkit, address, enabled, retryCount, retryDelay, resolveOptions]);
    (0, react_1.useEffect)(() => {
        fetchData();
        return () => {
            if (abortControllerRef.current) {
                abortControllerRef.current.abort();
            }
        };
    }, [fetchData]);
    const retry = (0, react_1.useCallback)(async () => {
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
//# sourceMappingURL=useEnsLookupAddress.js.map