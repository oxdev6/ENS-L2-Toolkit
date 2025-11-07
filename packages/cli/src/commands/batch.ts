/**
 * Batch resolution command
 */

import { Command } from 'commander';
import { EnsToolkit, ChainConfig } from '@ens-l2-toolkit/core';
import * as fs from 'fs';
import * as path from 'path';

export function batchCommand(program: Command) {
  program
    .command('batch')
    .description('Batch resolve multiple ENS names from a file')
    .argument('<file>', 'CSV file with ENS names (one per line)')
    .option('-c, --chain <chainId>', 'Chain ID', '8453')
    .option('-r, --rpc <url>', 'RPC URL')
    .option('-o, --output <file>', 'Output file (JSON)')
    .action(
      async (
        file: string,
        options: { chain: string; rpc?: string; output?: string }
      ) => {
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

          const chainConfig: ChainConfig = {
            chainId,
            name: getChainName(chainId),
            rpcUrls: [rpcUrl],
          };

          const toolkit = new EnsToolkit({
            chains: [chainConfig],
          });

          const results: Array<{
            name: string;
            success: boolean;
            data?: any;
            error?: string;
          }> = [];

          // Process names with progress
          for (let i = 0; i < names.length; i++) {
            const name = names[i];
            process.stdout.write(
              `\r[${i + 1}/${names.length}] Resolving ${name}...`
            );

            try {
              const record = await toolkit.resolveName(name, { chainId });
              results.push({
                name,
                success: true,
                data: record,
              });
            } catch (error) {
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
            fs.writeFileSync(
              options.output,
              JSON.stringify(results, null, 2)
            );
            console.log(`Results saved to ${options.output}`);
          } else {
            console.log(JSON.stringify(results, null, 2));
          }

          // Summary
          const successCount = results.filter((r) => r.success).length;
          const failCount = results.length - successCount;
          console.log(`\nSummary: ${successCount} succeeded, ${failCount} failed`);
        } catch (error) {
          console.error('Error:', error instanceof Error ? error.message : error);
          process.exit(1);
        }
      }
    );
}

function getDefaultRpcUrl(chainId: number): string {
  const rpcUrls: Record<number, string> = {
    8453: 'https://mainnet.base.org',
    10: 'https://mainnet.optimism.io',
    84531: 'https://sepolia.base.org',
    11155420: 'https://sepolia.optimism.io',
  };
  return rpcUrls[chainId] || 'https://eth.llamarpc.com';
}

function getChainName(chainId: number): string {
  const names: Record<number, string> = {
    8453: 'Base',
    10: 'Optimism',
    84531: 'Base Sepolia',
    11155420: 'Optimism Sepolia',
  };
  return names[chainId] || `Chain ${chainId}`;
}

