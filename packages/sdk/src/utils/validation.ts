/**
 * Validation utilities
 */

import { isAddress } from 'ethers';

/**
 * Validate Ethereum address
 */
export function validateAddress(address: string): void {
  if (!isAddress(address)) {
    throw new Error(`Invalid Ethereum address: ${address}`);
  }
}

/**
 * Validate chain ID
 */
export function validateChainId(chainId: number): void {
  if (!Number.isInteger(chainId) || chainId <= 0) {
    throw new Error(`Invalid chain ID: ${chainId}`);
  }
}

/**
 * Validate ENS name
 */
export function validateName(name: string): void {
  if (!name || typeof name !== 'string') {
    throw new Error('Name must be a non-empty string');
  }

  if (name.length > 255) {
    throw new Error('Name too long (max 255 characters)');
  }
}

/**
 * Validate text record key
 */
export function validateTextRecordKey(key: string): void {
  if (!key || typeof key !== 'string') {
    throw new Error('Text record key must be a non-empty string');
  }

  // Basic validation - can be extended
  if (key.length > 100) {
    throw new Error('Text record key too long (max 100 characters)');
  }
}

/**
 * Validate text record value
 */
export function validateTextRecordValue(value: string): void {
  if (typeof value !== 'string') {
    throw new Error('Text record value must be a string');
  }

  // Basic validation - can be extended
  if (value.length > 10000) {
    throw new Error('Text record value too long (max 10000 characters)');
  }
}

