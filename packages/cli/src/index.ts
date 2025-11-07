/**
 * CLI entry point
 */

import { Command } from 'commander';
import { resolveCommand } from './commands/resolve';
import { setTextCommand } from './commands/set-text';
import { batchCommand } from './commands/batch';

const program = new Command();

program
  .name('ens-toolkit')
  .description('CLI tools for ENS + L2 Toolkit')
  .version('0.1.0');

// Add commands
resolveCommand(program);
setTextCommand(program);
batchCommand(program);

program.parse();

