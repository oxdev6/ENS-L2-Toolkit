/**
 * Set text record command
 */

import { Command } from 'commander';
import { EnsToolkit, ChainConfig } from '@ens-l2-toolkit/core';
import { JsonRpcProvider, Wallet } from 'ethers';

export function setTextCommand(program: Command) {
  program
    .command('set-text')
    .description('Set a text record for an ENS name')
    .argument('<name>', 'ENS name')
    .argument('<key>', 'Text record key')
    .argument('<value>', 'Text record value')
    .option('-c, --chain <chainId>', 'Chain ID', '8453')
    .option('-r, --rpc <url>', 'RPC URL')
    .option('-p, --private-key <key>', 'Private key for signing')
    .action(
      async (
        name: string,
        key: string,
        value: string,
        options: { chain: string; rpc?: string; privateKey?: string }
      ) => {
        try {
          if (!options.privateKey) {
            console.error('Error: Private key required for write operations');
            process.exit(1);
          }

          const chainId = parseInt(options.chain, 10);
          const rpcUrl = options.rpc || getDefaultRpcUrl(chainId);

          const provider = new JsonRpcProvider(rpcUrl);
          const wallet = new Wallet(options.privateKey, provider);

          const chainConfig: ChainConfig = {
            chainId,
            name: getChainName(chainId),
            rpcUrls: [rpcUrl],
          };

          const toolkit = new EnsToolkit({
            chains: [chainConfig],
          });

          console.log(`Setting text record for ${name}...`);
          const receipt = await toolkit.setTextRecord(name, key, value, wallet);

          console.log('\nTransaction successful!');
          console.log(`Hash: ${receipt.hash}`);
          console.log(`Block: ${receipt.blockNumber}`);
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

