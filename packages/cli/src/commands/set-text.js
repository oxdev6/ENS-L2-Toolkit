"use strict";
/**
 * Set text record command
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.setTextCommand = setTextCommand;
const core_1 = require("@ens-l2-toolkit/core");
const ethers_1 = require("ethers");
function setTextCommand(program) {
    program
        .command('set-text')
        .description('Set a text record for an ENS name')
        .argument('<name>', 'ENS name')
        .argument('<key>', 'Text record key')
        .argument('<value>', 'Text record value')
        .option('-c, --chain <chainId>', 'Chain ID', '8453')
        .option('-r, --rpc <url>', 'RPC URL')
        .option('-p, --private-key <key>', 'Private key for signing')
        .action(async (name, key, value, options) => {
        try {
            if (!options.privateKey) {
                console.error('Error: Private key required for write operations');
                process.exit(1);
            }
            const chainId = parseInt(options.chain, 10);
            const rpcUrl = options.rpc || getDefaultRpcUrl(chainId);
            const provider = new ethers_1.JsonRpcProvider(rpcUrl);
            const wallet = new ethers_1.Wallet(options.privateKey, provider);
            const chainConfig = {
                chainId,
                name: getChainName(chainId),
                rpcUrls: [rpcUrl],
            };
            const toolkit = new core_1.EnsToolkit({
                chains: [chainConfig],
            });
            console.log(`Setting text record for ${name}...`);
            const receipt = await toolkit.setTextRecord(name, key, value, wallet);
            console.log('\nTransaction successful!');
            console.log(`Hash: ${receipt.hash}`);
            console.log(`Block: ${receipt.blockNumber}`);
        }
        catch (error) {
            console.error('Error:', error instanceof Error ? error.message : error);
            process.exit(1);
        }
    });
}
function getDefaultRpcUrl(chainId) {
    const rpcUrls = {
        8453: 'https://mainnet.base.org',
        10: 'https://mainnet.optimism.io',
        84531: 'https://sepolia.base.org',
        11155420: 'https://sepolia.optimism.io',
    };
    return rpcUrls[chainId] || 'https://eth.llamarpc.com';
}
function getChainName(chainId) {
    const names = {
        8453: 'Base',
        10: 'Optimism',
        84531: 'Base Sepolia',
        11155420: 'Optimism Sepolia',
    };
    return names[chainId] || `Chain ${chainId}`;
}
//# sourceMappingURL=set-text.js.map