"use strict";
/**
 * Validation utilities
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.validateAddress = validateAddress;
exports.validateChainId = validateChainId;
exports.validateName = validateName;
exports.validateTextRecordKey = validateTextRecordKey;
exports.validateTextRecordValue = validateTextRecordValue;
const ethers_1 = require("ethers");
/**
 * Validate Ethereum address
 */
function validateAddress(address) {
    if (!(0, ethers_1.isAddress)(address)) {
        throw new Error(`Invalid Ethereum address: ${address}`);
    }
}
/**
 * Validate chain ID
 */
function validateChainId(chainId) {
    if (!Number.isInteger(chainId) || chainId <= 0) {
        throw new Error(`Invalid chain ID: ${chainId}`);
    }
}
/**
 * Validate ENS name
 */
function validateName(name) {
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
function validateTextRecordKey(key) {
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
function validateTextRecordValue(value) {
    if (typeof value !== 'string') {
        throw new Error('Text record value must be a string');
    }
    // Basic validation - can be extended
    if (value.length > 10000) {
        throw new Error('Text record value too long (max 10000 characters)');
    }
}
//# sourceMappingURL=validation.js.map