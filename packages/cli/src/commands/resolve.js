"use strict";
/**
 * Resolve command
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.resolveCommand = resolveCommand;
const core_1 = require("@ens-l2-toolkit/core");
function resolveCommand(program) {
    program
        .command('resolve')
        .description('Resolve an ENS name')
        .argument('<name>', 'ENS name to resolve (e.g., alice.eth)')
        .option('-c, --chain <chainId>', 'Chain ID', '8453')
        .option('-r, --rpc <url>', 'RPC URL')
        .action(async (name, options) => {
        try {
            const chainId = parseInt(options.chain, 10);
            const rpcUrl = options.rpc || getDefaultRpcUrl(chainId);
            const chainConfig = {
                chainId,
                name: getChainName(chainId),
                rpcUrls: [rpcUrl],
            };
            const toolkit = new core_1.EnsToolkit({
                chains: [chainConfig],
            });
            console.log(`Resolving ${name} on chain ${chainId}...`);
            const record = await toolkit.resolveName(name, { chainId });
            console.log('\nName Record:');
            console.log(JSON.stringify(record, null, 2));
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
//# sourceMappingURL=resolve.js.map