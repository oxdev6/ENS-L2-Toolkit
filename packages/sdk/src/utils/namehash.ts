/**
 * ENS namehash implementation
 * Based on EIP-137
 */

import { keccak256, toUtf8Bytes, concat, getBytes } from 'ethers';

/**
 * Calculate namehash for an ENS name
 * @param name - ENS name (e.g., "alice.eth")
 * @returns namehash as hex string
 */
export function namehash(name: string): string {
  if (!name) {
    return '0x0000000000000000000000000000000000000000000000000000000000000000';
  }

  const parts = name.split('.');
  let node = '0x0000000000000000000000000000000000000000000000000000000000000000';

  for (let i = parts.length - 1; i >= 0; i--) {
    const label = parts[i];
    const labelHash = keccak256(toUtf8Bytes(label));
    const nodeBytes = getBytes(node);
    const labelHashBytes = getBytes(labelHash);
    const combined = concat([nodeBytes, labelHashBytes]);
    node = keccak256(combined);
  }

  return node;
}

/**
 * Normalize ENS name according to ENSIP-1
 * @param name - ENS name to normalize
 * @returns normalized name
 */
export function normalize(name: string): string {
  if (!name) {
    throw new Error('Name cannot be empty');
  }

  // Remove leading/trailing whitespace
  name = name.trim();

  // Convert to lowercase
  name = name.toLowerCase();

  // Validate characters (basic validation)
  if (!/^[a-z0-9.-]+$/.test(name)) {
    throw new Error(`Invalid characters in name: ${name}`);
  }

  // Ensure it ends with .eth (for now, can be extended)
  if (!name.endsWith('.eth')) {
    throw new Error('Only .eth names are currently supported');
  }

  return name;
}

/**
 * Validate ENS name format
 * @param name - Name to validate
 * @returns true if valid
 */
export function isValidName(name: string): boolean {
  try {
    normalize(name);
    return true;
  } catch {
    return false;
  }
}

