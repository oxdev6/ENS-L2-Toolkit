"use strict";
/**
 * React hook for getting resolver information
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.useEnsResolver = useEnsResolver;
const react_1 = require("react");
/**
 * Hook to get resolver information for an ENS name
 */
function useEnsResolver(toolkit, name, chainId) {
    const [data, setData] = (0, react_1.useState)(null);
    const [loading, setLoading] = (0, react_1.useState)(false);
    const [error, setError] = (0, react_1.useState)(null);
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
        }
        catch (err) {
            setError(err instanceof Error ? err : new Error(String(err)));
            setData(null);
        }
        finally {
            setLoading(false);
        }
    };
    (0, react_1.useEffect)(() => {
        fetchData();
    }, [toolkit, name, chainId]);
    return {
        data,
        loading,
        error,
        refetch: fetchData,
    };
}
//# sourceMappingURL=useEnsResolver.js.map