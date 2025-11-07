/**
 * Tests for namehash utilities
 */

import { namehash, normalize, isValidName } from './namehash';

describe('namehash', () => {
  it('should hash empty string', () => {
    const hash = namehash('');
    expect(hash).toBe(
      '0x0000000000000000000000000000000000000000000000000000000000000000'
    );
  });

  it('should hash simple name', () => {
    const hash = namehash('eth');
    expect(hash).toMatch(/^0x[a-f0-9]{64}$/);
  });

  it('should hash full name', () => {
    const hash = namehash('alice.eth');
    expect(hash).toMatch(/^0x[a-f0-9]{64}$/);
  });

  it('should produce consistent hashes', () => {
    const hash1 = namehash('alice.eth');
    const hash2 = namehash('alice.eth');
    expect(hash1).toBe(hash2);
  });
});

describe('normalize', () => {
  it('should normalize valid name', () => {
    expect(normalize('ALICE.ETH')).toBe('alice.eth');
    expect(normalize('  alice.eth  ')).toBe('alice.eth');
  });

  it('should throw on invalid name', () => {
    expect(() => normalize('')).toThrow();
    expect(() => normalize('invalid@name.eth')).toThrow();
  });
});

describe('isValidName', () => {
  it('should validate correct names', () => {
    expect(isValidName('alice.eth')).toBe(true);
    expect(isValidName('bob.eth')).toBe(true);
  });

  it('should reject invalid names', () => {
    expect(isValidName('')).toBe(false);
    expect(isValidName('invalid@name.eth')).toBe(false);
  });
});
