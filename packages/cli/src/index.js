"use strict";
/**
 * CLI entry point
 */
Object.defineProperty(exports, "__esModule", { value: true });
const commander_1 = require("commander");
const resolve_1 = require("./commands/resolve");
const set_text_1 = require("./commands/set-text");
const batch_1 = require("./commands/batch");
const program = new commander_1.Command();
program
    .name('ens-toolkit')
    .description('CLI tools for ENS + L2 Toolkit')
    .version('0.1.0');
// Add commands
(0, resolve_1.resolveCommand)(program);
(0, set_text_1.setTextCommand)(program);
(0, batch_1.batchCommand)(program);
program.parse();
//# sourceMappingURL=index.js.map