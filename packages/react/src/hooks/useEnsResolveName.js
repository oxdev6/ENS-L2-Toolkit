"use strict";
/**
 * React hook for resolving ENS names with retry logic
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.useEnsResolveName = useEnsResolveName;
const react_1 = require("react");
/**
 * Hook to resolve an ENS name to a NameRecord
 */
function useEnsResolveName(toolkit, name, options = {}) {
    const { retryCount = 3, retryDelay = 1000, enabled = true, ...resolveOptions } = options;
    const [data, setData] = (0, react_1.useState)(null);
    const [loading, setLoading] = (0, react_1.useState)(false);
    const [error, setError] = (0, react_1.useState)(null);
    const retryCountRef = (0, react_1.useRef)(0);
    const abortControllerRef = (0, react_1.useRef)(null);
    const fetchData = (0, react_1.useCallback)(async () => {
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
        const attemptFetch = async (attempt) => {
            if (signal.aborted)
                return;
            try {
                const result = await toolkit.resolveName(name, resolveOptions);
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
                    // Exponential backoff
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
    }, [toolkit, name, enabled, retryCount, retryDelay, resolveOptions]);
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
//# sourceMappingURL=useEnsResolveName.js.map