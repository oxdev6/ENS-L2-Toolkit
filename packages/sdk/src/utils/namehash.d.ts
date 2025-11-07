/**
 * ENS namehash implementation
 * Based on EIP-137
 */
/**
 * Calculate namehash for an ENS name
 * @param name - ENS name (e.g., "alice.eth")
 * @returns namehash as hex string
 */
export declare function namehash(name: string): string;
/**
 * Normalize ENS name according to ENSIP-1
 * @param name - ENS name to normalize
 * @returns normalized name
 */
export declare function normalize(name: string): string;
/**
 * Validate ENS name format
 * @param name - Name to validate
 * @returns true if valid
 */
export declare function isValidName(name: string): boolean;
//# sourceMappingURL=namehash.d.ts.map