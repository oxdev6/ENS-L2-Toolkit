/**
 * In-memory cache implementation
 */
import { ICache } from '../types';
/**
 * Simple in-memory cache with TTL support
 */
export declare class MemoryCache implements ICache {
    private cache;
    private defaultTTL;
    constructor(defaultTTL?: number);
    get<T>(key: string): Promise<T | null>;
    set<T>(key: string, value: T, ttl?: number): Promise<void>;
    delete(key: string): Promise<void>;
    clear(): Promise<void>;
    /**
     * Clean expired entries
     */
    cleanExpired(): void;
    /**
     * Get cache size
     */
    size(): number;
}
//# sourceMappingURL=MemoryCache.d.ts.map