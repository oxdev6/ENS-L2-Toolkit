"use strict";
/**
 * ENS namehash implementation
 * Based on EIP-137
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.namehash = namehash;
exports.normalize = normalize;
exports.isValidName = isValidName;
const ethers_1 = require("ethers");
/**
 * Calculate namehash for an ENS name
 * @param name - ENS name (e.g., "alice.eth")
 * @returns namehash as hex string
 */
function namehash(name) {
    if (!name) {
        return '0x0000000000000000000000000000000000000000000000000000000000000000';
    }
    const parts = name.split('.');
    let node = '0x0000000000000000000000000000000000000000000000000000000000000000';
    for (let i = parts.length - 1; i >= 0; i--) {
        const label = parts[i];
        const labelHash = (0, ethers_1.keccak256)((0, ethers_1.toUtf8Bytes)(label));
        const nodeBytes = (0, ethers_1.getBytes)(node);
        const labelHashBytes = (0, ethers_1.getBytes)(labelHash);
        const combined = (0, ethers_1.concat)([nodeBytes, labelHashBytes]);
        node = (0, ethers_1.keccak256)(combined);
    }
    return node;
}
/**
 * Normalize ENS name according to ENSIP-1
 * @param name - ENS name to normalize
 * @returns normalized name
 */
function normalize(name) {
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
function isValidName(name) {
    try {
        normalize(name);
        return true;
    }
    catch {
        return false;
    }
}
//# sourceMappingURL=namehash.js.map