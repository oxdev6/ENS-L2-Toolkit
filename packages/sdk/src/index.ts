/**
 * @ens-l2-toolkit/core
 * Main entry point for the ENS + L2 Toolkit SDK
 */

export { EnsToolkit } from './core/EnsToolkit';
export type { EnsToolkitConfig } from './core/EnsToolkit';
export {
  EnsToolkitError,
  ChainNotSupportedError,
  ResolverNotFoundError,
} from './core/EnsToolkit';

export {
  NameRecord,
  ResolverInfo,
  ChainConfig,
  ResolveOptions,
  TxOptions,
  TxReceipt,
  GasEstimate,
  SimulationResult,
  IChainAdapter,
  ICache,
} from './types';

export { OptimismAdapter } from './adapters/OptimismAdapter';
export { BaseAdapter } from './adapters/BaseAdapter';
export { EthereumAdapter } from './adapters/EthereumAdapter';
export { BaseChainAdapter } from './adapters/IChainAdapter';

export { MemoryCache } from './cache/MemoryCache';

export { namehash, normalize, isValidName } from './utils/namehash';
export {
  validateAddress,
  validateChainId,
  validateName,
  validateTextRecordKey,
  validateTextRecordValue,
} from './utils/validation';

