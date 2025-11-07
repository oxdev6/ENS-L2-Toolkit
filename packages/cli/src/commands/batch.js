"use strict";
/**
 * Batch resolution command
 */
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.batchCommand = batchCommand;
const core_1 = require("@ens-l2-toolkit/core");
const fs = __importStar(require("fs"));
const path = __importStar(require("path"));
function batchCommand(program) {
    program
        .command('batch')
        .description('Batch resolve multiple ENS names from a file')
        .argument('<file>', 'CSV file with ENS names (one per line)')
        .option('-c, --chain <chainId>', 'Chain ID', '8453')
        .option('-r, --rpc <url>', 'RPC URL')
        .option('-o, --output <file>', 'Output file (JSON)')
        .action(async (file, options) => {
        try {
            // Read names from file
            const filePath = path.resolve(file);
            if (!fs.existsSync(filePath)) {
                console.error(`Error: File not found: ${filePath}`);
                process.exit(1);
            }
            const content = fs.readFileSync(filePath, 'utf-8');
            const names = content
                .split('\n')
                .map((line) => line.trim())
                .filter((line) => line && !line.startsWith('#'));
            if (names.length === 0) {
                console.error('Error: No names found in file');
                process.exit(1);
            }
            console.log(`Resolving ${names.length} names...`);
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
            const results = [];
            // Process names with progress
            for (let i = 0; i < names.length; i++) {
                const name = names[i];
                process.stdout.write(`\r[${i + 1}/${names.length}] Resolving ${name}...`);
                try {
                    const record = await toolkit.resolveName(name, { chainId });
                    results.push({
                        name,
                        success: true,
                        data: record,
                    });
                }
                catch (error) {
                    results.push({
                        name,
                        success: false,
                        error: error instanceof Error ? error.message : String(error),
                    });
                }
            }
            console.log('\n');
            // Output results
            if (options.output) {
                fs.writeFileSync(options.output, JSON.stringify(results, null, 2));
                console.log(`Results saved to ${options.output}`);
            }
            else {
                console.log(JSON.stringify(results, null, 2));
            }
            // Summary
            const successCount = results.filter((r) => r.success).length;
            const failCount = results.length - successCount;
            console.log(`\nSummary: ${successCount} succeeded, ${failCount} failed`);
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
//# sourceMappingURL=batch.js.map