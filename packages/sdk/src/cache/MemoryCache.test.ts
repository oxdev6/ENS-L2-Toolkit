/**
 * Tests for MemoryCache
 */

import { MemoryCache } from './MemoryCache';

describe('MemoryCache', () => {
  let cache: MemoryCache;

  beforeEach(() => {
    cache = new MemoryCache(3600); // 1 hour TTL
  });

  it('should store and retrieve values', async () => {
    await cache.set('key1', 'value1');
    const value = await cache.get<string>('key1');
    expect(value).toBe('value1');
  });

  it('should return null for non-existent keys', async () => {
    const value = await cache.get<string>('nonexistent');
    expect(value).toBeNull();
  });

  it('should expire values after TTL', async () => {
    const shortCache = new MemoryCache(1); // 1 second TTL
    await shortCache.set('key1', 'value1');
    
    // Wait for expiration
    await new Promise((resolve) => setTimeout(resolve, 1100));
    
    const value = await shortCache.get<string>('key1');
    expect(value).toBeNull();
  });

  it('should delete values', async () => {
    await cache.set('key1', 'value1');
    await cache.delete('key1');
    const value = await cache.get<string>('key1');
    expect(value).toBeNull();
  });

  it('should clear all values', async () => {
    await cache.set('key1', 'value1');
    await cache.set('key2', 'value2');
    await cache.clear();
    
    expect(await cache.get<string>('key1')).toBeNull();
    expect(await cache.get<string>('key2')).toBeNull();
  });

  it('should handle different types', async () => {
    await cache.set('string', 'text');
    await cache.set('number', 42);
    await cache.set('object', { key: 'value' });
    
    expect(await cache.get<string>('string')).toBe('text');
    expect(await cache.get<number>('number')).toBe(42);
    expect(await cache.get<{ key: string }>('object')).toEqual({ key: 'value' });
  });
});

